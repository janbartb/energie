export class Alert {
    text: string = '';
    type: string = '';
    duration: number = 0;
}

export class ApiResponse {
    status: number = 0;
    statusText: string = '';
    message: string = '';
    error?: ApiError;
    data: any;
}

export class ApiError {
    code: string = '';
    message: string = '';
    errno?: number;
    call?: string;
}

export class Btn {
    id: string = '';
    text: string = '';
    key: BtnKey = new BtnKey('', -1);
    default: boolean = false;
    clicked: boolean = false;

    constructor(id: string, txt: string, key?: string, keyPos?: number) {
        this.id = id;
        this.text = txt;
        if (key) {
            this.key = new BtnKey(key, -1);
            if (key == 'enter') {
                this.default = true;
            }
            else if (keyPos && keyPos > 0) {
                this.key.pos = keyPos;
            }
        }
    }
}

export class BtnKey {
    key: string = '';
    pos: number = -1;

    constructor(k: string, p: number) {
        this.key = k;
        this.pos = p;
    }
}

export class DateId {
    id: string = '';
    jaar: number = 0;
    maand: Maand = new Maand(-1, '', '');
}

export class Maand {
    idx: number = -1;
    nr: number = 0;
    lang: string = '';
    kort: string = '';

    constructor(n: number, lng: string, krt: string) {
        this.nr = n;
        this.idx = n - 1;
        this.lang = lng;
        this.kort = krt;
    }
}

export class Bedrag {
    waarde: number = 0;
    currency: string = '€';

    constructor(val: number) {
        this.waarde = val;
    }
}
