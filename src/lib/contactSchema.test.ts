import { describe, expect, it } from "vitest";
import { contactSchema } from "./contactSchema";

const valid = {
  name: "Praveen Kumar",
  company: "GreenFields Agro",
  phone: "+91 98765 43210",
  email: "praveen@greenfields.in",
  industry: "agriculture" as const,
  location: "Ludhiana, Punjab",
  service: "Drone Spraying",
  message: "We need spraying for 200 acres of wheat next month.",
};

describe("contactSchema", () => {
  it("accepts a valid submission", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an invalid email", () => {
    const result = contactSchema.safeParse({ ...valid, email: "not-an-email" });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid phone number", () => {
    const result = contactSchema.safeParse({ ...valid, phone: "abc" });
    expect(result.success).toBe(false);
  });

  it("rejects an unknown industry", () => {
    const result = contactSchema.safeParse({ ...valid, industry: "mining" });
    expect(result.success).toBe(false);
  });

  it("requires a minimum message length", () => {
    const result = contactSchema.safeParse({ ...valid, message: "hi" });
    expect(result.success).toBe(false);
  });
});
