// Internationalization & Localization Formatters (Persian & English)
import { SupportedLocale } from './types';

// Persian Digit mapping
const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(value: string | number): string {
  if (value === null || value === undefined) return '';
  return String(value).replace(/[0-9]/g, (w) => PERSIAN_DIGITS[parseInt(w, 10)]);
}

export function formatNumber(value: number, locale: SupportedLocale): string {
  if (isNaN(value)) return '0';
  if (locale === 'fa') {
    return toPersianDigits(new Intl.NumberFormat('fa-IR').format(value));
  }
  return new Intl.NumberFormat('en-US').format(value);
}

export function formatCurrencyUSD(amountUSD: number, locale: SupportedLocale): string {
  if (locale === 'fa') {
    return `${toPersianDigits(amountUSD.toFixed(2))} $`;
  }
  return `$${amountUSD.toFixed(2)}`;
}

export const formatCurrency = formatCurrencyUSD;
export const formatDate = formatLocalizedDate;

const PERSIAN_MONTHS = [
  'فروردین', 'اردیبهشت', 'خرداد',
  'تیر', 'مرداد', 'شهریور',
  'مهر', 'آبان', 'آذر',
  'دی', 'بهمن', 'اسفند'
];

/**
 * Gregorian to Jalali (Solar Hijri) Date Conversion
 * Standard algorithm for converting AD to Solar Hijri date
 */
export function gregorianToJalali(gy: number, gm: number, gd: number): { year: number; month: number; day: number } {
  const g_d_m = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  let jy: number;
  if (gy > 1600) {
    jy = 979;
    gy -= 1600;
  } else {
    jy = 0;
    gy -= 621;
  }
  const gy2 = gm > 2 ? gy + 1 : gy;
  let days =
    365 * gy +
    Math.floor((gy2 + 3) / 4) -
    Math.floor((gy2 + 99) / 100) +
    Math.floor((gy2 + 399) / 400) -
    80 +
    gd +
    g_d_m[gm - 1];
  jy += 33 * Math.floor(days / 12053);
  days %= 12053;
  jy += 4 * Math.floor(days / 1461);
  days %= 1461;
  if (days > 365) {
    jy += Math.floor((days - 1) / 365);
    days = (days - 1) % 365;
  }
  const jm =
    days < 186
      ? 1 + Math.floor(days / 31)
      : 7 + Math.floor((days - 186) / 30);
  const jd = 1 + (days < 186 ? days % 31 : (days - 186) % 30);
  return { year: jy, month: jm, day: jd };
}

/**
 * Formats a Date object or ISO string into a human-readable localized date.
 * Persian output: e.g. "۲۶ مرداد ۱۴۰۵"
 * English output: e.g. "August 26, 2026"
 */
export function formatLocalizedDate(dateInput: string | number | Date, locale: SupportedLocale): string {
  try {
    const d = new Date(dateInput);
    if (isNaN(d.getTime())) return String(dateInput);

    if (locale === 'fa') {
      const gy = d.getFullYear();
      const gm = d.getMonth() + 1;
      const gd = d.getDate();
      const jalali = gregorianToJalali(gy, gm, gd);
      const monthName = PERSIAN_MONTHS[jalali.month - 1] || '';
      return `${toPersianDigits(jalali.day)} ${monthName} ${toPersianDigits(jalali.year)}`;
    }

    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(d);
  } catch {
    return String(dateInput);
  }
}
