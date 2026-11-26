import { PageShell } from "@/components/layout/PageShell";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/seo";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { styles } from "../../settings/styles";
import { policyStyles } from "../styles";
import { policies, policyOperator } from "../type";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return policies.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const policy = policies.find((item) => item.slug === slug);
  return pageMetadata(
    `${policy?.title ?? "정책"} | 귀띔`,
    policy?.description ?? "귀띔 약관 및 정책 안내",
    `/policies/${slug}`,
  );
}
export default async function PolicyPage({ params }: Props) {
  const { slug } = await params;
  const policy = policies.find((item) => item.slug === slug);
  if (!policy) notFound();
  return (
    <PageShell>
      <Link href="/settings" className={styles.back}>
        <ArrowLeft size={16} />
        약관 및 정책
      </Link>
      <div id="policy-top" className={styles.intro}>
        <h1 className={styles.title}>{policy.title}</h1>
        <p className={styles.description}>{policy.description}</p>
      </div>
      <nav className={styles.policyNav} aria-label="약관 및 정책">
        {policies.map((item) => (
          <Link
            key={item.slug}
            href={`/policies/${item.slug}`}
            aria-current={item.slug === slug ? "page" : undefined}
            className={cn(
              styles.policyLink,
              item.slug === slug && styles.activePolicy,
            )}
          >
            {item.title}
          </Link>
        ))}
      </nav>
      <div className={policyStyles.layout}>
        <aside className={policyStyles.aside}>
          <nav aria-label={`${policy.title} 목차`}>
            <h2 className={policyStyles.contentsTitle}>이 페이지의 내용</h2>
            <ol className={policyStyles.contentsList}>
              {policy.sections.map((section) => (
                <li key={section.id}>
                  <a
                    className={policyStyles.contentsLink}
                    href={`#${section.id}`}
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
        <article className={policyStyles.article} aria-label={policy.title}>
          <div className={policyStyles.notice}>
            <p className={policyStyles.noticeTitle}>시행 전 검토안</p>
            <p className={policyStyles.noticeText}>
              현재 기능을 기준으로 작성한 문서입니다. 실제 처리 환경과 운영
              절차를 확인한 뒤 시행일을 안내하겠습니다. 이 문서는 아직 정식
              약관·정책으로 시행되지 않았습니다.
            </p>
            <div className={policyStyles.metadata}>
              <span>작성 기준 {policyOperator.reviewedAt}</span>
              <span>버전 {policyOperator.version}</span>
              <span>시행일 미정</span>
            </div>
          </div>
          <p className={policyStyles.summary}>{policy.summary}</p>
          {policy.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              className={policyStyles.section}
            >
              <h2
                id={`${section.id}-heading`}
                className={policyStyles.sectionTitle}
              >
                {section.title}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className={policyStyles.paragraph}>
                  {paragraph}
                </p>
              ))}
              {section.items && (
                <ul className={policyStyles.list}>
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.table && (
                <div
                  className={policyStyles.tableWrap}
                  role="region"
                  aria-label={`${section.title} 표 (가로 스크롤 가능)`}
                  tabIndex={0}
                >
                  <table className={policyStyles.table}>
                    <caption className={policyStyles.tableCaption}>
                      {section.title}
                    </caption>
                    <thead>
                      <tr>
                        {section.table.headers.map((header) => (
                          <th
                            key={header}
                            scope="col"
                            className={policyStyles.tableHead}
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, index) =>
                            index === 0 ? (
                              <th
                                key={index}
                                scope="row"
                                className={policyStyles.tableCell}
                              >
                                {cell}
                              </th>
                            ) : (
                              <td
                                key={index}
                                className={policyStyles.tableCell}
                              >
                                {cell}
                              </td>
                            ),
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {section.links && (
                <div className={policyStyles.links}>
                  {section.links.map((link) => (
                    <a
                      key={link.href}
                      className={policyStyles.link}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label} (새 창)
                    </a>
                  ))}
                </div>
              )}
            </section>
          ))}
          <div className={policyStyles.contact}>
            <h2 className={policyStyles.contactTitle}>문의가 있으신가요?</h2>
            <p className={policyStyles.contactText}>
              운영자 · 개인정보 보호 담당자 {policyOperator.name}
            </p>
            <a
              className={policyStyles.link}
              href={`mailto:${policyOperator.email}`}
            >
              {policyOperator.email}
            </a>
            <p className={policyStyles.contactText}>
              문의·신고·권리 요청을 보내실 수 있습니다. 비밀번호나 인증번호는
              보내지 마세요.
            </p>
          </div>
          <a href="#policy-top" className={policyStyles.topLink}>
            맨 위로
          </a>
        </article>
      </div>
    </PageShell>
  );
}
