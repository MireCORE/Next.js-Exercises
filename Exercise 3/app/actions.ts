"use server";

export type FormState = {
  message: string;
  error: string;
};

/** Exercise 1: hel email-ka, ku qor server log, kadibna soo celi success message. */
export async function submitEmail(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  // TODO 1: Ka soo qaad email-ka FormData adigoo adeegsanaya field name-kiisa.
  // TODO 2: Hubi in qiimaha la helay uu yahay string aan madhnayn.
  // TODO 3: Email-ka ku qor console-ka SERVER-ka (ha ku qorin browser console).
  // TODO 4: Soo celi message-ka: "Thanks for submitting!"

  return { message: "", error: "" };
}

/** Exercise 2: password-ka ka akhri server-ka, kadibna hubi dhererkiisa. */
export async function submitPassword(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  // TODO 1: Ka soo qaad password-ka FormData.
  // TODO 2: Hubi in password-ku yahay string.
  // TODO 3: Haddii dhererku ka yar yahay 6, soo celi error message cad.
  // TODO 4: Haddii uu sax yahay, soo celi success message.
  // MUHIIM: Ha ku qorin password-ka console-ka, hana ku kaydin meelna.

  return { message: "", error: "" };
}

/** Exercise 3: labada magac ka akhri form-ka oo samee greeting. */
export async function submitFullName(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  // TODO 1: Ka soo qaad firstName iyo lastName FormData.
  // TODO 2: Hubi in labada qiime ay yihiin strings.
  // TODO 3: Samee fariinta: `Hello ${firstName} ${lastName}!`
  // TODO 4: Ku soo celi fariinta si ay uga muuqato bogga.

  return { message: "", error: "" };
}
