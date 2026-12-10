export type CallField = "name" | "email" | "phone";
export type FieldMode = "required" | "optional" | "off";
export type FieldModes = Record<CallField, FieldMode>;

export const CALL_FIELDS: CallField[] = ["name", "email", "phone"];
/** Used until the call service tells us its own settings. */
export const DEFAULT_MODES: FieldModes = { name: "required", email: "required", phone: "required" };

const EMAIL = /^[^\s@<>"'{}]+@[^\s@<>"'{}]+\.[^\s@<>"'{}]+$/;

/** Mirrors the call service's own checks, with friendlier wording. Returns an error message or null. */
export function validateField(field: CallField, raw: string, mode: FieldMode): string | null {
  if (mode === "off") return null;
  const value = raw.trim();
  if (!value) {
    if (mode !== "required") return null;
    return field === "name" ? "Please enter your name" : field === "email" ? "Please enter your email address" : "Please enter your phone number";
  }
  if (field === "name") return value.length > 80 ? "Please keep your name under 80 characters" : null;
  if (field === "email") return value.length > 200 || !EMAIL.test(value) ? "That email doesn't look right — try name@example.com" : null;
  const phone = value.replace(/^00/, "+");
  const digits = phone.replace(/\D/g, "");
  if (!phone.startsWith("+")) return "Please start with your country code, like +971 50 123 4567";
  if (!/^\+[\d\s().-]+$/.test(phone)) return "Please use only numbers, spaces and dashes";
  if (digits.length < 7) return "That number seems too short";
  if (digits.length > 15) return "That number seems too long";
  return null;
}

export function parseModes(config: unknown): FieldModes | null {
  const form = (config as { available?: boolean; button?: { form?: Partial<Record<CallField, string>> } } | null);
  if (!form?.available || !form.button) return null;
  const modes = { name: "off", email: "off", phone: "off" } as FieldModes;
  for (const f of CALL_FIELDS) {
    const m = form.button.form?.[f];
    if (m === "required" || m === "optional") modes[f] = m;
  }
  return modes;
}

export const CALL_CONFIG_URL = "https://app.ringoai.se/api/v1/public/web-call/config?key=wb_kpbp5nyZCmGboxNdGneUMv1VgFB5MURQ";
