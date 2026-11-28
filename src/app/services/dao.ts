import { Injectable } from '@angular/core';
import { ApiResponse } from '../model/misc';
import { Seizoen, Voorschot } from '../model/seizoen';

@Injectable({
    providedIn: 'root',
})
export class Dao {
    private apiUrl: string;
    private myHeaders: Headers = new Headers();

    constructor() {
        this.apiUrl = 'http://localhost:8080/energapi';
        this.myHeaders.append("Content-Type", "application/json");
    }

    // SEIZOENEN

    async getSeizoenen(): Promise<string[]> {
        const result: string[] = await this.getResource(this.apiUrl + '/seizoenen');
        return result;
    }

    async getSeizoenFile(seizoen: string): Promise<Seizoen> {
        const result: Seizoen = await this.getResource(this.apiUrl + `/seizoenen/${seizoen}`);
        return result;
    }

    async saveSeizoenfile(seizoen: string, data: Seizoen): Promise<ApiResponse> {
        const response: Response = await fetch(this.apiUrl + `/seizoenen/${seizoen}`, {
            method: 'POST',
            body: JSON.stringify(data),
            headers: this.myHeaders
        });
        const json: ApiResponse = await response.json();
        if (!response.ok) {
            throw new Error(json.message);
        }
        return json;
    }

    async createSeizoen(seizoen: string): Promise<ApiResponse> {
        const response: Response = await fetch(this.apiUrl + '/seizoenen', {
            method: 'POST',
            body: JSON.stringify([seizoen]),
            headers: this.myHeaders
        });
        const json: ApiResponse = await response.json();
        if (!response.ok) {
            throw new Error(json.message);
        }
        return json;
    }

    // VOORSCHOTTEN

    async getVoorschotten(): Promise<Voorschot[]> {
        const result: Voorschot[] = await this.getResource(this.apiUrl + '/voorschotten');
        return result;
    }

    async saveVoorschotten(data: Voorschot[]): Promise<ApiResponse> {
        const response: Response = await fetch(this.apiUrl + `/voorschotten`, {
            method: 'POST',
            body: JSON.stringify(data),
            headers: this.myHeaders
        });
        const json: ApiResponse = await response.json();
        if (!response.ok) {
            throw new Error(json.message);
        }
        return json;
    }
    
    // ALGEMEEN

    async getResource(url: string) {
        const response: Response = await fetch(url);
        const json: ApiResponse = await response.json();
        if (!response.ok) {
            throw new Error(json.message);
        }
        return json.data;
    }

}
