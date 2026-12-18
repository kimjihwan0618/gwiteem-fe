"use client";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Bell,
  Footprints,
  CalendarDays,
  UsersRound,
  Images,
  Bookmark,
  MessageCircle,
  ChevronRight,
  MapPin,
} from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { useAuth } from "@/components/domain/auth/AuthProvider";
import { buttonVariants, Button } from "@/components/ui/Button";
import { useCourses } from "../courses/hooks";
import { CourseCover } from "../courses/CourseCover";
import { purposes } from "../courses/type";
import { useSurveys, useSurveyGuestMigration } from "../surveys/hooks";
import { Seoul } from "./Seoul";
import { Thoughts } from "./Thoughts";
import { s } from "./styles";

export function Landing() {
  const { user } = useAuth();
  useSurveyGuestMigration();
  return (
    <PageShell>
      {user ? (
        <Welcome key={user.id} name={user.name} />
      ) : (
        <section className={s.hero}>
          <div className={s.copy}>
            <h1 className={s.heroTitle}>
              궁금했던 생각,
              <br />
              가보고 싶은 곳,
              <br />
              <span className={s.accent}>기다리던 소식.</span>
            </h1>
            <p className={s.sub}>당신의 일상에 귀띔해 드려요.</p>
            <a className={buttonVariants({ size: "lg" })} href="#thoughts">
              귀띔 둘러보기 <ArrowDown className={s.bob} size={18} />
            </a>
          </div>
          <Seoul />
        </section>
      )}
      <Thoughts />
      <Walks />
      <Alerts />
    </PageShell>
  );
}

function Welcome({ name }: { name: string }) {
  const surveys = useSurveys("category=&q=&sort=latest&scope=participated");
  const courses = useCourses("", "", "saved");
  const question = surveys.data?.pages[0]?.data.items[0];
  const course = courses.data?.pages[0]?.data.items[0];
  return (
    <section className={s.welcome}>
      <div className={s.top}>
        <div>
          <p className={s.kicker}>나의 귀띔</p>
          <h1 className={s.title}>{name}님, 오늘은 무엇이 궁금하세요?</h1>
        </div>
        <Link className={s.more} href="/?view=my">
          마이 <ArrowRight size={16} />
        </Link>
      </div>
      <div className={s.grid}>
        <Link
          className={s.shortcut}
          href={question ? `/surveys/${question.slug}` : "/surveys"}
        >
          <span className={s.symbols[0]}>
            <MessageCircle />
          </span>
          <div className={s.grow}>
            <p className={s.caption}>참여한 속마음</p>
            {question?.title ??
              (surveys.isPending ? "불러오는 중…" : "새 질문 둘러보기")}
          </div>
          <ChevronRight size={17} />
        </Link>
        <Link
          className={s.shortcut}
          href={course ? `/courses/${course.id}` : "/courses"}
        >
          <span className={s.symbols[1]}>
            <Bookmark />
          </span>
          <div className={s.grow}>
            <p className={s.caption}>저장한 발걸음</p>
            {course?.title ??
              (courses.isPending ? "불러오는 중…" : "코스 찾기")}
          </div>
          <ChevronRight size={17} />
        </Link>
        <Link className={s.shortcut} href="/?view=my&section=waiting">
          <span className={s.symbols[2]}>
            <Bell />
          </span>
          <div className={s.grow}>
            <p className={s.caption}>내 기다림 · 미리보기</p>알림 내역 보기
          </div>
          <ChevronRight size={17} />
        </Link>
      </div>
    </section>
  );
}

