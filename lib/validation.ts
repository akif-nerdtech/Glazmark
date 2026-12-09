export function validateEnquiry(name: string, phone: string): string | null {
  if (name.trim().length < 2) {
    return "Please enter your full name (at least 2 characters).";
  }

  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) {
    return "Please enter a valid 10-digit mobile or phone number.";
  }

  return null;
}
