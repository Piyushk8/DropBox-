import * as z from "zod";

export const signInSchema = z.object({
  Identifier: z
    .string()
    .min(1, "Email required")
    .email({ message: "Enter Valid Email" }),
  password: z.string().min(1, "Please enter Password").max(6, "Max 8 allowed!"),
});
