import { z } from "zod";

const baseContactSchema = z.object({
  name: z
    .string({ required_error: "Please enter your name." })
    .trim()
    .min(2, "Please enter your full name."),
  email: z
    .string({ required_error: "Please enter your email." })
    .trim()
    .email("Please provide a valid email address."),
  phone: z
    .string({ required_error: "Please enter your phone number." })
    .trim()
    .min(10, "Please enter a valid phone number.")
    .refine((value) => value.replace(/\D/g, "").length >= 10, "Please enter a valid phone number."),
  message: z
    .string({ required_error: "Please share a brief message." })
    .trim()
    .min(10, "Please provide at least 10 characters."),
  vehicleInterest: z
    .string()
    .trim()
    .max(120, "Vehicle interest must be 120 characters or fewer.")
    .optional()
});

export const contactFormSchema = baseContactSchema.transform((data) => ({
  ...data,
  phone: data.phone.replace(/\D/g, ""),
  vehicleInterest: data.vehicleInterest ?? ""
}));

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const initialContactFormValues: ContactFormValues = {
  name: "",
  email: "",
  phone: "",
  message: "",
  vehicleInterest: ""
};
