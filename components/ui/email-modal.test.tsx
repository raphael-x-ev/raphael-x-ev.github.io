import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EmailButton } from "./email-modal";

describe("EmailButton", () => {
  beforeEach(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: jest.fn().mockResolvedValue(undefined) },
      configurable: true,
    });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("opens the email modal with the contact link", async () => {
    const user = userEvent.setup();
    render(<EmailButton />);

    await user.click(screen.getByRole("button", { name: /email/i }));

    expect(
      screen.getByRole("dialog", { name: "Email Contact" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /send email/i })
    ).toHaveAttribute("href", "mailto:raphael.valdez.e@gmail.com");
    expect(screen.getByText("raphael.valdez.e@gmail.com")).toBeInTheDocument();
  });

  it("copies the email address and resets the label", async () => {
    jest.useFakeTimers();
    const writeText = jest
      .spyOn(navigator.clipboard, "writeText")
      .mockResolvedValue(undefined);
    render(<EmailButton />);

    fireEvent.click(screen.getByRole("button", { name: /email/i }));
    fireEvent.click(screen.getByRole("button", { name: "Copy" }));
    await act(async () => {
      await Promise.resolve();
    });

    expect(writeText).toHaveBeenCalledWith("raphael.valdez.e@gmail.com");
    expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument();

    act(() => {
      jest.advanceTimersByTime(2000);
    });

    expect(screen.getByRole("button", { name: "Copy" })).toBeInTheDocument();
  });

  it("closes the modal with Escape", async () => {
    const user = userEvent.setup();
    render(<EmailButton />);

    await user.click(screen.getByRole("button", { name: /email/i }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await user.keyboard("{Escape}");

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
