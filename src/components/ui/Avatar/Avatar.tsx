"use client";
import Image from "next/image";
import { useState } from "react";
import { styles } from "./Avatar.styles";

export function Avatar({ name, src }: { name: string; src?: string | null }) {
  const [failedSource, setFailedSource] = useState<string>();
  return (
    <span className={styles.root} aria-hidden="true">
      {src && src !== failedSource ? (
        <Image
          src={src}
          alt=""
          width={32}
          height={32}
          unoptimized
          className={styles.image}
          onError={() => setFailedSource(src)}
        />
      ) : (
        Array.from(name.trim())[0] || "?"
      )}
    </span>
  );
}
