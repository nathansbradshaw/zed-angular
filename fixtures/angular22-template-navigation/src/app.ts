import { Component } from '@angular/core';
import { Accent } from './accent';
import { UserCard } from './card';

@Component({
  selector: 'fixture-app',
  imports: [UserCard, Accent],
  templateUrl: './app.html',
})
export class App {}
