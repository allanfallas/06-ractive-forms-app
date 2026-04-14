import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '../../../utils/forms-utils';

@Component({
  selector: 'app-register-page',
  imports: [JsonPipe, ReactiveFormsModule],
  templateUrl: './register-page.html',
  standalone: true
})
export class RegisterPage {

  fb = inject(FormBuilder);
  formUtils = FormUtils;

  myForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.pattern(this.formUtils.namePattern)]],
    username: ['', [
      Validators.required, 
      Validators.pattern(this.formUtils.notOnlySpacesPattern), 
      this.formUtils.notStrider]],
    email: ['', [
      Validators.required,
      Validators.pattern(this.formUtils.emailPattern)
    ],
      [this.formUtils.checkingServerResponse]
    ],
    password: ['', [Validators.required, Validators.minLength(6), Validators.pattern(this.formUtils.notOnlySpacesPattern)]],
    password2: ['', Validators.required],
  }, {
    validators: this.formUtils.fieldsMatch('password1', 'password2') /*this.formUtils.passwordsMatchValidator*/
  })



  onSubmit() {
    this.myForm.markAllAsTouched();
  }

}
