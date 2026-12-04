import { Component } from '@angular/core';
import { Accent } from './accent';

@Component({
  selector: 'inline-example',
  imports: [Accent],
  template: `<button [appAccent]="'teal'">Save</button>`,
})
export class InlineExample {}

@Component({
  selector: 'outside-scope',
  template: `<button appAccent>Save</button>`,
})
export class OutsideScope {}
