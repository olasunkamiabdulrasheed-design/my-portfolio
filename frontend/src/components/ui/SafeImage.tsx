"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

interface SafeImageProps extends ImageProps {
  fallbackSrc: string;
}

export function SafeImage({
  fallbackSrc,
  alt,
  onError,
  src,
  ...props
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <Image
      {...props}
      src={hasError ? fallbackSrc : src}
      alt={alt}
      onError={(event) => {
        onError?.(event);
        setHasError(true);
      }}
    />
  );
}
