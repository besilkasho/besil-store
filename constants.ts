import { Currency, ExchangeRate } from './types';

// Simulated Exchange Rates (In a real app, fetch from API)
// 1 TRY = X Target
export const INITIAL_RATES: ExchangeRate[] = [
  { from: Currency.TRY, to: Currency.USD, rate: 0.030 }, // ~33 TRY per USD
  { from: Currency.TRY, to: Currency.SYP, rate: 420 },   // Volatile market rate
];

export const CITIES = [
  "دمشق",
  "حلب",
  "إدلب",
  "حمص",
  "اللاذقية",
  "حماة",
  "القامشلي",
  "درعا"
];

export const APP_NAME = "بأسل ستور";
export const CONTACT_WHATSAPP = "905344807784";
export const CONTACT_WHATSAPP_DISPLAY = "+90 534 480 7784";
export const CONTACT_INSTAGRAM = "besil_abo_leith";