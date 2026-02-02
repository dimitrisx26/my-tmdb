import { Directive } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

/**
 * Directive that validates search input fields.
 * Ensures that the input meets specific criteria such as minimum length and allowed characters.
 */
@Directive({
  selector: '[searchQueryValidator]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: SearchValidatorDirective,
      multi: true
    }
  ]
})
export class SearchValidatorDirective implements Validator {
  validate(control: AbstractControl): ValidationErrors | null {
    const value = control.value.trim();
    const minLength = 3;
    const validCharacters = /[^a-zA-Z0-9 ]/;

    if (value.length < minLength) {
      return { 'minLength': { requiredLength: minLength, actualLength: value.length } };
    }

    if (validCharacters.test(value)) {
      return { 'invalidCharacters': { value: value.match(validCharacters) } };
    }

    return null;
  }
}
