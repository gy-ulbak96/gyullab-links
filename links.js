/* ============================================================
   이 파일만 고치면 페이지가 바뀌어요.
   - 따옴표("")와 줄 끝의 쉼표(,)는 지우지 마세요.
   - url이 빈칸("")인 항목은 실제 사이트에서는 숨겨지고,
     내 컴퓨터에서 열 때만 "링크 넣기 전"으로 보여요.
   ============================================================ */
const PAGE = {
  // 배경: "gray" = 회색 체크, "tartan" = 회색 타탄 체크,
  //       "yellow" = 노란 체크, "crayon" / "crayon-light" = 크레용 체크
  theme: "gray",

  name: "gyuulab",
  intro: "취향을 채우고 습관을 쌓는 일상",

  // 보여주고 싶은 링크. 위에 있는 것부터 나와요. big: true 는 크게 강조
  links: [
    {
      title: "2026 연말회고록",
      desc: "질문에 답하면 AI가 한 해를 정리해요",
      url: "https://2026retro.gyullab.com",
      big: true,
    },
  ],

  // 분류 버튼 순서
  categories: ["식단", "요리", "일상", "운동"],

  // 쿠팡 추천템. 한 줄을 복사해서 붙여넣으면 추가돼요.
  // 번호는 위에서부터 1, 2, 3 자동으로 붙어요. 새 제품을 맨 아래에 넣으면 기존 번호가 안 바뀌어요.
  // image 는 images 폴더에 사진을 넣고 "images/파일이름.jpg", 또는 https:// 로 시작하는 사진 주소 (없으면 "")
  products: [
    { name: "곰곰 칠레 레몬", note: "토마토 빠에야 만들기 재료", category: "요리", image: "https://thumbnail15.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/48643047466650-3f006914-ac48-467b-b647-8a58f63998a0.jpg", url: "https://link.coupang.com/a/jNzyjNmD2i" },
    { name: "홍다리 얼룩새우 20마리 (냉동)", note: "토마토 빠에야 만들기 재료", category: "요리", image: "https://thumbnail7.coupangcdn.com/thumbnails/remote/212x212ex/image/retail/images/2020/11/09/15/2/76344ec9-442c-44c3-8ff1-3119ba8c5ee7.jpg", url: "https://link.coupang.com/a/jNz3f1kVWe" },
    { name: "홍합살 200g (냉장)", note: "토마토 빠에야 만들기 재료", category: "요리", image: "https://t5a.coupangcdn.com/thumbnails/remote/212x212ex/image/rs_quotation_api/habdqtrd/bc45b5a29ab64c8a9195e8c3c2683274.jpg", url: "https://link.coupang.com/a/jNAkXHAU4y" },
  ],
};
