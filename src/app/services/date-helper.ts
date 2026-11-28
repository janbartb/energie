import { Injectable } from '@angular/core';
import { DateId, Maand } from '../model/misc';

@Injectable({
    providedIn: 'root',
})
export class DateHelper {
    private maanden: Maand[] = this.fillMaanden();

    jmToDateId(j: number, m: number): DateId {
        const mnd = (m < 10) ? '0' + m : '' + m;
        const id = j + mnd;
        return this.idToDateId(id);
    }

    idToDateId(id: string): DateId {
        const result = new DateId();
        if (id.length != 6) {
            result.id = 'Error-' + id;
            return result;
        }
        result.id = id;
        const mndNr = Number(id.substring(4));
        result.maand = this.getMaand(mndNr);
        result.jaar = Number(id.substring(0, 4));
        return result;
    }

    DateIdToId(did: DateId): string {
        const mnd = (did.maand.nr < 10) ? '0' + did.maand.nr : '' + did.maand.nr;
        return did.jaar + mnd;
    }

    getMaanden(): Maand[] {
        return this.maanden;
    }

    getMaand(nr: number): Maand {
        return this.getMaandByIdx(nr - 1);
    }

    getMaandByIdx(idx: number): Maand {
        return this.maanden[idx];
    }

    private fillMaanden(): Maand[] {
        const result: Maand[] = [];
        result.push(new Maand(1, 'januari', 'jan'));
        result.push(new Maand(2, 'februari', 'feb'));
        result.push(new Maand(3, 'maart', 'mrt'));
        result.push(new Maand(4, 'april', 'apr'));
        result.push(new Maand(5, 'mei', 'mei'));
        result.push(new Maand(6, 'juni', 'jun'));
        result.push(new Maand(7, 'juli', 'jul'));
        result.push(new Maand(8, 'augustus', 'aug'));
        result.push(new Maand(9, 'september', 'sep'));
        result.push(new Maand(10, 'oktober', 'okt'));
        result.push(new Maand(11, 'november', 'nov'));
        result.push(new Maand(12, 'december', 'dec'));
        return result;
    }
}
