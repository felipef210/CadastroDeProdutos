import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function apenasNumerosValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = control.value;

    const regex = /^[0-9.,]*$/;

    return regex.test(valor) ? null : { caracterInvalido: true };
  };
}