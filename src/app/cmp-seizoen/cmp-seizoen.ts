import { Component, inject, OnInit } from '@angular/core';
import { Base } from '../base/base';
import { ActivatedRoute } from '@angular/router';
import { DateHelper } from '../services/date-helper';
import { Seizoen, SeizoenMaand, Voorschot } from '../model/seizoen';
import { CmpBedrag } from '../shared/cmp-bedrag/cmp-bedrag';
import { SeizoenMaandDialogType } from '../model/dialogs';
import { SeizoenMaandDialog } from '../shared/seizoen-maand-dialog/seizoen-maand-dialog';

@Component({
    selector: 'app-cmp-seizoen',
    imports: [
        CmpBedrag,
        SeizoenMaandDialog
    ],
    templateUrl: './cmp-seizoen.html',
    styleUrl: './cmp-seizoen.css',
})
export class CmpSeizoen extends Base implements OnInit {
    route = inject(ActivatedRoute);
    seizoen: Seizoen = new Seizoen();
    voorschotten: Voorschot[] = [];
    maandDialog: SeizoenMaandDialogType = new SeizoenMaandDialogType(-1, new SeizoenMaand());

    maandClicked(idx: number) {
        this.maandDialog.idx = idx;
        this.maandDialog.maand = JSON.parse(JSON.stringify(this.seizoen.maanden[idx]));
        this.maandDialog.open = true;
    }

    maandDialogReplied(doSave: boolean) {
        if (!doSave) {
            this.maandDialog.open = false;
            return;
        }
        this.seizoen.maanden[this.maandDialog.idx] = this.maandDialog.maand;
        this.berekenTotaal();
        this.dao.saveSeizoenfile('' + this.seizoen.jaar, this.seizoen)
        .then(resp => {
            this.alert.showSuccess(`Seizoen ${this.seizoen.jaar} succesvol opgeslagen`);
        })
        .catch(err => this.alert.showError(err));
        this.maandDialog.open = false;
    }

    override ngOnInit(): void {
        super.ngOnInit();
        this.header.subtitle = 'Seizoen ';

        const jaar: string | null = this.route.snapshot.paramMap.get('jaar');
        if (!jaar) {
            this.alert.showError('Kan seizoen jaar in URL niet vinden.');
            return;
        }
        
        this.header.subtitle += jaar;
        Promise.all([
            this.dao.getSeizoenFile(jaar),
            this.dao.getVoorschotten()
        ])
        .then(results => {
            this.seizoen = results[0];
            this.voorschotten = results[1];
            this.voorschotten.sort(this.compareVoorschotten);
            this.bijwerkenSeizoenVoorschotten();
            this.berekenTotaal();
        })
        .catch(err => this.alert.showError(err));
    }

    bijwerkenSeizoenVoorschotten() {
        this.seizoen.maanden.forEach(mnd => {
            this.voorschotten.forEach(vs => {
                if (mnd.id.id >= vs.id.id) {
                    mnd.voorschot = vs.bedrag;
                }
            });
        });
    }

    private berekenTotaal() {
        this.resetTotaal();
        this.seizoen.maanden.forEach(mnd => {
            this.seizoen.totaal.voorschot.waarde += mnd.voorschot.waarde;
            this.seizoen.totaal.stroom.vast.verbruik += mnd.stroom.vast.verbruik;
            this.seizoen.totaal.stroom.vast.kosten.waarde += mnd.stroom.vast.kosten.waarde;
            this.seizoen.totaal.stroom.vari.verbruik += mnd.stroom.vari.verbruik;
            this.seizoen.totaal.stroom.vari.kosten.waarde += mnd.stroom.vari.kosten.waarde;
            this.seizoen.totaal.stroom.totKost.waarde += mnd.stroom.totKost.waarde;
            this.seizoen.totaal.gas.vast.verbruik += mnd.gas.vast.verbruik;
            this.seizoen.totaal.gas.vast.kosten.waarde += mnd.gas.vast.kosten.waarde;
            this.seizoen.totaal.gas.vari.verbruik += mnd.gas.vari.verbruik;
            this.seizoen.totaal.gas.vari.kosten.waarde += mnd.gas.vari.kosten.waarde;
            this.seizoen.totaal.gas.totKost.waarde += mnd.gas.totKost.waarde;
            this.seizoen.totaal.totKost.waarde += mnd.totKost.waarde;
        });
        this.seizoen.restant.waarde = this.seizoen.totaal.voorschot.waarde - this.seizoen.totaal.totKost.waarde;
    }

    private resetTotaal() {
        this.seizoen.totaal.voorschot.waarde = 0;
        this.seizoen.totaal.stroom.vast.verbruik = 0;
        this.seizoen.totaal.stroom.vast.kosten.waarde = 0;
        this.seizoen.totaal.stroom.vari.verbruik = 0;
        this.seizoen.totaal.stroom.vari.kosten.waarde = 0;
        this.seizoen.totaal.stroom.totKost.waarde = 0;
        this.seizoen.totaal.gas.vast.verbruik = 0;
        this.seizoen.totaal.gas.vast.kosten.waarde = 0;
        this.seizoen.totaal.gas.vari.verbruik = 0;
        this.seizoen.totaal.gas.vari.kosten.waarde = 0;
        this.seizoen.totaal.gas.totKost.waarde = 0;
        this.seizoen.totaal.totKost.waarde = 0;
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
