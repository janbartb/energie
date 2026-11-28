import { Component, inject, OnInit } from '@angular/core';
import { Base } from '../base/base';
import { Voorschot } from '../model/seizoen';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DateHelper } from '../services/date-helper';
import { greaterZero, validJaar, voorschotFormValidator } from '../directives/validators';
import { Bedrag, Btn, Maand } from '../model/misc';
import { NgClass } from '@angular/common';
import { Button } from '../shared/button/button';
import { CmpVoorschot } from '../shared/cmp-voorschot/cmp-voorschot';

@Component({
    selector: 'app-cmp-voorschotten',
    imports: [
    ReactiveFormsModule,
    Button,
    NgClass,
    CmpVoorschot
],
    templateUrl: './cmp-voorschotten.html',
    styleUrl: './cmp-voorschotten.css',
})
export class CmpVoorschotten extends Base implements OnInit {
    fb = inject(FormBuilder);
    seizoenJaren: string[] = [];
    voorschotten: Voorschot[] = [];
    voorschot: Voorschot = new Voorschot();
    existing: string[] = [];
    maanden: Maand[] = [];
    jaren: number[] = [];

    btnSave: Btn = new Btn('save', 'Opslaan');

    vsForm!: FormGroup;

    opslaanClicked() {
        if (!this.vsForm || !this.vsForm.valid) {
            return;
        }
        const vs = new Voorschot();
        vs.id = this.dater.jmToDateId(this.vsForm.get('jaar')?.value, this.vsForm.get('mndNr')?.value);
        vs.bedrag = new Bedrag(this.vsForm.get('bedrag')?.value);
        const voorschottenToSave: Voorschot[] = JSON.parse(JSON.stringify(this.voorschotten));
        voorschottenToSave.push(vs);
        voorschottenToSave.sort(this.compareVoorschotten);
        this.dao.saveVoorschotten(voorschottenToSave)
        .then(resp => {
            this.voorschotten = voorschottenToSave;
            this.existing = this.voorschotten.map(v => v.id.id);
            this.resetVoorschot();
            this.alert.showSuccess('Voorschot succesvol opgeslagen');
        })
        .catch(err => {
            this.alert.showError(err);
        });
    }

    override ngOnInit(): void {
        super.ngOnInit();
        this.header.subtitle = 'Voorschotten';

        Promise.all([
            this.dao.getSeizoenen(),
            this.dao.getVoorschotten()
        ])
        .then(results => {
            this.seizoenJaren = results[0];
            this.voorschotten = results[1];
            this.voorschotten.sort(this.compareVoorschotten);
            this.existing = this.voorschotten.map(v => v.id.id);
            this.maanden = this.dater.getMaanden();
            this.fillJaren();
            this.resetVoorschot();
            this.createVoorschotForm();
        })
        .catch(err => {
            this.alert.showError(err);
        });
    }

    private resetVoorschot() {
        const dt = new Date().toISOString();
        const id = dt.substring(0, 4) + dt.substring(5, 7);
        this.voorschot = new Voorschot();
        this.voorschot.id = this.dater.idToDateId(id);
        this.createVoorschotForm();
    }

    private fillJaren() {
        const huidigJaar = Number(new Date().toISOString().substring(0, 4));
        this.jaren.push(huidigJaar);
        for (let i = 1; i < 6; i++) {
            this.jaren.unshift(huidigJaar - i);
        }
        this.jaren.push(huidigJaar + 1);
    }

    private createVoorschotForm() {
        this.vsForm = this.fb.nonNullable.group({
            'mndNr': [this.voorschot.id.maand.nr, [Validators.min(0), Validators.max(12)]],
            'jaar': [this.voorschot.id.jaar, [validJaar()]],
            'bedrag': [this.voorschot.bedrag.waarde, [Validators.required, greaterZero()]]
        }, { validators: voorschotFormValidator(this.existing) });
    }

    private compareVoorschotten(a: Voorschot, b: Voorschot): number {
        if (a.id.jaar == b.id.jaar) {
            return a.id.maand.nr - b.id.maand.nr;
        }
        else {
            return a.id.jaar - b.id.jaar;
        }
    }

}
