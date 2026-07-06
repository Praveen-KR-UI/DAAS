import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  company: z.string().min(1, "Please enter your company or farm name"),
  phone: z
    .string()
    .regex(/^[+\d][\d\s-]{7,14}$/, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  industry: z.enum(["agriculture", "photography", "surveillance", "other"], {
    message: "Please select an industry",
  }),
  location: z.string().min(2, "Please enter your city or district"),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Tell us a bit more (at least 10 characters)"),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
