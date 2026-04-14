export interface Ticket {
  id: number;
  title: string;
  status: 'Open' | 'In Progress' | 'Closed';
}