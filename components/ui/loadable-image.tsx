"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

type LoadState = "loading" | "loaded" | "error";

type LoadableImageProps = ImageProps & {
  /** Classes for the positioned frame that holds the image and skeleton. */
  frameClassName?: string;
};

export function LoadableImage({
  frameClassName = "relative overflow-hidden",
  className = "",
  onLoad,
  onError,
  alt,
  ...imageProps
}: LoadableImageProps) {
  const [state, setState] = useState<LoadState>("loading");
  const imageRef = useRef<HTMLImageElement>(null);

  // Catch images already in the browser cache before hydration so they
  // aren't stuck invisible waiting for a load event that already fired.
  useEffect(() => {
    const img = imageRef.current;
    if (img?.complete) {
      setState(img.naturalWidth > 0 ? "loaded" : "error");
    }
  }, []);

  return (
    <span className={`block ${frameClassName}`}>
      {state !== "error" && (
        <Image
          ref={imageRef}
          {...imageProps}
          alt={alt}
          className={`${className} transition-[opacity,filter,transform] duration-500 ease-out ${
            state === "loaded" ? "opacity-100 blur-0" : "opacity-0 blur-sm"
          }`}
          onLoad={(event) => {
            setState("loaded");
            onLoad?.(event);
          }}
          onError={(event) => {
            setState("error");
            onError?.(event);
          }}
        />
      )}

      {state === "loading" && (
        <span
          aria-hidden="true"
          className="img-shimmer pointer-events-none absolute inset-0"
        />
      )}

      {state === "error" && (
        <span className="absolute inset-0 flex items-center justify-center bg-noctilucent-850 px-4 text-center font-mono text-[9px] uppercase tracking-[0.2em] text-mist/60">
          Image unavailable
        </span>
      )}
    </span>
  );
}
