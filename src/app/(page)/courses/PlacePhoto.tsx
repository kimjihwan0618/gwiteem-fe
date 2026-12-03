"use client";

import Image from "next/image";
import { ImageIcon, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { styles } from "./PlacePhoto.styles";
import { placeActionStyles } from "./PlaceAction.styles";

export function PlacePhoto({ src, title }: { src: string; title: string }) {
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    if (!open) return;
    const modal = dialog.current;
    modal?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      modal?.close();
      document.body.style.overflow = previous;
    };
  }, [open]);
  return (
    <>
      <span className={placeActionStyles.wrapper}>
        <button
          type="button"
          className={placeActionStyles.control}
          onClick={() => setOpen(true)}
          aria-label={`${title} 사진 보기`}
        >
          <ImageIcon size={20} aria-hidden="true" />
        </button>
        <span className={placeActionStyles.tooltip} aria-hidden="true">
          사진 보기
        </span>
      </span>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
          )
            setOpen(false);
        }}
      >
        <div className={styles.header}>
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          <Button
            variant="ghost"
            aria-label="사진 닫기"
            onClick={() => setOpen(false)}
          >
            <X size={20} />
          </Button>
        </div>
        {open && (
          <div className={styles.image}>
            {failed ? (
              <p className={styles.error}>사진을 불러오지 못했어요.</p>
            ) : (
              <Image
                src={src}
                alt={`${title} 사진`}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 896px"
                className={styles.fit}
                onError={() => setFailed(true)}
              />
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
