import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm } from "@/components/ContactForm";
import { tours } from "@/data/tours";

const SUCCESS = /This is a portfolio demo, so nothing was sent/;

describe("ContactForm (E5-F1-S1 / E5-F1-S2)", () => {
  function getFields() {
    return {
      name: screen.getByLabelText("Name"),
      email: screen.getByLabelText("Email"),
      message: screen.getByLabelText("Tell us about the trip"),
      submit: screen.getByRole("button", { name: "Send my enquiry" }),
    };
  }

  it("renders name, email, and message fields, all properly labeled for screen readers", () => {
    render(<ContactForm />);
    const { name, email, message } = getFields();
    expect(name).toBeInTheDocument();
    expect(email).toBeInTheDocument();
    expect(message).toBeInTheDocument();
  });

  it("prevents submission of empty required fields, surfacing field-level errors instead of confirming the enquiry", async () => {
    render(<ContactForm />);
    const { submit } = getFields();
    await userEvent.click(submit);

    expect(await screen.findByText("Please enter your name.")).toBeInTheDocument();
    expect(screen.getByText("Please enter your email.")).toBeInTheDocument();
    expect(screen.getByText("Tell us a little about the trip you have in mind.")).toBeInTheDocument();
    expect(screen.queryByText(SUCCESS)).not.toBeInTheDocument();
  });

  it("rejects a malformed email address", async () => {
    render(<ContactForm />);
    const { name, email, message, submit } = getFields();
    await userEvent.type(name, "Jane Founder");
    await userEvent.type(email, "not-an-email");
    await userEvent.type(message, "Two of us, Palawan in March.");
    await userEvent.click(submit);

    expect(await screen.findByText("Please enter a valid email address.")).toBeInTheDocument();
    expect(screen.queryByText(SUCCESS)).not.toBeInTheDocument();
  });

  it("rejects a name at/beyond the 100-character boundary", async () => {
    render(<ContactForm />);
    const { name, email, message, submit } = getFields();
    await userEvent.type(name, "a".repeat(101));
    await userEvent.type(email, "jane@startup.com");
    await userEvent.type(message, "Hello there.");
    await userEvent.click(submit);

    expect(await screen.findByText("Name is too long.")).toBeInTheDocument();
    expect(screen.queryByText(SUCCESS)).not.toBeInTheDocument();
  });

  it("rejects a message at/beyond the 3000-character boundary", async () => {
    render(<ContactForm />);
    const { name, email, message, submit } = getFields();
    await userEvent.type(name, "Jane");
    await userEvent.type(email, "jane@startup.com");
    // fireEvent-level paste avoids slow per-keystroke typing for a large string.
    await userEvent.click(message);
    await userEvent.paste("a".repeat(3001));
    await userEvent.click(submit);

    expect(await screen.findByText(/Message is too long/)).toBeInTheDocument();
    expect(screen.queryByText(SUCCESS)).not.toBeInTheDocument();
  }, 15000);

  it("confirms a valid enquiry as a demo, without sending it, and resets the form", async () => {
    render(<ContactForm />);
    const { name, email, message, submit } = getFields();
    await userEvent.type(name, "Jane Founder");
    await userEvent.type(email, "jane@startup.com");
    await userEvent.type(message, "Family of four, Bohol over Christmas.");
    await userEvent.click(submit);

    expect(await screen.findByText(SUCCESS)).toBeInTheDocument();
    expect(name).toHaveValue("");
    expect(message).toHaveValue("");
  });

  it("announces status changes via a polite live region", () => {
    render(<ContactForm />);
    const status = document.querySelector('[role="status"]');
    expect(status).toHaveAttribute("aria-live", "polite");
  });

  it("rejects an over-long travel window instead of accepting it", async () => {
    render(<ContactForm />);
    const { name, email, message, submit } = getFields();
    await userEvent.type(name, "Jane");
    await userEvent.type(email, "jane@example.com");
    await userEvent.type(message, "Two of us, Palawan in March.");
    const when = screen.getByLabelText(/When\?/);
    // Bypass maxLength the way a scripted paste or autofill could.
    when.removeAttribute("maxlength");
    await userEvent.type(when, "x".repeat(101));
    await userEvent.click(submit);

    expect(await screen.findByText(/Keep this short/)).toBeInTheDocument();
    expect(when).toHaveAttribute("aria-invalid", "true");
    expect(screen.queryByText(SUCCESS)).not.toBeInTheDocument();
  });

  it("preselects the trip passed in from a tour page", () => {
    render(<ContactForm initialTrip={tours[0].title} />);
    expect(screen.getByLabelText(/Which trip interests you/)).toHaveValue(tours[0].title);
  });
});
