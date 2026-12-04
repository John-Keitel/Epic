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

export function signUpErrorMessage(message: string) {
  const lower = message.toLowerCase();

  if (lower.includes("already registered") || lower.includes("user_already_exists")) {
    return "That email already has an EPIC account. Try signing in instead.";
  }

  if (isRateLimit(lower)) {
    return "Too many emails sent recently. Wait a little while, then try again.";
  }

  if (isUnauthorizedAddress(lower)) {
    return "This address cannot receive EPIC mail yet. If you run this site, add the address to your Supabase organization or configure custom SMTP.";
  }

  if (lower.includes("signup_disabled")) {
    return "New signups are paused right now.";
  }

  return message;
}

export function emailSendErrorMessage(message: string) {
  const lower = message.toLowerCase();

  if (isRateLimit(lower)) {
    return "Too many emails sent recently. Wait a little while, then try again.";
  }

  if (isUnauthorizedAddress(lower)) {
    return "This address cannot receive EPIC mail yet. If you run this site, add the address to your Supabase organization or configure custom SMTP.";
  }

  return message;
}
