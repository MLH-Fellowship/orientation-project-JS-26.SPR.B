const PHONE_REGEX = /^\+[1-9]\d{1,14}$/;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export class User {
  constructor(data = {}) {
    this.name = data.name || "";
    this.phoneNumber = data.phoneNumber || "";
    this.email = data.email || "";
  }

  setName(name) {
    this.name = name;
    return this;
  }

  setPhoneNumber(phoneNumber) {
    this.phoneNumber = phoneNumber;
    return this;
  }

  setEmail(email) {
    this.email = email;
    return this;
  }

  getName() {
    return this.name;
  }

  getPhoneNumber() {
    return this.phoneNumber;
  }

  getEmail() {
    return this.email;
  }

  toJSON() {
    return {
      name: this.name,
      phoneNumber: this.phoneNumber,
      email: this.email,
    };
  }

  static fromJSON(json) {
    return new User(json);
  }
}

export function validatePhoneNumber(phoneNumber) {
  if (!phoneNumber) {
    return { valid: false, error: "Phone number is required" };
  }
  if (!PHONE_REGEX.test(phoneNumber)) {
    return {
      valid: false,
      error: "Phone number must be in international format (e.g., +1234567890)",
    };
  }
  return { valid: true, error: null };
}

export function validateEmail(email) {
  if (!email) {
    return { valid: false, error: "Email is required" };
  }
  if (!EMAIL_REGEX.test(email)) {
    return { valid: false, error: "Invalid email format" };
  }
  return { valid: true, error: null };
}

export function validateUser(user) {
  const errors = {};

  if (!user.name || user.name.trim() === "") {
    errors.name = "Name is required";
  }

  const phoneValidation = validatePhoneNumber(user.phoneNumber);
  if (!phoneValidation.valid) {
    errors.phoneNumber = phoneValidation.error;
  }

  const emailValidation = validateEmail(user.email);
  if (!emailValidation.valid) {
    errors.email = emailValidation.error;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatPhoneNumber(phoneNumber) {
  const cleaned = phoneNumber.replace(/[\s\-\(\)]/g, "");
  if (!cleaned.startsWith("+")) {
    return null;
  }
  return cleaned;
}
