import * as z from "zod";

export const signUpSchema = z
  .object({
    email: z
      .string()
      .email({ message: "Enter Valid Email" })
      .min(1, "Email required"),
    password: z
      .string()
      .min(1, "Please enter Password")
      .max(6, "Max 8 allowed!"),
    passwordConfirmation: z
      .string()
      .min(1, "Please enter Password!")
      .max(6, "Please Confirm your password!"),
  })
  .refine(
    (data) => {
      data.password === data.passwordConfirmation;
    },
    { message: "Password do no match", path: ["passwordConfirmation"] }
  );
