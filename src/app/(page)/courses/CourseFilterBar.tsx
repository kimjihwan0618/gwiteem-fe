"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Search, SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/cn";
import {
  choiceHubStyles as styles,
  filterCategoryVariants,
} from "@/components/domain/choices/ChoiceHub/styles";
import { purposes } from "./type";

export function CourseFilterBar({
  query,
  purpose,
  onSearch,
  onPurposeChange,
}: {
  query: string;
  purpose: string;
  onSearch: (query: string) => void;
  onPurposeChange: (purpose: string) => void;
}) {
  const [search, setSearch] = useState(query);
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState(purpose);
  const menu = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!isOpen) return;
    const outside = (event: MouseEvent) => {
      if (event.target instanceof Node && !menu.current?.contains(event.target))
        setIsOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("mousedown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("mousedown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [isOpen]);
  return (
    <section className={styles.filterBar} aria-label="코스 탐색">
      <div className={styles.searchField}>
        <form
          role="search"
          className={styles.searchForm}
          onSubmit={(event) => {
            event.preventDefault();
            onSearch(search.trim());
          }}
        >
          <input
            type="search"
            maxLength={100}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            onKeyDown={(event) => {
              if (
                event.key === "Enter" &&
                (event.nativeEvent.isComposing || event.keyCode === 229)
              )
                event.preventDefault();
            }}
            placeholder="지역이나 코스 제목을 검색해 보세요"
            aria-label="지역 또는 코스 검색"
            className={styles.searchInput}
          />
          {search && (
            <button
              type="button"
              aria-label="검색어 지우기"
              className={styles.searchClearButton}
              onClick={() => {
                setSearch("");
                onSearch("");
              }}
            >
              <X size={17} />
            </button>
          )}
          <button
            type="submit"
            aria-label="코스 검색"
            title="검색"
            className={styles.searchSubmitButton}
          >
            <Search size={19} aria-hidden="true" />
          </button>
        </form>
        <div ref={menu} className={styles.filterMenuRoot}>
          <button
            ref={trigger}
            type="button"
            aria-label="코스 필터 열기"
            aria-expanded={isOpen}
            aria-haspopup="dialog"
            className={cn(
              styles.filterTrigger,
              isOpen && styles.filterTriggerOpen,
            )}
            onClick={() => {
              if (!isOpen) setDraft(purpose);
              setIsOpen(!isOpen);
            }}
          >
            <SlidersHorizontal size={19} />
            {purpose && <span className={styles.filterCount}>1</span>}
          </button>
          {isOpen && (
            <div
              role="dialog"
              aria-label="코스 필터 설정"
              className={styles.filterPopover}
            >
              <p className={styles.filterSectionTitle}>함께하는 사람</p>
              <div className={styles.filterCategories}>
                {["", ...purposes].map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={draft === value}
                    className={filterCategoryVariants({
                      active: draft === value,
                    })}
                    onClick={() => setDraft(value)}
                  >
                    {value || "전체"}
                    {draft === value && <Check size={14} />}
                  </button>
                ))}
              </div>
              <div className={styles.filterActions}>
                <button
                  type="button"
                  className={styles.filterApplyButton}
                  onClick={() => {
                    onPurposeChange(draft);
                    setIsOpen(false);
                    trigger.current?.focus();
                  }}
                >
                  적용
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
