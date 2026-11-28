import { Bedrag, DateId } from "./misc";

export class Seizoen {
    jaar: number = 0;
    startMaand: number = 0;
    maanden: SeizoenMaand[] = [];
    totaal: SeizoenMaand = new SeizoenMaand();
    restant: Bedrag = new Bedrag(0);
}

export class SeizoenMaand {
    id: DateId = new DateId();
    voorschot: Bedrag = new Bedrag(0);
    gas: SeizoenMaandData = new SeizoenMaandData();
    stroom: SeizoenMaandData = new SeizoenMaandData();
    totKost: Bedrag = new Bedrag(0);
}

export class SeizoenMaandData {
    vast: MaandData = new MaandData();
    vari: MaandData = new MaandData();
    totKost: Bedrag = new Bedrag(0);
}

export class MaandData {
    verbruik: number = 0;
    kosten: Bedrag = new Bedrag(0);
}

export class Voorschot {
    id: DateId = new DateId();
    bedrag: Bedrag = new Bedrag(0);
}