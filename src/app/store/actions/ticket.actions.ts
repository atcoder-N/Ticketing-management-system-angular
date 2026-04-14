import { createAction, props } from '@ngrx/store';
import { Ticket } from '../models/ticket.model';

export const addTicket = createAction(
  '[Ticket] Add',
  props<{ ticket: Ticket }>()
);

export const deleteTicket = createAction(
  '[Ticket] Delete',
  props<{ id: number }>()
);

export const updateStatus = createAction(
  '[Ticket] Update Status',
  props<{ id: number; status: 'Open' | 'In Progress' | 'Closed' }>()
);