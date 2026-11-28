import { Component, HostListener, inject, OnInit } from '@angular/core';
import { Base } from '../base/base';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { noDuplicateNumbers, validJaar } from '../directives/validators';
import { Bedrag, Btn, Maand } from '../model/misc';
import { Button } from '../shared/button/button';
import { NgClass } from '@angular/common';
import { NieuwSeizoenDialogType } from '../model/dialogs';
import { NieuwSeizoenDialog } from '../shared/nieuw-seizoen-dialog/nieuw-seizoen-dialog';
import { DateHelper } from '../services/date-helper';
import { Seizoen, SeizoenMaand, Voorschot } from '../model/seizoen';

@Component({
    selector: 'app-home',
    imports: [
        ReactiveFormsModule,
        NieuwSeizoenDialog,
        Button,
        NgClass
    ],
    templateUrl: './home.html',
    styleUrl: './home.css',
})
export class Home extends Base implements OnInit {
    fb = inject(FormBuilder);
    seizoenen: number[] = [];
    voorschotten: Voorschot[] = [];
    newSeizoen: number = 0;
    selSeizoen: number = 0;
    nieuwDialog: NieuwSeizoenDialogType = new NieuwSeizoenDialogType(0, new Maand(0, '', ''));
    ready: boolean = false;

    btnSel: Btn = new Btn('sel', 'Selecteer seizoen', 'S', 1);
    btnNew: Btn = new Btn('new', 'Nieuw seizoen', 'N', 1);
    btnVoor: Btn = new Btn('voor', 'Voorschotten', 'V', 1);

    nieuwForm!: FormGroup;
    selectForm!: FormGroup;

    nieuwClicked() {
        this.nieuwDialog.jaar = this.nieuwForm.get('newSeiz')?.value;
        this.nieuwDialog.open = true;
    }

    nieuwSeizoenReplied(confirmed: boolean) {
        if (!confirmed) {
            this.nieuwDialog.open = false;
            return;
        }
        const seizoen = new Seizoen();
        seizoen.jaar = this.nieuwDialog.jaar;
        seizoen.startMaand = this.nieuwDialog.maand.nr;
        this.maandenAanmaken(seizoen);
        this.dao.saveSeizoenfile(`${seizoen.jaar}`, seizoen)
        .then(resp => {
            this.alert.showSuccess(`Seizoen ${seizoen.jaar} succesvol aangemaakt.`);
            this.router.navigate([`seizoen/${seizoen.jaar}`]);
        })
        .catch(err => this.alert.showError(err));
    }

    selectClicked() {
        const jaar: number = this.selectForm.get('selSeiz')?.value;
        this.router.navigate([`seizoen/${jaar}`]);
    }

    voorschottenClicked() {
        this.router.navigate(['voorschot']);
    }

    @HostListener('document:keyup', ['$event'])
    handleKeyboardEvent(event: KeyboardEvent): boolean {
        console.log(event.code + ' : ' + event.key);
        if (this.nieuwDialog.open) {
            return false;
        }
        if (event.key === 'Enter') {
            if (!this.seizoenen.length) {
                this.buttonPressed(this.btnNew);
            }
            else {
                this.buttonPressed(this.btnSel);
            }
            return false;
        }
        if (event.code === 'KeyV') {
            this.buttonPressed(this.btnVoor);
            return false;
        }
        if (event.code === 'KeyN' && this.nieuwForm.valid) {
            this.buttonPressed(this.btnNew);
            return false;
        }
        if (event.code === 'KeyS' && this.selectForm && this.selectForm.valid) {
            this.buttonPressed(this.btnSel);
            return false;
        }
        return true;
    }

    override ngOnInit(): void {
        super.ngOnInit();
        this.header.subtitle = 'Home';
        Promise.all([
            this.dao.getVoorschotten(),
            this.dao.getSeizoenen()
        ])
        .then(results => {
            if (results[0].length == 0) {
                this.router.navigate(['voorschot']);
                return;
            }
            this.voorschotten = results[0];
            this.voorschotten.sort(this.compareVoorschotten);
            this.seizoenen = results[1].map(filename => Number(filename.substring(8, 12)));
            if (this.seizoenen.length) {
                this.seizoenen.sort(this.compareSeizoenen);
                this.selSeizoen = this.seizoenen[0];
                this.newSeizoen = this.seizoenen[0] + 1;
                this.createSelectForm();
                this.btnSel.default = true;
            }
            else {
                this.newSeizoen = Number(new Date().toISOString().substring(0, 4));
                this.btnNew.default = true;
            }
            this.createNieuwForm();
            this.ready = true;
            console.log(this.seizoenen);
            console.log(results[0]);
        })
        .catch(err => {
            this.alert.showError(err);
        });
    }

    private buttonPressed(btn: Btn) {
        btn.clicked = true;
        setTimeout(() => {
            btn.clicked = false;
            setTimeout(() => {
                if (btn.id == 'sel') {
                    this.selectClicked();
                }
                else if (btn.id == 'new') {
                    this.nieuwClicked();
                }
                else if (btn.id == 'voor') {
                    this.voorschottenClicked();
                }
            }, 250);
        }, 250);
    }

    private maandenAanmaken(seizoen: Seizoen) {
        const maanden = this.dater.getMaanden();
        let jaar = seizoen.jaar;
        for (let i = 0; i < 12; i++) {
            let maandNr = seizoen.startMaand + i;
            if (maandNr > 12) {
                jaar = seizoen.jaar + 1;
                maandNr = maandNr - 12;
            }
            const maand = new SeizoenMaand();
            maand.id = this.dater.jmToDateId(jaar, maandNr);
            maand.voorschot = this.getVoorschot(maand.id.id);
            seizoen.maanden.push(maand);
        }
    }

    private getVoorschot(id: string): Bedrag {
        let result = new Bedrag(0);
        this.voorschotten.forEach(vs => {
            if (id >= vs.id.id && result.waarde == 0) {
                result = vs.bedrag;
            }
        });
        return result;
    } 

    private compareSeizoenen(a: number, b: number): number {
        return b - a;
    }

    private compareVoorschotten(a: Voorschot, b: Voorschot): number {
        if (a.id.jaar == b.id.jaar) {
            return b.id.maand.nr - a.id.maand.nr;
        }
        else {
            return b.id.jaar - a.id.jaar;
        }
    }

    private createNieuwForm() {
        this.nieuwForm = this.fb.nonNullable.group({
            newSeiz: [this.newSeizoen, [Validators.required, validJaar(), noDuplicateNumbers(this.seizoenen)]]
        });
    }

    private createSelectForm() {
        this.selectForm = this.fb.nonNullable.group({
            selSeiz: [this.selSeizoen]
        });
    }

    get newSeiz() {
        return this.nieuwForm?.get('newSeiz');
    }
    get selSeiz() {
        return this.selectForm?.get('selSeiz');
    }

}
