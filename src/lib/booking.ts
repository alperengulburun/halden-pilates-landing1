export const CLASS_TYPES = ["reformer", "mat", "prenatal", "private"] as const;
export type ClassType = (typeof CLASS_TYPES)[number];

export const TIME_SLOTS = ["morning", "midday", "evening"] as const;
export type TimeSlot = (typeof TIME_SLOTS)[number];

export type BookingInput = {
  name: string;
  email: string;
  classType: ClassType;
  timeSlot: TimeSlot;
  note: string;
};

export type FieldErrors = Partial<Record<keyof BookingInput, string>>;

export type BookingState =
  | { status: "idle" }
  | { status: "error"; errors: FieldErrors; values: Partial<BookingInput> }
  | { status: "success"; firstName: string; classType: ClassType };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function str(value: FormDataEntryValue | null): string {
  return typeof value === "string" ? value.trim() : "";
}

export function validateBooking(
  formData: FormData,
): { ok: true; data: BookingInput } | { ok: false; errors: FieldErrors; values: Partial<BookingInput> } {
  const values = {
    name: str(formData.get("name")),
    email: str(formData.get("email")),
    classType: str(formData.get("classType")),
    timeSlot: str(formData.get("timeSlot")),
    note: str(formData.get("note")),
  };

  const errors: FieldErrors = {};

  if (values.name.length < 2) errors.name = "Please enter your name.";
  else if (values.name.length > 80) errors.name = "Name is too long.";

  if (!EMAIL_RE.test(values.email)) errors.email = "Please enter a valid email address.";

  if (!CLASS_TYPES.includes(values.classType as ClassType))
    errors.classType = "Choose a class type.";

  if (!TIME_SLOTS.includes(values.timeSlot as TimeSlot))
    errors.timeSlot = "Choose a preferred time.";

  if (values.note.length > 500) errors.note = "Keep the note under 500 characters.";

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors, values: values as Partial<BookingInput> };
  }

  return { ok: true, data: values as BookingInput };
}
