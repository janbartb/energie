import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root',
})
export class Headers {
    title: string = 'EVS - Energie Verbruik Systeem';
    subtitle: string = '';
    seizoen: string = '';
    datum: string = '';

    setTitles(t: string, subt: string) {
        this.title = t;
        this.subtitle = subt;
    }

}
