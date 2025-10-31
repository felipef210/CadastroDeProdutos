import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function inteiroValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = control.value;

    if (valor === null || valor === undefined || valor === '')
      return null;
    

    const numero = Number(valor);

    if (isNaN(numero) || !Number.isInteger(numero))
      return { inteiro: true };

    return null;
  };
}