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
    summary: "2026년 5월 8일 포스터 발표 자료입니다. 초록과 포스터 PDF 원본을 볼 수 있습니다.",
    tags: ["TRUS", "KOSOMBE", "학회 발표"],
    html: `
      <p lang="en">Patient-Level Mean Aggregation Improves Prostate Cancer Detection in TRUS Images Under Limited Data</p>
      <p>이원경 · 홍승혁</p>
      <ul>
        <li><a href="../assets/blog/kosombe-2026-spring/abstract.pdf">초록 PDF 열기</a></li>
        <li><a href="../assets/blog/kosombe-2026-spring/poster.pdf">포스터 PDF 열기</a></li>
      </ul>
    `,
  },
].sort((a, b) => b.date.localeCompare(a.date));
