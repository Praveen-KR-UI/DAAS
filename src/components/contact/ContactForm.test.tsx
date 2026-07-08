import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { ContactForm } from "./ContactForm";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(""),
}));

describe("ContactForm", () => {
  it("renders all required fields", () => {
    render(<ContactForm />);
    for (const label of [
      "Name",
      "Company",
      "Phone",
      "Email",
      "Industry",
      "Location",
      "Service",
      "Message",
    ]) {
      expect(screen.getByLabelText(label)).toBeInTheDocument();
    }
    expect(
      screen.getByRole("button", { name: /send message/i }),
    ).toBeInTheDocument();
  });

  it("shows validation errors on empty submit", async () => {
    render(<ContactForm />);
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
    await waitFor(() => {
      expect(screen.getAllByRole("alert").length).toBeGreaterThan(3);
    });
  });

  it("shows success state after a valid submission", async () => {
    render(<ContactForm />);
    fireEvent.change(screen.getByLabelText("Name"), {
      target: { value: "Praveen Kumar" },
    });
    fireEvent.change(screen.getByLabelText("Company"), {
      target: { value: "GreenFields Agro" },
    });
    fireEvent.change(screen.getByLabelText("Phone"), {
      target: { value: "+91 98765 43210" },
    });
    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "praveen@greenfields.in" },
    });
    fireEvent.change(screen.getByLabelText("Industry"), {
      target: { value: "agriculture" },
    });
    fireEvent.change(screen.getByLabelText("Location"), {
      target: { value: "Ludhiana, Punjab" },
    });
    fireEvent.change(screen.getByLabelText("Service"), {
      target: { value: "Drone Spraying" },
    });
    fireEvent.change(screen.getByLabelText("Message"), {
      target: { value: "We need spraying for 200 acres of wheat." },
    });
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
    await waitFor(
      () => {
        expect(screen.getByText(/message sent/i)).toBeInTheDocument();
      },
      { timeout: 3000 },
    );
  });
});
