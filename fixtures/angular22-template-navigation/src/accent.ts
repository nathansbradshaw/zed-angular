import { Directive, input } from '@angular/core';

@Directive({ selector: '[appAccent]' })
export class Accent {
  readonly color = input.required<string>({ alias: 'appAccent' });
}
