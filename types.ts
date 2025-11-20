export enum Currency {
  TRY = 'TRY',
  USD = 'USD',
  SYP = 'SYP',
}

export interface ExchangeRate {
  from: Currency;
  to: Currency;
  rate: number;
}

export interface Transaction {
  id: string;
  amountSent: number;
  currencySent: Currency;
  amountReceived: number;
  currencyReceived: Currency;
  receiverName: string;
  receiverCity: string;
  receiverPhone: string;
  date: string;
  status: 'pending' | 'completed' | 'cancelled';
}

export interface MarketInfo {
  tip: string;
  trend: 'up' | 'down' | 'stable';
}