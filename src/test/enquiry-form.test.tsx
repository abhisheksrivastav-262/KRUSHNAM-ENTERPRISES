import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { EnquiryForm } from "@/components/enquiry-form";

afterEach(() => { vi.restoreAllMocks(); });

describe("Enquiry form", () => {
  it("validates required fields and phone", () => {
    render(<EnquiryForm />);
    const phone = screen.getByLabelText("Phone number");
    expect(phone).toBeInvalid();
    fireEvent.change(phone, { target: { value: "123" } });
    expect(phone).toBeInvalid();
    fireEvent.change(phone, { target: { value: "9876543210" } });
    expect(phone).toBeValid();
  });
  it("opens WhatsApp with all enquiry details", () => {
    const open = vi.spyOn(window, "open").mockReturnValue(null);
    render(<EnquiryForm />);
    fireEvent.change(screen.getByLabelText("Full name"), { target: { value: "Sample Customer" } });
    fireEvent.change(screen.getByLabelText("Phone number"), { target: { value: "9876543210" } });
    fireEvent.change(screen.getByLabelText("Email (optional)"), { target: { value: "customer@example.com" } });
    fireEvent.change(screen.getByLabelText("Service required"), { target: { value: "AMC" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Please share AMC details." } });
    fireEvent.click(screen.getByRole("button", { name: "Enquire on WhatsApp" }));
    const url = new URL(String(open.mock.calls[0]?.[0]));
    expect(url.pathname).toBe("/917984309472");
    const message = url.searchParams.get("text");
    for (const value of ["Sample Customer", "9876543210", "customer@example.com", "AMC", "Please share AMC details."]) {
      expect(message).toContain(value);
    }
    expect(screen.getByRole("status")).toHaveTextContent("ready");
  });
});
