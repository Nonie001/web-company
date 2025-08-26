"use client";
import Image, { ImageProps } from "next/image";
import { useState } from "react";

type SafeImageProps = Omit<ImageProps, 'onError' | 'src'> & {
  src: string;
  fallbackSrc?: string | string[]; // one or multiple fallbacks
  fallbackClassName?: string;
  errorLabel?: string;
};

export default function SafeImage({
  fallbackClassName = '',
  fallbackSrc,
  errorLabel = 'ภาพไม่โหลด',
  alt,
  src,
  ...rest
}: SafeImageProps) {
  const fallbackQueue = Array.isArray(fallbackSrc) ? fallbackSrc : (fallbackSrc ? [fallbackSrc] : []);
  const [currentSrc, setCurrentSrc] = useState(src);
  const [queue, setQueue] = useState<string[]>(fallbackQueue);
  const [errored, setErrored] = useState(false);

  function handleError() {
    if (queue.length > 0) {
      const [next, ...remain] = queue;
      setQueue(remain);
      setCurrentSrc(next);
    } else {
      setErrored(true);
    }
  }

  if (errored) {
    return (
      <div className={`flex items-center justify-center text-xs text-gray-500 bg-gradient-to-br from-gray-100 to-gray-200 ${fallbackClassName}`}>{errorLabel}</div>
    );
  }

  return (
    <Image
      alt={alt}
      src={currentSrc}
      onError={handleError}
      {...rest}
    />
  );
}
