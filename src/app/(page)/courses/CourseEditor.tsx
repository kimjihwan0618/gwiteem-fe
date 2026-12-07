"use client";

import { BrandLoading } from "@/components/ui/BrandLoading";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, Trash2 } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { useToast } from "@/components/ui/ToastProvider";
import { useAuth } from "@/components/domain/auth/AuthProvider";
import { useCourse, useCourseMutation } from "./hooks";
import { usePlaceSearch } from "./hooks/map";
import {
  courseWriteSchema,
  purposes,
  type Course,
  type CoursePlace,
  type CourseWrite,
} from "./type";
import { PlaceInformation } from "./PlaceInformation";
import { CourseDirections } from "./CourseDirections";
import { CourseCover } from "./CourseCover";
import { prepareCoursePhoto } from "./photo";
import { styles } from "./styles";

export function CourseEditPage({ id }: { id: number }) {
  const query = useCourse(id);
  if (query.isPending)
    return (
      <PageShell>
        <div className={styles.loading}>
          <BrandLoading compact label="코스를 불러오는 중이에요" />
        </div>
      </PageShell>
    );
  if (query.isError)
    return (
      <PageShell>
        <div className={styles.state}>
          {query.error.message}
          <Button onClick={() => void query.refetch()}>다시 시도</Button>
        </div>
      </PageShell>
    );
  if (!query.data.data.is_mine)
    return (
      <PageShell>
        <p className={styles.state}>작성자만 코스를 수정할 수 있어요.</p>
      </PageShell>
    );
  return <CourseEditor initial={query.data.data} key={id} />;
}

