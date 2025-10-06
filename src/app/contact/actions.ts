"use server";

import { z } from "zod";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }),
});

export async function submitContactForm(values: z.infer<typeof formSchema>) {
  const validation = formSchema.safeParse(values);

  if (!validation.success) {
    return {
      success: false,
      message: "Invalid form data.",
    };
  }

  try {
    // Here you would typically send an email, save to a database, etc.
    // For this example, we'll just log it and simulate a network delay.
    console.log("New Contact Form Submission:", validation.data);
    await new Promise(resolve => setTimeout(resolve, 1000));

    return {
      success: true,
      message: "Form submitted successfully!",
    };
  } catch (error) {
    console.error("Error submitting contact form:", error);
    return {
      success: false,
      message: "An unexpected error occurred. Please try again later.",
    };
  }
}
