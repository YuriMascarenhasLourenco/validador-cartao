function validateCreditCard(cardNumber) {
  const sanitized = cardNumber.replace(/\D/g, ''); // Remove all non-digits

  // Card flag patterns
  const cardPatterns = {
    visa: /^4\d{12}(\d{3})?$/,
    mastercard: /^(5[1-5]\d{14}|2(2[2-9]\d{12}|[3-6]\d{13}|7([01]\d{12}|20\d{12})))$/,
    amex: /^3[47]\d{13}$/,
    diners: /^3(0[0-5]|[68]\d)\d{11}$/,
    discover: /^6(?:011|5\d{2})\d{12}$/,
    enroute: /^(2014|2149)\d{11}$/,
    jcb: /^(352[89]|35[3-8][0-9])\d{12}$/,
    voyage: /^8699\d{11}$/, // Placeholder, not commonly used
    hipercard: /^(38\d{17}|60\d{14})$/,
    aura: /^50\d{14,17}$/,
  };

  const flag = Object.keys(cardPatterns).find(key => cardPatterns[key].test(sanitized));

  if (!flag) {
    return { valid: false, flag: null, reason: "Unknown or invalid pattern" };
  }

  if (!luhnCheck(sanitized)) {
    return { valid: false, flag, reason: "Invalid Luhn checksum" };
  }

  return { valid: true, flag };
}

// Luhn algorithm
function luhnCheck(number) {
  let sum = 0;
  let shouldDouble = false;

  // Process digits right to left
  for (let i = number.length - 1; i >= 0; i--) {
    let digit = parseInt(number[i]);

    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }

    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}
