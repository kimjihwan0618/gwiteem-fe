"use client";

import type {
  ChoiceCategory,
  ChoiceOption,
  ChoiceQuestion,
  ChoiceQuestionDetail,
  ChoiceSort,
  MyChoice,
  MyLikedQuestion,
} from "@/app/(page)/(home)/type";
import type { CommentsState } from "@/app/(page)/(home)/type/comments";
import type { ChoiceCategoryItem } from "@/app/(page)/type/choice-categories";
import { AppHeader } from "@/components/layout/AppHeader";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Button, buttonVariants } from "@/components/ui/Button";
import { ArrowUpRight, Footprints, Plus, Settings } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/cn";
import { ChoiceSkeleton } from "./ChoiceSkeleton";
import { MyChoicesView } from "./MyChoicesView";
import { MyCoursesPanel } from "@/app/(page)/courses/MyCoursesPanel";
import { QuestionCard } from "./QuestionCard";
import { QuestionDialog } from "./QuestionDialog";
import { QuestionFilterBar } from "./QuestionFilterBar";
import { QuestionListMore, type QuestionPagination } from "./QuestionListMore";
import { refreshStyles } from "./Refresh.styles";
import { SearchLoading } from "./SearchLoading";
import { editorialStyles } from "./editorial.styles";
import { choiceHubStyles } from "./styles";

interface ChoiceHubProps {
  categoryItems: ChoiceCategoryItem[];
  isSearching: boolean;
  searchQuery: string;
  appliedSearch: string;
  onSearchQueryChange: (value: string) => void;
  onSearchSubmit: () => void;
  onSearchReset: () => void;
  pagination: QuestionPagination;
  createdQuestions?: ChoiceQuestion[];
  createdPagination: QuestionPagination;
  isCreatedLoading: boolean;
  isCreatedError: boolean;
  myPagination: QuestionPagination;
  likedPagination: QuestionPagination;
  isMyError: boolean;
  isLikedError: boolean;
  onRetryMine: () => void;
  comments: CommentsState;
  initialTab: "result" | "comments";
  activeCategories: ChoiceCategory[];
  activeView: "questions" | "mine";
  sort: ChoiceSort;
  questions?: ChoiceQuestion[];
  dailyQuestion?: ChoiceQuestion;
  isDailyLoading: boolean;
  isDailyError: boolean;
  onRetryDaily: () => void;
  detail?: ChoiceQuestionDetail;
  myChoices?: MyChoice[];
  myLikedQuestions?: MyLikedQuestion[];
  selectedQuestionId: number | null;
  isLoading: boolean;
  isError: boolean;
  isDetailLoading: boolean;
  isDetailError: boolean;
  isVoting: boolean;
  likingQuestionId: number | null;
  isLoggedIn: boolean;
  onCategoriesChange: (categories: ChoiceCategory[]) => void;
  onSortChange: (sort: ChoiceSort) => void;
  onOpenQuestion: (questionId: number, tab?: "result" | "comments") => void;
  onCloseQuestion: () => void;
  onVote: (questionId: number, option: ChoiceOption, reasonId: number) => void;
  onToggleLike: (question: ChoiceQuestion) => void;
  onRetry: () => void;
}

