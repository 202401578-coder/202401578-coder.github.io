// 학회 발표 자료는 Google Docs 동기화로 만든 글과 함께 표시한다.
window.BLOG_POSTS = [
  ...(window.BLOG_POSTS || []),
  {
    id: "2026-05-08-kosombe-trus",
    date: "2026-05-08",
    category: "reasoning",
    title: "소규모 데이터 환경에서의 TRUS 기반 전립선암 검출 성능 향상을 위한 환자 단위 평균 집계의 효과",
    kicker: "대한의용생체공학회 2026 춘계학술대회",
    memo: "",
    summary: "2026년 5월 8일 대한의용생체공학회 춘계학술대회 발표 초록과 포스터입니다.",
    tags: ["TRUS", "KOSOMBE", "학회 발표"],
    html: `
      <p lang="en">Patient-Level Mean Aggregation Improves Prostate Cancer Detection in TRUS Images Under Limited Data</p>
      <p>이원경 · 홍승혁</p>
      <h2>학회 초록</h2>
      <figure>
        <a href="../assets/blog/kosombe-2026-spring/abstract-1.png" aria-label="초록 1쪽 확대">
          <img src="../assets/blog/kosombe-2026-spring/abstract-1.png" alt="학회 초록 1쪽" width="1400" height="1980">
        </a>
      </figure>
      <figure>
        <a href="../assets/blog/kosombe-2026-spring/abstract-2.png" aria-label="초록 2쪽 확대">
          <img src="../assets/blog/kosombe-2026-spring/abstract-2.png" alt="학회 초록 2쪽" width="1400" height="1980" loading="lazy">
        </a>
      </figure>
      <h2>발표 포스터</h2>
      <figure>
        <a href="../assets/blog/kosombe-2026-spring/poster.png" aria-label="포스터 원래 크기로 확대">
          <img src="../assets/blog/kosombe-2026-spring/poster.png" alt="대한의용생체공학회 춘계학술대회 발표 포스터 전체 지면" width="3200" height="4525" loading="lazy">
        </a>
      </figure>
    `,
  },
].sort((a, b) => b.date.localeCompare(a.date));
