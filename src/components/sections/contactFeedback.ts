export function secondsLeft(deadline: number, now: number) {
  return Math.max(0, Math.ceil((deadline - now) / 1000));
}

export function feedback(status: number, retry: string | null = null) {
  const seconds = Number(retry);
  if (status === 429) return {
    title: "Please wait before retrying",
    detail: "Your message is still here. Try again once the countdown ends.",
    delay: Number.isSafeInteger(seconds) && seconds > 0 && seconds <= 3600 ? seconds : 60,
  };
  if (status === 403) return { title: "Verification failed", detail: "Complete the new verification check and try again.", delay: 0 };
  if (status === 503) return { title: "Form temporarily unavailable", detail: "Your text is still here. Try later or use the contact links.", delay: 0 };
  if ([400,413,422].includes(status)) return { title: "Check your details", detail: "Review your email address and message length before retrying.", delay: 0 };
  return { title: "Sending couldn’t be confirmed", detail: "Your message is still here. Retry without editing to reduce the chance of a duplicate.", delay: 0 };
}