export function ChoiceHub(props: ChoiceHubProps) {
  const { searchQuery, onSearchQueryChange } = props;
  const dailyQuestion = props.dailyQuestion;
  const gridQuestions = props.questions;

  return (
    <div className={choiceHubStyles.root}>
      <AppHeader />
      <main className={choiceHubStyles.main}>
        {props.activeView === "mine" ? (
          <>
            <div className={refreshStyles.intro}>
              <div>
                <p className={refreshStyles.eyebrow}>MY GWITEEM</p>
                <h1 className={choiceHubStyles.pageHeading}>마이</h1>
                <p className={choiceHubStyles.subtitle}>
                  내가 남긴 이야기와 모아둔 코스
                </p>
              </div>
              <Link href="/settings" className={refreshStyles.settings}>
                <Settings size={17} />
                설정
              </Link>
            </div>
            {props.isLoggedIn && <MyCoursesPanel />}
            <MyChoicesView
              createdItems={props.createdQuestions}
              createdPagination={props.createdPagination}
              isCreatedLoading={props.isCreatedLoading}
              isCreatedError={props.isCreatedError}
              categoryItems={props.categoryItems}
              appliedSearch={props.appliedSearch}
              items={props.myChoices}
              likedItems={props.myLikedQuestions}
              pagination={props.myPagination}
              likedPagination={props.likedPagination}
              isError={props.isMyError}
              isLikedError={props.isLikedError}
              onRetry={props.onRetryMine}
              activeCategories={props.activeCategories}
              isLoggedIn={props.isLoggedIn}
              isLoading={props.isLoading}
              isSearching={props.isSearching}
              searchQuery={searchQuery}
              onCategoriesChange={props.onCategoriesChange}
              onOpenQuestion={props.onOpenQuestion}
              onSearchQueryChange={onSearchQueryChange}
              onSearchSubmit={props.onSearchSubmit}
              onSearchReset={props.onSearchReset}
              likingQuestionId={props.likingQuestionId}
              onToggleLike={props.onToggleLike}
              sort={props.sort}
              onSortChange={props.onSortChange}
            />
          </>
        ) : (
          <>
            <div className={refreshStyles.intro}>
              <div>
                <p className={refreshStyles.eyebrow}>속마음</p>
                <h1 className={choiceHubStyles.pageHeading}>
                  당신의 생각을 귀띔해 주세요
                </h1>
                <p className={choiceHubStyles.subtitle}>
                  가볍게 고르고, 서로의 생각을 나눠요.
                </p>
              </div>
            </div>
            <nav
              className={editorialStyles.categories}
              aria-label="질문 카테고리"
            >
              <button
                onClick={() => props.onCategoriesChange([])}
                aria-pressed={props.activeCategories.length === 0}
                className={cn(
                  editorialStyles.category,
                  props.activeCategories.length === 0 &&
                    editorialStyles.categoryActive,
                )}
              >
                전체
              </button>
              {props.categoryItems.map((item) => (
                <button
                  key={item.code}
                  aria-pressed={props.activeCategories.includes(item.code)}
                  onClick={() => props.onCategoriesChange([item.code])}
                  className={cn(
                    editorialStyles.category,
                    props.activeCategories.includes(item.code) &&
                      editorialStyles.categoryActive,
                  )}
                >
                  {item.label}
                </button>
              ))}
              <Link
                href="/questions/new"
                className={cn(
                  buttonVariants({ variant: "primary", size: "md" }),
                  editorialStyles.categoryCreate,
                )}
              >
                <Plus size={17} /> 질문 만들기
              </Link>
            </nav>
            <div className={refreshStyles.contentLayout}>
              <div className={refreshStyles.feed}>
                <div id="questions" className={editorialStyles.listHeader}>
                  <h2 className={editorialStyles.listHeading}>
                    함께 생각해 볼 질문
                  </h2>
                </div>
                <QuestionFilterBar
                  categoryItems={props.categoryItems}
                  activeCategories={props.activeCategories}
                  searchQuery={searchQuery}
                  sort={props.sort}
                  onCategoriesChange={props.onCategoriesChange}
                  onSearchQueryChange={onSearchQueryChange}
                  onSearchSubmit={props.onSearchSubmit}
                  onSearchReset={props.onSearchReset}
                  onSortChange={props.onSortChange}
                />
                {props.isSearching ? (
                  <SearchLoading />
                ) : props.isLoading ? (
                  <ChoiceSkeleton />
                ) : props.isError ? (
                  <div className={choiceHubStyles.state}>
                    <div>
                      <p className={choiceHubStyles.stateTitle}>
                        질문을 불러오지 못했어요.
                      </p>
                      <p className={choiceHubStyles.stateDescription}>
                        잠시 후 다시 시도해 주세요.
                      </p>
                      <Button
                        className={choiceHubStyles.retryButton}
                        onClick={props.onRetry}
                      >
                        다시 시도
                      </Button>
                    </div>
                  </div>
                ) : !props.questions?.length ? (
                  <div className={choiceHubStyles.state}>
                    <div>
                      <p className={choiceHubStyles.stateTitle}>
                        {props.appliedSearch || props.activeCategories.length
                          ? "검색 결과가 없어요."
                          : "아직 등록된 질문이 없어요."}
                      </p>
                      <p className={choiceHubStyles.stateDescription}>
                        {props.appliedSearch || props.activeCategories.length
                          ? "다른 검색어나 카테고리로 찾아보세요."
                          : "새로운 질문을 준비하고 있습니다."}
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    {Boolean(gridQuestions?.length) && (
                      <section>
                        <div className={choiceHubStyles.grid}>
                          {gridQuestions?.map((question, index) => (
                            <QuestionCard
                              key={question.id}
                              question={question}
                              isTight={
                                index === 0 && question.participant_count > 0
                              }
                              onOpen={props.onOpenQuestion}
                              isLoggedIn={props.isLoggedIn}
                              isLikePending={
                                props.likingQuestionId === question.id
                              }
                              onToggleLike={props.onToggleLike}
                            />
                          ))}
                        </div>
                      </section>
                    )}
                    <QuestionListMore pagination={props.pagination} />
                  </>
                )}
              </div>
              <div className={refreshStyles.sidebar}>
                <section className={refreshStyles.daily}>
                  <p className={refreshStyles.eyebrow}>오늘의 귀띔</p>
                  {dailyQuestion ? (
                    <>
                      <h2>
                        <button
                          className={refreshStyles.dailyTitle}
                          onClick={() => props.onOpenQuestion(dailyQuestion.id)}
                        >
                          {dailyQuestion.title}
                        </button>
                      </h2>
                      <p className={refreshStyles.asideText}>
                        {dailyQuestion.participant_count.toLocaleString()}번의
                        선택이 모였어요.
                      </p>
                      <button
                        className={refreshStyles.asideLink}
                        onClick={() => props.onOpenQuestion(dailyQuestion.id)}
                      >
                        함께 생각해 보기
                        <ArrowUpRight size={16} />
                      </button>
                    </>
                  ) : (
                    <>
                      <h2 className={refreshStyles.asideTitle}>
                        {props.isDailyLoading
                          ? "오늘의 질문을 불러오고 있어요…"
                          : props.isDailyError
                            ? "질문을 불러오지 못했어요."
                            : "오늘의 질문을 준비하고 있어요."}
                      </h2>
                      {props.isDailyError && (
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={props.onRetryDaily}
                        >
                          다시 시도
                        </Button>
                      )}
                    </>
                  )}
                </section>{" "}
                <aside className={refreshStyles.aside}>
                  <div className={refreshStyles.asideIcon}>
                    <Footprints size={23} />
                  </div>
                  <p className={refreshStyles.eyebrow}>새롭게 만날 귀띔</p>
                  <h2 className={refreshStyles.asideTitle}>
                    생각을 나누고,
                    <br />
                    좋은 곳을 잇다.
                  </h2>
                  <p className={refreshStyles.asideText}>
                    나만 아는 장소들을 엮어
                    <br />
                    함께 걷고 싶은 코스로.
                  </p>
                  <Link href="/courses" className={refreshStyles.asideLink}>
                    발걸음 미리보기
                    <ArrowUpRight size={16} />
                  </Link>
                  <span className={refreshStyles.preview}>
                    코스 공유 준비 중
                  </span>
                </aside>
              </div>
            </div>
          </>
        )}
      </main>
      <SiteFooter />
      {props.activeView === "questions" &&
        props.selectedQuestionId === null && <ScrollToTop />}
      {props.selectedQuestionId !== null && (
        <QuestionDialog
          key={`${props.selectedQuestionId}-${props.detail?.result ? "result" : "choice"}`}
          comments={props.comments}
          initialTab={props.initialTab}
          detail={props.detail}
          isLoading={props.isDetailLoading}
          isError={props.isDetailError}
          isVoting={props.isVoting}
          isLoggedIn={props.isLoggedIn}
          onClose={props.onCloseQuestion}
          onVote={props.onVote}
          isLikePending={props.likingQuestionId === props.selectedQuestionId}
          onToggleLike={props.onToggleLike}
        />
      )}
    </div>
  );
}
