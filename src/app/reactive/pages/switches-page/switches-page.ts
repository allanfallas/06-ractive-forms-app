import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '../../../utils/forms-utils';

@Component({
  selector: 'app-switches-page',
  imports: [JsonPipe, ReactiveFormsModule],
  templateUrl: './switches-page.html',
  standalone: true,
})
export class SwitchesPage {

  fb = inject(FormBuilder);

  formUtils = FormUtils;

  myForm: FormGroup = this.fb.group({
    gender: ['M', Validators.required],
    wantNotification: [true],
    termsAndConditions: [false, Validators.requiredTrue],
  })

  onSubmit(){
    this.myForm.markAllAsTouched();
    console.log(this.myForm.value);
  }

 }
