import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TicketState } from '../reducers/ticket.reducer';

// ✅ feature selector
export const selectTicketState =
  createFeatureSelector<TicketState>('tickets');

// ✅ actual data selector
export const selectTickets = createSelector(
  selectTicketState,
  (state) => state.tickets
);