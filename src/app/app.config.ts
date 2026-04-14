import { provideStore } from '@ngrx/store';
import { ticketReducer } from './store/reducers/ticket.reducer';

export const appConfig = {
  providers: [
    provideStore({
      tickets: ticketReducer
    })
  ]
};