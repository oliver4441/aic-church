export type FormValue = string | number | boolean;

export function required(fieldName: string, value: FormValue): string | undefined {
  if (typeof value === "string" && value.trim() === "") {
    return `${fieldName} is required.`;
  }
  if (typeof value === "number" && Number.isNaN(value)) {
    return `${fieldName} is required.`;
  }
  return undefined;
}

export function email(value: string): string | undefined {
  if (!value.trim()) {
    return "Please enter a valid email.";
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(value)) {
    return "Please enter a valid email address.";
  }
  return undefined;
}

export function minLength(fieldName: string, min: number) {
  return (value: string): string | undefined => {
    if (value.length < min) {
      return `${fieldName} must be at least ${min} characters.`;
    }
    return undefined;
  };
}

export function maxLength(fieldName: string, max: number) {
  return (value: string): string | undefined => {
    if (value.length > max) {
      return `${fieldName} must be at most ${max} characters.`;
    }
    return undefined;
  };
}

export function pattern(fieldName: string, regex: RegExp, message: string) {
  return (value: string): string | undefined => {
    if (!regex.test(value)) {
      return message;
    }
    return undefined;
  };
}

export function phone(value: string): string | undefined {
  if (!value.trim()) {
    return "Please enter a phone number.";
  }
  const phoneRegex = /^\+?[\d\s\-()]{7,20}$/;
  if (!phoneRegex.test(value)) {
    return "Please enter a valid phone number.";
  }
  return undefined;
}
