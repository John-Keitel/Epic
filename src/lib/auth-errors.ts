import type { Dictionary } from "@/lib/i18n/dictionaries/en";

function isRateLimit(message: string) {
  return (
    message.includes("rate limit") ||
    message.includes("too many") ||
    message.includes("over_email_send_rate_limit")
  );
}

function isUnauthorizedAddress(message: string) {
  return (
    message.includes("email_address_not_authorized") ||
    message.includes("not authorized")
  );
}

export function signUpErrorMessage(
  message: string,
  errors: Dictionary["authErrors"],
) {
  const lower = message.toLowerCase();

  if (lower.includes("already registered") || lower.includes("user_already_exists")) {
    return errors.accountExists;
  }

  if (isRateLimit(lower)) {
    return errors.rateLimit;
  }

  if (isUnauthorizedAddress(lower)) {
    return errors.unauthorizedAddress;
  }

  if (lower.includes("signup_disabled")) {
    return errors.signupDisabled;
  }

  return message;
}

export function emailSendErrorMessage(
  message: string,
  errors: Dictionary["authErrors"],
) {
  const lower = message.toLowerCase();

  if (isRateLimit(lower)) {
    return errors.rateLimit;
  }

  if (isUnauthorizedAddress(lower)) {
    return errors.unauthorizedAddress;
  }

  return message;
}
