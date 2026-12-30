import { act, fireEvent, renderHook } from "@testing-library/react";
import { useCopyToClipboard, useEscapeToClose } from "./use-contact-dialog";

function mockClipboard(writeText: jest.Mock) {
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  });
}

describe("useCopyToClipboard", () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  it("copies the value and resets the copied state after two seconds", async () => {
    jest.useFakeTimers();
    const writeText = jest.fn().mockResolvedValue(undefined);
    mockClipboard(writeText);

    const { result } = renderHook(() => useCopyToClipboard("hello"));

    expect(result.current.copied).toBe(false);

    await act(async () => {
      await result.current.copy();
    });

    expect(writeText).toHaveBeenCalledWith("hello");
    expect(result.current.copied).toBe(true);

    act(() => {
      jest.advanceTimersByTime(2000);
    });

    expect(result.current.copied).toBe(false);
  });

  it("keeps copied false when clipboard access fails", async () => {
    const writeText = jest.fn().mockRejectedValue(new Error("denied"));
    mockClipboard(writeText);

    const { result } = renderHook(() => useCopyToClipboard("hello"));

    await act(async () => {
      await result.current.copy();
    });

    expect(writeText).toHaveBeenCalledWith("hello");
    expect(result.current.copied).toBe(false);
  });
});

describe("useEscapeToClose", () => {
  it("calls onClose when Escape is pressed while open", () => {
    const onClose = jest.fn();
    renderHook(() => useEscapeToClose(true, onClose));

    fireEvent.keyDown(window, { key: "Escape" });

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("ignores other keys", () => {
    const onClose = jest.fn();
    renderHook(() => useEscapeToClose(true, onClose));

    fireEvent.keyDown(window, { key: "Enter" });

    expect(onClose).not.toHaveBeenCalled();
  });

  it("does nothing when closed", () => {
    const onClose = jest.fn();
    renderHook(() => useEscapeToClose(false, onClose));

    fireEvent.keyDown(window, { key: "Escape" });

    expect(onClose).not.toHaveBeenCalled();
  });

  it("removes the keydown listener on unmount", () => {
    const onClose = jest.fn();
    const { unmount } = renderHook(() => useEscapeToClose(true, onClose));

    unmount();
    fireEvent.keyDown(window, { key: "Escape" });

    expect(onClose).not.toHaveBeenCalled();
  });
});
