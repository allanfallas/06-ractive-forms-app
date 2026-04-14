import { AbstractControl, FormArray, FormGroup, ValidationErrors } from "@angular/forms";

async function sleep() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(true);
    }, 2500);
  })
}

export class FormUtils {

  static namePattern = '([a-zA-Z]+) ([a-zA-Z]+)';
  static emailPattern = '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$';
  static notOnlySpacesPattern = '^[a-zA-Z0-9]+$';

  static getTextErrors(errors: ValidationErrors) {

    for (const key of Object.keys(errors)) {
      switch (key) {
        case 'required':
          return 'Este campo es requerido';
        case 'minlenth':
          return `Minimo de ${errors['minlength'].requiredLength} caracteres.`;
        case 'min':
          return `Valor minimo de ${errors['min'].min}.`;
        case 'termsAndConditions':
          return 'Debe de aceptar las condiciones de uso';
      }

    }
    return null;
  }

  static isValidField(form: FormGroup, fieldName: string): boolean | null {
    return (
      form.controls[fieldName].errors &&
      form.controls[fieldName].touched);
  }

  static getFieldError(form: FormGroup, fieldName: string): string | null {
    if (this.isValidField(form, fieldName)) return null;
    const errors = form.controls[fieldName].errors ?? {};
    return this.getTextErrors(errors);

  }

  static getFieldErrorInArray(formArray: FormArray, index: number): string | null {
    if (formArray.controls.length === 0) return null;
    const errors = formArray.controls[index].errors ?? {};
    return this.getTextErrors(errors);

  }

  static isValidFieldArray(formArray: FormArray, index: number) {
    return (
      formArray.controls[index].errors && formArray.controls[index].touched
    )
  }

  static passwordsMatchValidator = (form: FormGroup) => {
    const pass1 = form.get('password')?.value;
    const pass2 = form.get('password2')?.value;
    const pass2Touched = form.get('password2')?.touched;

    return ((pass1 === pass2) && (!pass2Touched)) ? null : { passwordsMismatch: true };
  };

  static fieldsMatch(field1: string, field2: string) {
    return (formGroup: AbstractControl) => {
      const field1Value = formGroup.get(field1)?.value;
      const field2Value = formGroup.get(field2)?.value;

      return field1Value === field2Value ? null : { doNotMatch: true }
    }
  }

  static async checkingServerResponse(control: AbstractControl): Promise<ValidationErrors | null> {

    await sleep();

    const formValue = control.value;

    if(formValue === 'hola@mundo.com'){
      return {
        emailTaken: true
      }
    }

    return null;
  }

  static notStrider(control: AbstractControl):ValidationErrors | null{
    return control.value.toString().toLowerCase() === 'strider' ? { isStrider: true } : null;
  }


}