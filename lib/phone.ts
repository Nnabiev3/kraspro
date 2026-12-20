/** Separate the public North American display label from the dialable URI. */
function northAmericanNumber(phone: string) {
  const match = /^(?:\+?1[\s.-]*)?\(?([2-9]\d{2})\)?[\s.-]*([2-9]\d{2})[\s.-]*(\d{4})$/.exec(phone.trim());
  return match && [match[1], match[2], match[3]];
}

export function formatPhoneDisplay(phone: string): string {
  const number = northAmericanNumber(phone);
  return number ? "(" + number[0] + ") " + number[1] + "-" + number[2] : phone.trim();
}

export function phoneDialNumber(phone: string): string {
  const number = northAmericanNumber(phone);
  return number ? "+1" + number.join("") : phone.trim().replace(/[\s().-]/g, "");
}

export function phoneHref(phone: string): string {
  return "tel:" + phoneDialNumber(phone);
}
