import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

let MessageButton: typeof import("./message-modal").MessageButton;
const originalAccessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

beforeAll(async () => {
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY = "test-access-key";
  ({ MessageButton } = await import("./message-modal"));
});

afterAll(() => {
  if (originalAccessKey === undefined) {
    delete process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  } else {
    process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY = originalAccessKey;
  }
});

async function openAndFillForm(user: ReturnType<typeof userEvent.setup>) {
  render(<MessageButton />);
  await user.click(screen.getByRole("button", { name: /message me/i }));
  await user.type(screen.getByLabelText("Name"), "Jane Doe");
  await user.type(screen.getByLabelText("Email"), "jane@example.com");
  await user.type(screen.getByLabelText("Message"), "Hello there");
}

describe("MessageButton", () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    globalThis.fetch = jest.fn() as unknown as typeof fetch;
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    jest.restoreAllMocks();
  });

  it("opens the message dialog and closes with Escape", async () => {
    const user = userEvent.setup();
    render(<MessageButton />);

    await user.click(screen.getByRole("button", { name: /message me/i }));
    expect(
      screen.getByRole("dialog", { name: "Message Me" })
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("submits the form and shows the success message", async () => {
    (globalThis.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({ success: true }),
    });
    const user = userEvent.setup();
    await openAndFillForm(user);

    await user.click(screen.getByRole("button", { name: "Send Message" }));

    await waitFor(() => {
      expect(screen.getByText(/thanks for reaching out/i)).toBeInTheDocument();
    });

    expect(globalThis.fetch).toHaveBeenCalledWith(
      "https://api.web3forms.com/submit",
      expect.objectContaining({
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      })
    );
    const [, init] = (globalThis.fetch as jest.Mock).mock.calls[0];
    expect(JSON.parse(init.body)).toMatchObject({
      access_key: "test-access-key",
      subject: "Portfolio message from Jane Doe",
      from_name: "Jane Doe",
      replyto: "jane@example.com",
      name: "Jane Doe",
      email: "jane@example.com",
      message: "Hello there",
    });
  });

  it("shows the API error message when submission fails", async () => {
    (globalThis.fetch as jest.Mock).mockResolvedValue({
      ok: false,
      json: async () => ({ success: false, message: "Invalid access key" }),
    });
    const user = userEvent.setup();
    await openAndFillForm(user);

    await user.click(screen.getByRole("button", { name: "Send Message" }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(
        /invalid access key/i
      );
    });
  });

  it("shows a fallback error when the request rejects", async () => {
    (globalThis.fetch as jest.Mock).mockRejectedValue(new Error("offline"));
    const user = userEvent.setup();
    await openAndFillForm(user);

    await user.click(screen.getByRole("button", { name: "Send Message" }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(/offline/i);
    });
  });
});
