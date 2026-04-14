import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { addTicket } from '../store/actions/ticket.actions';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Ticket } from '../store/models/ticket.model'; // ✅ import model

@Component({
  selector: 'app-ticket-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './ticket-form.html'
})
export class TicketForm {

  title = '';

  // ✅ Store ko type diya
  constructor(private store: Store<{ tickets: Ticket[] }>) {}

  add() {
    if (!this.title.trim()) return;

    const ticket: Ticket = {   // ✅ proper typing
      id: Date.now(),
      title: this.title,
      status: 'Open'
    };

    this.store.dispatch(addTicket({ ticket }));
    this.title = '';
  }
}