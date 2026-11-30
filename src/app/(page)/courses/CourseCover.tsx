"use client";
import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { useState } from "react";
import { styles } from "./styles";

export function CourseCover({ src, title }: { src?: string; title: string }) {
  const [failed, setFailed] = useState<string>();
  return (
    <div className={styles.cover}>
      {src && failed !== src ? (
        <Image
          src={src}
          alt={title}
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, 33vw"
          className={styles.coverImage}
          onError={() => setFailed(src)}
        />
      ) : (
        <div className={styles.coverFallback}>
          <ImageIcon size={32} />
          <span>좋은 곳을 잇는 발걸음</span>
        </div>
      )}
    </div>
  );
}