const routes = [
  ["성수동", "서울숲에서 시작하는 산책", "서울숲 → 성수동 카페거리", "혼자"],
  ["종로구", "돌담길 따라 걷는 오후", "경복궁 → 서촌 → 인왕산", "친구"],
  ["송파구", "호숫가에서 만나는 저녁", "석촌호수 → 송리단길", "데이트"],
  ["용산구", "아이와 함께하는 나들이", "국립중앙박물관 → 용산가족공원", "가족"],
];
function Walks() {
  const [filter, select] = useState("");
  const query = useCourses("", filter, "all");
  const items =
    query.data?.pages[0]?.data.items
      .filter((c) => c.status === "published")
      .slice(0, 3) ?? [];
  return (
    <section id="walks" className={s.section}>
      <div className={s.top}>
        <div>
          <span className={s.green}>
            <Footprints size={18} />
            발걸음
          </span>
          <h2 className={s.title}>다음 발걸음은 어디로 향할까요?</h2>
        </div>
        <Link
          className={s.more}
          href={
            filter
              ? { pathname: "/courses", query: { purpose: filter } }
              : "/courses"
          }
        >
          모두 보기 <ArrowRight size={16} />
        </Link>
      </div>
      <div className={s.filters}>
        {["", ...purposes].map((p) => (
          <button
            type="button"
            key={p}
            className={s.chip}
            aria-pressed={filter === p}
            onClick={() => select(p)}
          >
            {p || "전체"}
          </button>
        ))}
      </div>
      {query.isPending ? (
        <div role="status" className={s.loading}>
          코스를 불러오고 있어요…
        </div>
      ) : (
        <>
          {!items.length && (
            <div className={s.inline}>
              <p className={s.caption}>
                {query.isError
                  ? "코스를 불러오지 못해 예시를 보여드려요."
                  : "아직 공개된 코스가 없어 예시를 보여드려요."}
              </p>
              {query.isError && (
                <Button variant="ghost" onClick={() => query.refetch()}>
                  다시 시도
                </Button>
              )}
            </div>
          )}
          <div key={filter} className={s.grid}>
            {items.length
              ? items.map((c, i) => (
                  <Link
                    className={s.course}
                    href={`/courses/${c.id}`}
                    key={c.id}
                  >
                    {c.has_photo ? (
                      <CourseCover
                        src={`/api/courses/${c.id}/photo?v=${c.revision}`}
                        title={c.title}
                      />
                    ) : (
                      <RouteArt index={i} label={c.region || c.purpose} />
                    )}
                    <div className={s.details}>
                      <span className={s.green}>
                        {c.region} · {c.purpose} · 장소 {c.places.length}곳
                      </span>
                      <h3 className={s.courseTitle}>{c.title}</h3>
                      <p className={s.truncate}>
                        {c.places.map((p) => p.name).join(" → ")}
                      </p>
                    </div>
                  </Link>
                ))
              : routes
                  .filter((r) => !filter || r[3] === filter)
                  .slice(0, 3)
                  .map(([area, title, places, purpose], i) => (
                    <Link
                      key={area}
                      href={{ pathname: "/courses", query: { purpose } }}
                      className={s.course}
                    >
                      <RouteArt index={i} label={area} />
                      <div className={s.details}>
                        <span className={s.green}>예시 · {purpose}</span>
                        <h3 className={s.courseTitle}>{title}</h3>
                        <p className={s.truncate}>{places}</p>
                      </div>
                    </Link>
                  ))}
          </div>
        </>
      )}
    </section>
  );
}
function RouteArt({ index, label }: { index: number; label: string }) {
  return (
    <div className={s.art[index]}>
      <svg viewBox="0 0 360 160" className={s.map} aria-hidden="true">
        <path
          d="M-20 120L140 5L350 122M100 -10L200 190M0 30L215 140L340 -20M250 -10L320 180"
          stroke="white"
          strokeWidth="8"
          opacity=".8"
          fill="none"
        />
        <path
          d="M-15 40Q50 150 168 94T390 130"
          stroke="currentColor"
          fill="none"
          opacity=".21"
          strokeWidth="30"
        />
        <path
          d="M40 124C60 10 180 172 199 78S284 92 326 26"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray="6 6"
        />
        <circle cx="40" cy="124" r="6" fill="currentColor" />
        <circle cx="326" cy="26" r="6" fill="currentColor" />
      </svg>
      <span className={s.mapLabel}>
        <MapPin size={18} />
        {label}
      </span>
    </div>
  );
}
const examples = [
  {
    icon: CalendarDays,
    label: "공공시설 예약",
    title: "테니스장 예약이 30분 뒤에 열려요",
    body: "송파구 · 오늘 오후 2시 접수 시작",
  },
  {
    icon: Images,
    label: "문화행사",
    title: "성동구에 새 무료 전시가 열려요",
    body: "서울숲에서 만나는 봄 · 이번 주 토요일",
  },
  {
    icon: UsersRound,
    label: "장소 혼잡도",
    title: "지금 서울숲이 한산해요",
    body: "서울숲 · 혼잡도 여유",
  },
];
function Alerts() {
  const [index, set] = useState(0);
  const item = examples[index];
  return (
    <section id="alerts" className={s.alerts}>
      <div>
        <span className={s.purple}>
          <Bell size={18} />
          기다림 · 준비 중
        </span>
        <h2 className={s.title}>매번 확인하지 않아도 괜찮아요.</h2>
        <p className={s.note}>궁금한 소식을 골라 알림 예시를 확인해 보세요.</p>
        <div className={s.filters}>
          {examples.map(({ label, icon: Icon }, i) => (
            <button
              className={s.chip}
              aria-pressed={i === index}
              key={label}
              onClick={() => set(i)}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>
        <Link className={s.more} href="/waiting">
          기다림 미리보기 <ArrowRight size={16} />
        </Link>
      </div>
      <div aria-live="polite">
        <div key={index} className={s.notification}>
          <div className={s.inline}>
            <span className={s.purple}>
              <item.icon size={18} />
              {item.label}
            </span>
            <span className={s.caption}>알림 예시</span>
          </div>
          <h3 className={s.courseTitle}>{item.title}</h3>
          <p className={s.note}>{item.body}</p>
        </div>
      </div>
    </section>
  );
}
