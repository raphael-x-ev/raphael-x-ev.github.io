import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { WhatsappButton } from "./whatsapp-modal";

describe("WhatsappButton", () => {
  beforeEach(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: jest.fn().mockResolvedValue(undefined) },
      configurable: true,
    });
  });

  it("opens the contact modal with WhatsApp and Viber links", async () => {
    const user = userEvent.setup();
    render(<WhatsappButton />);

    await user.click(
      screen.getByRole("button", { name: /whatsapp \/ viber/i })
    );

    expect(
      screen.getByRole("dialog", { name: "WhatsApp / Viber" })
    ).toBeInTheDocument();
    expect(screen.getByText("+63 960 580 5215")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "WhatsApp" })
    ).toHaveAttribute("href", "https://wa.me/639605805215");
    expect(screen.getByRole("link", { name: "Viber" })).toHaveAttribute(
      "href",
      "viber://chat?number=%2B639605805215"
    );
  });

  it("copies the phone number and closes the modal", async () => {
    const user = userEvent.setup();
    const writeText = jest
      .spyOn(navigator.clipboard, "writeText")
      .mockResolvedValue(undefined);
    render(<WhatsappButton />);

    await user.click(
      screen.getByRole("button", { name: /whatsapp \/ viber/i })
    );
    await user.click(screen.getByRole("button", { name: "Copy" }));

    expect(writeText).toHaveBeenCalledWith("+63 960 580 5215");

    await user.click(screen.getByRole("button", { name: "Close" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
