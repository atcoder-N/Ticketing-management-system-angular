import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { CommonModule } from '@angular/common';
import { Ticket } from '../store/models/ticket.model';
import { deleteTicket, updateStatus } from '../store/actions/ticket.actions';
import { Observable } from 'rxjs';
import { selectTickets } from '../store/selectors/tickets.selector';

@Component({
  selector: 'app-ticket-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ticket-list.html'
})
export class TicketList {

  tickets$: Observable<Ticket[]>;

  constructor(private store: Store<{ tickets: any }>) {
    this.tickets$ = this.store.select(selectTickets);
  }

  delete(id: number) {
    this.store.dispatch(deleteTicket({ id }));
  }

  update(id: number, status: 'Open' | 'In Progress' | 'Closed') {
    this.store.dispatch(updateStatus({ id, status }));
  }
}
 