import { Component, Input } from '@angular/core';
import { Voorschot } from '../../model/seizoen';
import { CmpBedrag } from '../cmp-bedrag/cmp-bedrag';

@Component({
    selector: 'app-cmp-voorschot',
    imports: [
        CmpBedrag
    ],
    templateUrl: './cmp-voorschot.html',
    styleUrl: './cmp-voorschot.css',
})
export class CmpVoorschot {
    @Input() voorschot: Voorschot = new Voorschot();
    @Input() layout: string = 'row';
}
