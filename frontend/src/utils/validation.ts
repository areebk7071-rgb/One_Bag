export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

/**
 * Validates Pakistani mobile numbers such as 0300-1234567, 03001234567,
 * +923001234567, or 923001234567.
 */
export function validatePakistaniPhone(raw: string): {
  valid: boolean;
  formatted: string;
  telHref: string;
} {
  const digits = raw.replace(/[^\d+]/g, '');

  let localTenDigits: string | null = null;
  if (/^\+923\d{9}$/.test(digits)) {
    localTenDigits = digits.slice(3);
  } else if (/^923\d{9}$/.test(digits)) {
    localTenDigits = digits.slice(2);
  } else if (/^03\d{9}$/.test(digits)) {
    localTenDigits = digits.slice(1);
  }

  if (!localTenDigits) {
    return {
      valid: false,
      formatted: raw.trim(),
      telHref: '',
    };
  }

  const formatted = `0${localTenDigits.slice(0, 3)}-${localTenDigits.slice(3)}`;
  const telHref = `tel:+92${localTenDigits}`;
  return { valid: true, formatted, telHref };
}
