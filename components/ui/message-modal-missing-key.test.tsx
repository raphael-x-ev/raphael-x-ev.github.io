import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

let MessageButton: typeof import("./message-modal").MessageButton;
const originalAccessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

beforeAll(async () => {
  delete process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  ({ MessageButton } = await import("./message-modal"));
});

afterAll(() => {
  if (originalAccessKey !== undefined) {
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY = originalAccessKey;
  }
});

describe("MessageButton without access key", () => {
  it("shows a configuration error instead of submitting", async () => {
    const originalFetch = globalThis.fetch;
    const fetchSpy = jest.fn();
    globalThis.fetch = fetchSpy as unknown as typeof fetch;
    const user = userEvent.setup();

    render(<MessageButton />);
    await user.click(screen.getByRole("button", { name: /message me/i }));
    await user.type(screen.getByLabelText("Name"), "Jane Doe");
    await user.type(screen.getByLabelText("Email"), "jane@example.com");
    await user.type(screen.getByLabelText("Message"), "Hello there");
    await user.click(screen.getByRole("button", { name: "Send Message" }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(
        /message service isn't configured/i
      );
    });
    expect(fetchSpy).not.toHaveBeenCalled();
    globalThis.fetch = originalFetch;
  });
});
