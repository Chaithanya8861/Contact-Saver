import { Component } from '@angular/core';
import { Contacts } from './contacts/contacts';

@Component({
  imports: [Contacts],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App { }