import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { combineLatest, Observable, of } from 'rxjs';
import { Country } from './interfaces/country.interface';

@Injectable({providedIn: 'root'})
export class CountryService {
    constructor() { }
    private baseUrl = 'https://restcountries.com/v3.1';
    http = inject(HttpClient);

    private _regions = [
        'Africa',
        'Americas',
        'Asia',
        'Europe',
        'Oceania',
    ];

    get regions(): string[] {
        return [...this._regions];
    }

    getCountriesByRegion( region:string):Observable<Country[]> {
        if (!region) return of([]);

        const url = `${this.baseUrl}/region/${region}?fields=cca3,name,borders`
        return this.http.get<Country[]>(url);
    }

    getCountryByAlphaCode(alphaCopde:string):Observable<Country> {
        const url = `${this.baseUrl}/alpha/${alphaCopde}?fields=cca3,name,borders`
        return this.http.get<Country>(url);
    }

    getCountryNamesByCodesArray(countryCodes:string[]):Observable<Country[]>{
        if(!countryCodes || countryCodes.length === 0) return of([]);
        const countriesRquest:Observable<Country>[] = [];
        countryCodes.forEach(code =>{
            const request = this.getCountryByAlphaCode(code);
            countriesRquest.push(request);
        });
        //va a esperar que todas las peticiones se cumplan correctamente para devolver el arreglo
        return combineLatest(countriesRquest);
    }

}