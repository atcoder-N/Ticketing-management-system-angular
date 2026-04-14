import { createReducer, on } from '@ngrx/store';
import * as TicketActions from '../actions/ticket.actions';
import { Ticket } from '../models/ticket.model';

// ✅ state ko object banaya
export interface TicketState {
  tickets: Ticket[];
}

export const initialState: TicketState = {
  tickets: []
};

export const ticketReducer = createReducer(

  initialState,

  on(TicketActions.addTicket, (state, { ticket }) => ({
    ...state,
    tickets: [...state.tickets, ticket]
  })),

  on(TicketActions.deleteTicket, (state, { id }) => ({
    ...state,
    tickets: state.tickets.filter(t => t.id !== id)
  })),

  on(TicketActions.updateStatus, (state, { id, status }) => ({
    ...state,
    tickets: state.tickets.map(t =>
      t.id === id ? { ...t, status } : t
    )
  }))
);