import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Counter } from "./Counter";

describe("Counter", () => {
  it("renders the initial value with suffix", () => {
    render(<Counter to={1000} suffix="+" />);
    expect(screen.getByText(/0\+/)).toBeInTheDocument();
  });

  it("respects decimals formatting", () => {
    render(<Counter to={99.9} suffix="%" decimals={1} />);
    expect(screen.getByText(/0\.0%/)).toBeInTheDocument();
  });
});
