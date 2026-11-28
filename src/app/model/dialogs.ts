import { Maand } from "./misc";
import { SeizoenMaand } from "./seizoen";

export class ConfirmDialogType {
    title: string = '';
    texts: string[] = [];
    sureText: string = 'Weet je het zeker?';
    followUp: string = '';
    open: boolean = false;

    constructor(title: string, texts?: string[]) {
        this.title = title;
        if (texts) {
            this.texts = texts;
        }
    }
}

export class NieuwSeizoenDialogType {
    jaar: number = 0;
    maand: Maand = new Maand(0, '', '');
    sureText: string = 'Weet je het zeker?';
    open: boolean = false;

    constructor(jr: number, mnd: Maand) {
        this.jaar = jr;
        this.maand = mnd;
    }
}

export class SeizoenMaandDialogType {
    idx: number = -1;
    maand: SeizoenMaand = new SeizoenMaand();
    open: boolean = false;

    constructor(i: number, mnd: SeizoenMaand) {
        this.idx = i;
        this.maand = mnd;
    }
}
