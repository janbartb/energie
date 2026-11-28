import { Component, EventEmitter, HostListener, Input, OnInit, Output } from '@angular/core';
import { NieuwSeizoenDialogType } from '../../model/dialogs';
import { Btn, Maand } from '../../model/misc';
import { Button } from '../button/button';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-nieuw-seizoen-dialog',
    imports: [
        FormsModule,
        Button
    ],
    templateUrl: './nieuw-seizoen-dialog.html',
    styleUrl: './nieuw-seizoen-dialog.css',
})
export class NieuwSeizoenDialog implements OnInit {
    @Input() dialog: NieuwSeizoenDialogType = new NieuwSeizoenDialogType(0, new Maand(0, '', ''));
    @Input() sure: boolean = false;
    @Input() maanden: Maand[] = [];
    @Output() reply: EventEmitter<boolean> = new EventEmitter<boolean>();
    idxMaand: number = -1;

    btnConfirm: Btn = new Btn('ja', 'Ja');
    btnCancel: Btn = new Btn('nee', 'Nee');

    confirmed() {
        this.reply.emit(true);
    }

    canceled() {
        this.reply.emit(false);
    }

    maandChanged() {
        this.dialog.maand = this.maanden[this.idxMaand];
    }

    @HostListener('document:keyup', ['$event'])
    handleKeyboardEvent(event: KeyboardEvent): boolean {
        console.log(event.code + ' : ' + event.key);
        if (event.key === 'Enter') {
            this.buttonPressed(this.btnConfirm);
            return false;
        }
        if (event.key === 'Escape') {
            this.buttonPressed(this.btnCancel);
            return false;
        }
        return false;
    }

    ngOnInit(): void {
        this.idxMaand = 0;
        this.maandChanged();
    }

    private buttonPressed(btn: Btn) {
        btn.clicked = true;
        setTimeout(() => {
            btn.clicked = false;
            setTimeout(() => {
                if (btn.id == 'ja') {
                    this.confirmed();
                }
                else if (btn.id == 'nee') {
                    this.canceled();
                }
            }, 250);
        }, 250);
    }

}
