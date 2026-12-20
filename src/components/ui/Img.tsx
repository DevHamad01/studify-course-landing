"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = Omit<ImageProps, "alt"> & {
  src: string;
  alt?: string;
  /** "box" shows a striped placeholder with the filename; "hide" renders nothing (for backgrounds). */
  fallback?: "box" | "hide";
  /** extra classes only for the placeholder (e.g. hide the label on tiny avatars) */
  phClassName?: string;
};

/**
 * next/image with a visible placeholder until the image file exists in /public/images.
 */
export default function Img({ src, alt = "", fallback = "box", className = "", phClassName = "", ...rest }: Props) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  // the error can fire before React hydrates, so also check on mount
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) {
    if (fallback === "hide") return null;
    const pos = rest.fill ? "absolute inset-0 size-full" : "";
    return (
      <span className={`img-ph ${pos} ${className} ${phClassName}`} aria-hidden="true">
        {src.split("/").pop()}
      </span>
    );
  }

  return <Image ref={ref} src={src} alt={alt} className={className} onError={() => setFailed(true)} {...rest} />;
}
