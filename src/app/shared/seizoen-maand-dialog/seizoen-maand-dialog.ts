import { Component, EventEmitter, HostListener, inject, Input, input, OnInit, Output } from '@angular/core';
import { SeizoenMaandDialogType } from '../../model/dialogs';
import { SeizoenMaand } from '../../model/seizoen';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { greaterZero } from '../../directives/validators';
import { Btn } from '../../model/misc';
import { Button } from '../button/button';
import { NgClass } from '@angular/common';

@Component({
    selector: 'app-seizoen-maand-dialog',
    imports: [
        ReactiveFormsModule,
        Button,
        NgClass
    ],
    templateUrl: './seizoen-maand-dialog.html',
    styleUrl: './seizoen-maand-dialog.css',
})
export class SeizoenMaandDialog implements OnInit {
    fb = inject(FormBuilder);
    @Input() dialog: SeizoenMaandDialogType = new SeizoenMaandDialogType(-1, new SeizoenMaand());
    @Output() reply: EventEmitter<boolean> = new EventEmitter<boolean>();

    btnSave: Btn = new Btn('save', 'Opslaan');
    btnCancel: Btn = new Btn('esc', 'Annuleer');

    dialogForm!: FormGroup;

    opslaanClicked() {
        if (!(this.dialogForm && this.dialogForm.valid)) {
            return;
        }
        this.dialog.maand.voorschot.waarde = this.dialogForm.get('voorschot')?.value;
        this.dialog.maand.stroom.vast.verbruik = this.dialogForm.get('strVstVerb')?.value;
        this.dialog.maand.stroom.vast.kosten.waarde = this.dialogForm.get('strVstKost')?.value;
        this.dialog.maand.stroom.vari.verbruik = this.dialogForm.get('strVarVerb')?.value;
        this.dialog.maand.stroom.vari.kosten.waarde = this.dialogForm.get('strVarKost')?.value;
        this.dialog.maand.gas.vast.verbruik = this.dialogForm.get('gasVstVerb')?.value;
        this.dialog.maand.gas.vast.kosten.waarde = this.dialogForm.get('gasVstKost')?.value;
        this.dialog.maand.gas.vari.verbruik = this.dialogForm.get('gasVarVerb')?.value;
        this.dialog.maand.gas.vari.kosten.waarde = this.dialogForm.get('gasVarKost')?.value;
        this.dialog.maand.stroom.totKost.waarde = this.dialog.maand.stroom.vast.kosten.waarde + this.dialog.maand.stroom.vari.kosten.waarde;
        this.dialog.maand.gas.totKost.waarde = this.dialog.maand.gas.vast.kosten.waarde + this.dialog.maand.gas.vari.kosten.waarde;
        this.dialog.maand.totKost.waarde = this.dialog.maand.stroom.totKost.waarde + this.dialog.maand.gas.totKost.waarde;
        this.reply.emit(true);
    }

    annuleerClicked() {
        this.reply.emit(false);
    }

    @HostListener('document:keyup', ['$event'])
    handleKeyboardEvent(event: KeyboardEvent): boolean {
        console.log(event.code + ' : ' + event.key);
        if (event.key === 'Enter' && this.dialogForm && this.dialogForm.valid) {
            this.buttonPressed(this.btnSave);
            return false;
        }
        if (event.key === 'Escape') {
            this.buttonPressed(this.btnCancel);
            return false;
        }
        return true;
    }

    ngOnInit(): void {
        this.createDialogForm();
    }

    private buttonPressed(btn: Btn) {
        btn.clicked = true;
        setTimeout(() => {
            btn.clicked = false;
            setTimeout(() => {
                if (btn.id == 'save') {
                    this.opslaanClicked();
                }
                else if (btn.id == 'esc') {
                    this.annuleerClicked();
                }
            }, 250);
        }, 250);
    }

    private createDialogForm() {
        this.dialogForm = this.fb.nonNullable.group({
            'voorschot': [this.dialog.maand.voorschot.waarde, [Validators.required, Validators.min(1)]],
            'strVstVerb': [this.dialog.maand.stroom.vast.verbruik, [Validators.required, Validators.min(1)]],
            'strVstKost': [this.dialog.maand.stroom.vast.kosten.waarde, [Validators.required]],
            'strVarVerb': [this.dialog.maand.stroom.vari.verbruik, [Validators.required, Validators.min(1)]],
            'strVarKost': [this.dialog.maand.stroom.vari.kosten.waarde, [Validators.required]],
            'gasVstVerb': [this.dialog.maand.gas.vast.verbruik, [Validators.required, Validators.min(1)]],
            'gasVstKost': [this.dialog.maand.gas.vast.kosten.waarde, [Validators.required]],
            'gasVarVerb': [this.dialog.maand.gas.vari.verbruik, [Validators.required, Validators.min(1)]],
            'gasVarKost': [this.dialog.maand.gas.vari.kosten.waarde, [Validators.required]]
        });
    }
}
