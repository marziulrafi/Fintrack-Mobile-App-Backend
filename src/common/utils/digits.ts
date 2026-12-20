const BANGLA_DIGITS = '০১২৩৪৫৬৭৮৯';


export function toAsciiDigits(text: string): string {
  return text.replace(/[০-৯]/g, (digit) => String(BANGLA_DIGITS.indexOf(digit)));
}
