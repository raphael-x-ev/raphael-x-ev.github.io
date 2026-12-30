import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactModal, ContactValueRow } from "./contact-modal";

function renderModal(isOpen: boolean, onClose = jest.fn()) {
  render(
    <ContactModal
      isOpen={isOpen}
      onClose={onClose}
      labelledBy="test-modal-title"
      title="Test Contact"
      icon={<span />}
    >
      <p>Modal content</p>
    </ContactModal>
  );
  return { onClose };
}

describe("ContactModal", () => {
  it("renders nothing when closed", () => {
    renderModal(false);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.queryByText("Modal content")).not.toBeInTheDocument();
  });

  it("renders the dialog with its title and content when open", () => {
    renderModal(true);

    expect(
      screen.getByRole("dialog", { name: "Test Contact" })
    ).toBeInTheDocument();
    expect(screen.getByText("Modal content")).toBeInTheDocument();
  });

  it("calls onClose when the close button is clicked", async () => {
    const user = userEvent.setup();
    const { onClose } = renderModal(true);

    await user.click(screen.getByRole("button", { name: /close modal/i }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe("ContactValueRow", () => {
  it("shows the value and calls onCopy when Copy is clicked", async () => {
    const user = userEvent.setup();
    const onCopy = jest.fn();

    render(
      <ContactValueRow
        value="raphael@example.com"
        copied={false}
        onCopy={onCopy}
      />
    );

    expect(screen.getByText("raphael@example.com")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Copy" }));

    expect(onCopy).toHaveBeenCalledTimes(1);
  });

  it("shows Copied after copying", () => {
    render(
      <ContactValueRow value="raphael@example.com" copied onCopy={() => {}} />
    );

    expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument();
  });
});