export function CourseEditor({ initial }: { initial?: Course }) {
  const { user, isReady } = useAuth();
  const router = useRouter();
  const toast = useToast();
  const mutation = useCourseMutation();
  const [form, setForm] = useState<
    Omit<CourseWrite, "places"> & { places: CoursePlace[] }
  >(() =>
    initial
      ? { ...initial, revision: initial.revision }
      : {
          title: "",
          description: "",
          region: "",
          purpose: "데이트",
          duration_minutes: null,
          budget: "",
          status: "draft",
          places: [],
        },
  );
  const [photoPending, setPhotoPending] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [cancel, setCancel] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [submitted, setSubmitted] = useState("");
  const places = usePlaceSearch(submitted);
  const [selected, setSelected] = useState(-1);
  useEffect(() => {
    const handler = (event: BeforeUnloadEvent) => {
      if (dirty) event.preventDefault();
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);
  const update = (patch: Partial<CourseWrite>) => {
    setForm((old) => ({ ...old, ...patch }));
    setDirty(true);
    setError("");
  };
  const add = (place: CoursePlace) => {
    if (form.places.length >= 8) {
      toast.info("장소는 최대 8곳까지 추가할 수 있어요.");
      return;
    }
    if (form.places.some((p) => p.provider_id === place.provider_id)) {
      toast.info("이미 추가한 장소예요.");
      return;
    }
    update({ places: [...form.places, place] });
    setSelected(form.places.length);
  };
  const changePlace = (index: number, patch: Partial<CoursePlace>) =>
    update({
      places: form.places.map((p, i) => (i === index ? { ...p, ...patch } : p)),
    });
  const move = (index: number, delta: number) => {
    const next = [...form.places];
    [next[index], next[index + delta]] = [next[index + delta], next[index]];
    update({ places: next });
    setSelected(index + delta);
  };
  const save = async (status: "draft" | "published") => {
    if (photoPending) return;
    const parsed = courseWriteSchema.safeParse({ ...form, status });
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }
    try {
      const result = await mutation.mutateAsync({
        path: initial ? `/${initial.id}` : "",
        method: initial ? "PUT" : "POST",
        body: parsed.data,
      });
      setDirty(false);
      router.push(`/courses/${result.data.id}`);
    } catch {
      /* 오류는 공통 mutation에서 안내하고 입력을 유지한다. */
    }
  };
  if (!isReady)
    return (
      <PageShell>
        <p className={styles.loading}>로그인 상태를 확인하는 중이에요…</p>
      </PageShell>
    );
  if (!user)
    return (
      <PageShell>
        <div className={styles.state}>
          코스를 만들려면 로그인이 필요해요.{" "}
          <Link href="/login" className={styles.link}>
            로그인
          </Link>
        </div>
      </PageShell>
    );
  return (
    <PageShell>
      <header className={styles.intro}>
        <div>
          <p className={styles.eyebrow}>나만의 좋은 하루</p>
          <h1 className={styles.title}>
            {initial ? "코스 수정" : "코스 만들기"}
          </h1>
          <p className={styles.description}>
            장소를 고르고, 방문 순서대로 이어 주세요. 최대 8곳을 담을 수 있어요.
          </p>
        </div>
      </header>
      <div className={styles.split}>
        <div className={styles.stack}>
          <fieldset
            className={styles.form}
            disabled={mutation.isPending || photoPending}
          >
            <legend className={styles.sectionTitle}>코스 소개</legend>
            <label className={styles.label}>
              코스 제목
              <input
                className={styles.input}
                maxLength={100}
                value={form.title}
                onChange={(e) => update({ title: e.target.value })}
                placeholder="성수에서 보내는 느긋한 오후"
                required
              />
            </label>
            <label className={styles.label}>
              어떤 하루인가요?
              <textarea
                className={styles.input}
                rows={4}
                maxLength={5000}
                value={form.description}
                onChange={(e) => update({ description: e.target.value })}
                placeholder="추천하는 이유와 알아두면 좋은 팁을 남겨 주세요."
              />
            </label>
            <div className={styles.fieldGrid}>
              <label className={styles.label}>
                누구와
                <select
                  className={styles.input}
                  value={form.purpose}
                  onChange={(e) => {
                    const value = purposes.find((p) => p === e.target.value);
                    if (value) update({ purpose: value });
                  }}
                >
                  {purposes.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </label>
              <label className={styles.label}>
                예상 비용 (선택)
                <input
                  className={styles.input}
                  maxLength={80}
                  value={form.budget}
                  onChange={(e) => update({ budget: e.target.value })}
                  placeholder="1인 3~5만 원"
                />
              </label>
            </div>
          </fieldset>
          <section className={styles.form}>
            <h2 className={styles.sectionTitle}>장소 검색</h2>
            <form
              className={styles.actions}
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(search.trim());
              }}
            >
              <input
                className={styles.input}
                aria-label="장소 이름 검색"
                value={search}
                maxLength={100}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="지역과 장소 이름을 함께 검색해 보세요"
              />
              <Button
                type="submit"
                variant="secondary"
                disabled={!search.trim()}
                isPending={places.isFetching}
              >
                검색
              </Button>
            </form>
            {places.isError && (
              <p role="alert" className={styles.error}>
                {places.error.message}
                <Button variant="ghost" onClick={() => void places.refetch()}>
                  다시 검색
                </Button>
              </p>
            )}
            {places.data?.length === 0 && (
              <p className={styles.small}>
                검색 결과가 없어요. 지역과 장소 이름을 함께 입력해 주세요.
              </p>
            )}
            <ul
              key={submitted}
              className={styles.searchResults}
              aria-label="장소 검색 결과"
              tabIndex={places.data?.length ? 0 : undefined}
            >
              {places.data?.map((p) => (
                <li key={p.id} className={styles.stop}>
                  <PlaceInformation
                    place={{
                      provider_id: p.id,
                      name: p.place_name,
                      address: p.road_address_name || p.address_name,
                      latitude: p.y,
                      longitude: p.x,
                      note: "",
                    }}
                  />
                  <Button
                    variant="secondary"
                    disabled={
                      mutation.isPending ||
                      photoPending ||
                      form.places.length >= 8 ||
                      form.places.some((place) => place.provider_id === p.id)
                    }
                    onClick={() =>
                      add({
                        provider_id: p.id,
                        name: p.place_name,
                        address: p.road_address_name || p.address_name,
                        latitude: p.y,
                        longitude: p.x,
                        note: "",
                      })
                    }
                  >
                    {form.places.some((place) => place.provider_id === p.id)
                      ? "추가됨"
                      : "코스에 추가"}
                  </Button>
                </li>
              ))}
            </ul>
          </section>
          <section className={styles.stack}>
            <h2 className={styles.sectionTitle}>
              방문 순서 · {form.places.length}/8
            </h2>
            {!form.places.length && (
              <p className={styles.state}>
                장소 검색 결과에서 첫 장소를 추가해 주세요.
              </p>
            )}
            <ol className={styles.list}>
              {form.places.map((p, index) => (
                <li key={p.provider_id} className={styles.stop}>
                  <div className={styles.stopHeading}>
                    <Button
                      variant={selected === index ? "primary" : "secondary"}
                      aria-pressed={selected === index}
                      onClick={() => setSelected(index)}
                    >
                      {index + 1}. 지도 보기
                    </Button>
                    <div className={styles.actions}>
                      <Button
                        variant="ghost"
                        disabled={
                          index === 0 || mutation.isPending || photoPending
                        }
                        aria-label={`${p.name} 위로 이동`}
                        onClick={() => move(index, -1)}
                      >
                        <ArrowUp size={16} />
                      </Button>
                      <Button
                        variant="ghost"
                        disabled={
                          index === form.places.length - 1 ||
                          mutation.isPending ||
                          photoPending
                        }
                        aria-label={`${p.name} 아래로 이동`}
                        onClick={() => move(index, 1)}
                      >
                        <ArrowDown size={16} />
                      </Button>
                      <Button
                        variant="ghost"
                        disabled={mutation.isPending || photoPending}
                        aria-label={`${p.name} 삭제`}
                        onClick={() => {
                          update({
                            places: form.places.filter((_, i) => i !== index),
                          });
                          setSelected(-1);
                        }}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>
                  <PlaceInformation place={p} />
                  {(p.photo || (p.has_photo && p.photo !== null)) && (
                    <CourseCover
                      title={`${p.name} 사진`}
                      src={
                        p.photo ??
                        (initial
                          ? `/api/courses/${initial.id}/places/${initial.places.findIndex((place) => place.provider_id === p.provider_id)}/photo?v=${initial.revision}`
                          : undefined)
                      }
                    />
                  )}
                  <label className={styles.label}>
                    장소 사진 (선택)
                    <input
                      className={styles.input}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      disabled={mutation.isPending || photoPending}
                      onChange={async (event) => {
                        const file = event.target.files?.[0];
                        event.target.value = "";
                        if (!file) return;
                        setPhotoPending(true);
                        try {
                          changePlace(index, {
                            photo: await prepareCoursePhoto(file),
                          });
                        } catch (error) {
                          toast.error(
                            error instanceof Error
                              ? error.message
                              : "사진을 처리하지 못했어요.",
                          );
                        } finally {
                          setPhotoPending(false);
                        }
                      }}
                    />
                  </label>
                  <p className={styles.small}>
                    {photoPending
                      ? "사진을 준비하고 있어요…"
                      : "JPG·PNG·WebP, 최대 10MB · 장소당 1장"}
                  </p>
                  {(p.photo || (p.has_photo && p.photo !== null)) && (
                    <Button
                      variant="ghost"
                      disabled={mutation.isPending || photoPending}
                      onClick={() => changePlace(index, { photo: null })}
                    >
                      사진 삭제
                    </Button>
                  )}
                  <label className={styles.label}>
                    이 장소의 팁
                    <textarea
                      className={styles.input}
                      rows={2}
                      maxLength={1000}
                      disabled={mutation.isPending || photoPending}
                      value={p.note}
                      onChange={(e) =>
                        changePlace(index, { note: e.target.value })
                      }
                      placeholder="추천 메뉴, 방문 시간, 예약 팁…"
                    />
                  </label>
                </li>
              ))}
            </ol>
          </section>
        </div>
        <aside className={styles.sticky}>
          <CourseDirections
            places={form.places}
            selectedIndex={selected}
            onSelect={setSelected}
          />
        </aside>
      </div>
      <div className={styles.tags}>
        {error && (
          <p role="alert" className={styles.error}>
            {error}
          </p>
        )}
      </div>
      <div className={styles.formFooter}>
        <Button
          variant="ghost"
          disabled={mutation.isPending || photoPending}
          onClick={() =>
            dirty
              ? setCancel(true)
              : router.push(initial ? `/courses/${initial.id}` : "/courses")
          }
        >
          취소
        </Button>
        <Button
          variant="secondary"
          isPending={mutation.isPending || photoPending}
          onClick={() => void save("draft")}
        >
          {initial?.status === "published" ? "비공개로 저장" : "임시 저장"}
        </Button>
        <Button
          isPending={mutation.isPending || photoPending}
          loadingText="저장 중"
          onClick={() => void save("published")}
        >
          {initial?.status === "published" ? "수정 완료" : "코스 공개하기"}
        </Button>
      </div>
      <ConfirmDialog
        isOpen={cancel}
        title="작성을 그만둘까요?"
        description="저장하지 않은 변경 사항은 사라져요."
        confirmLabel="나가기"
        onClose={() => setCancel(false)}
        onConfirm={() => {
          setDirty(false);
          router.push(initial ? `/courses/${initial.id}` : "/courses");
        }}
      />
    </PageShell>
  );
}
