export enum PaymentMethod {
  CASH = 'Cash',
  CARD = 'Card',
  ONLINE = 'Online',
}

export interface Payment {
  id: string;
  studentName: string;
  amount: number;
  date: string;
  method: PaymentMethod;
}

export interface ToastMessage {
  message: string;
  type: 'success' | 'error';
}