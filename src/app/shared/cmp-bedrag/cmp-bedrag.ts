import { Component, Input } from '@angular/core';
import { Bedrag } from '../../model/misc';
import { DecimalPipe } from '@angular/common';

@Component({
    selector: 'app-cmp-bedrag',
    imports: [
        DecimalPipe
    ],
    templateUrl: './cmp-bedrag.html',
    styleUrl: './cmp-bedrag.css',
})
export class CmpBedrag {
    @Input() bedrag: Bedrag = new Bedrag(0);
    @Input() heel: boolean = false;
}
