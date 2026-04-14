import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// ✅ IMPORTANT IMPORTS
import { TicketForm } from './ticket-form/ticket-form';
import { TicketList } from './ticket-list/ticket-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    TicketForm,
    TicketList
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {}