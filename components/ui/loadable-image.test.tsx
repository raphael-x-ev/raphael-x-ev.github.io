import { fireEvent, render, screen } from "@testing-library/react";
import { LoadableImage } from "./loadable-image";

jest.mock("next/image", () => {
  const React = jest.requireActual<typeof import("react")>("react");
  return {
    __esModule: true,
    default: React.forwardRef<
      HTMLImageElement,
      React.ImgHTMLAttributes<HTMLImageElement>
    >(function MockImage(props, ref) {
      return React.createElement("img", { ...props, ref });
    }),
  };
});

describe("LoadableImage", () => {
  it("starts in the loading state with the shimmer visible", () => {
    const { container } = render(
      <LoadableImage src="/preview.png" alt="Preview" width={640} height={360} />
    );

    const image = screen.getByAltText("Preview");
    expect(image).toHaveClass("opacity-0");
    expect(container.querySelector(".img-shimmer")).toBeInTheDocument();
  });

  it("shows the image and hides the shimmer after loading", () => {
    const onLoad = jest.fn();
    const { container } = render(
      <LoadableImage
        src="/preview.png"
        alt="Preview"
        width={640}
        height={360}
        onLoad={onLoad}
      />
    );

    fireEvent.load(screen.getByAltText("Preview"));

    expect(screen.getByAltText("Preview")).toHaveClass("opacity-100");
    expect(container.querySelector(".img-shimmer")).not.toBeInTheDocument();
    expect(onLoad).toHaveBeenCalledTimes(1);
  });

  it("shows the unavailable state when the image errors", () => {
    const onError = jest.fn();
    render(
      <LoadableImage
        src="/missing.png"
        alt="Missing preview"
        width={640}
        height={360}
        onError={onError}
      />
    );

    fireEvent.error(screen.getByAltText("Missing preview"));

    expect(screen.queryByAltText("Missing preview")).not.toBeInTheDocument();
    expect(screen.getByText("Image unavailable")).toBeInTheDocument();
    expect(onError).toHaveBeenCalledTimes(1);
  });
});
