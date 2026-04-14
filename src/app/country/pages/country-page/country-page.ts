import { CountryService } from './../../service/country.service';
import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, effect, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Country } from '../../service/interfaces/country.interface';
import { filter, switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-country-page',
  imports: [JsonPipe, ReactiveFormsModule],
  templateUrl: './country-page.html',
  standalone: true
})
export class CountryPage {

  fb = inject(FormBuilder);

  countryService = inject(CountryService);
  regions = signal(this.countryService.regions);
  countriesByRegion = signal<Country[]>([]);
  borders = signal<Country[]>([]);

  myForm = this.fb.group({
    region: ['', Validators.required],
    country: ['', Validators.required],
    border: ['', Validators.required],
  })

  onFormChanged = effect((onCleanup) => {//este effect es solo para usar el onCleanup, no para ver signals
    const regionSubscription = this.onRegionChanged();
    const countrySubscription = this.onCountryChanged();
    onCleanup(() => {
      regionSubscription.unsubscribe();
      countrySubscription.unsubscribe();

    })
  })

  onRegionChanged() {
    return this.myForm.get('region')!.valueChanges
      .pipe(
        tap(() => this.myForm.get('country')!.setValue('')),
        tap(() => this.myForm.get('border')!.setValue('')),
        tap(() => {
          this.borders.set([]);
          this.countriesByRegion.set([])
        }),
        switchMap(region => //transforma el observable original por uno diferente
          this.countryService.getCountriesByRegion(region ?? ''))
      )
      .subscribe((countries) => { //ya no son region por culpa del swithMap
        this.countriesByRegion.set(countries);
      })
  }

  onCountryChanged() {
    return this.myForm.get('country')!.valueChanges
      .pipe(
        tap(() => this.myForm.get('border')!.setValue('')),
        tap(() => {
          this.borders.set([]);
        }),
        filter((value) => value!.length > 0),
        switchMap((aphaCode) => //transforma el observable original por uno diferente: a 'country'
          this.countryService.getCountryByAlphaCode(aphaCode ?? '')
        ),        
        switchMap((country) => //transforma el observable original por uno diferente: a 'borders'
          this.countryService.getCountryNamesByCodesArray(country.borders)
        )
      )
      .subscribe((borders) => { //ahora lo que espera recibir son arreglo de 'borders' (tipo Country)
        this.borders.set(borders);
      })
  }


}
