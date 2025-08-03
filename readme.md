# 💳 Credit Card Validator - JavaScript

A simple JavaScript utility to **validate credit card numbers** and **detect card flags** like Visa, Mastercard, Amex, Hipercard, Aura, and more.

---

## ✨ Features

- Detects and validates the following credit card flags:
  - Visa
  - Mastercard
  - American Express (Amex)
  - Diners Club
  - Discover
  - Enroute
  - JCB
  - Voyage
  - Hipercard
  - Aura
- Uses the [Luhn algorithm](https://en.wikipedia.org/wiki/Luhn_algorithm) for checksum validation
- Sanitizes input (removes spaces and non-numeric characters)

---

## 🧠 How It Works

The function `validateCreditCard(cardNumber)`:
1. Removes all non-digit characters from the input.
2. Matches the number against regular expressions to identify the card flag.
3. Validates the number using the Luhn algorithm.
4. Returns an object with the validation result and card flag.

---

## 🚀 Usage

```javascript
import { validateCreditCard } from './validateCreditCard.js';

console.log(validateCreditCard("4111 1111 1111 1111")); // Visa
console.log(validateCreditCard("5500 0000 0000 0004")); // Mastercard
console.log(validateCreditCard("201400000000009"));     // Enroute
