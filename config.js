/**
 * [위대한 고백] 고백엽서 화면 문구 및 설정 파일
 * ------------------------------------------------------------------
 * 페이지의 제목, 안내 문구, 버튼 이름, 카테고리 목록 등을 손쉽게 수정할 수 있습니다.
 */
window.SITE_CONFIG = {
  // 브라우저 탭 제목
  pageTitle: "위대한 고백 고백엽서",

  // 상단 히어로(배너) 영역 문구
  hero: {
    badge: "학교폭력제로@ 광운",
    eyebrow: "[위대한 고백] 고백엽서",
    titleLine1: "푸른 밤하늘 편지함에",
    titleLine2: "마음을 띄웁니다",
    description:
      "고마워요, 미안해요, 응원해요. 학생들이 가족과 친구, 동네 이웃, 매일 아침 길을 지켜 주는 분들께 보낸 마음이 별처럼 모였어요. 한 통씩 열어 읽어 보세요.",
    participatedCount: 180,
    participatedLabel: "캠페인 참여",
    sharedCount: 166,
    sharedLabel: "사연 공유 동의",
    statsCaption: "180명이 참여하고, 166명이 자신의 이야기를 나눠주었습니다",
    randomButtonText: "별에게 편지 한 통 받기"
  },

  // 하단 푸터 문구
  footerText: "[비폭력 캠페인] 위대한 고백",

  // 필터 / 검색 영역 문구
  filters: {
    recipientLabel: "대상자별",
    mindLabel: "주제별",
    searchPlaceholder: "사연 속 낱말로 찾기 (예: 버스, 할머니, 급식)",
    // 받는 사람 필터 버튼 순서 및 라벨
    recipients: [
      { key: "전체", label: "전체", icon: "sparkles" },
      { key: "가족", label: "가족", icon: "home" },
      { key: "학교 밖 친구", label: "학교 밖 친구", icon: "users" },
      { key: "동네 이웃·상인", label: "동네 이웃·상인", icon: "store" },
      { key: "공공·안전 지킴이", label: "공공·안전 지킴이", icon: "shield" },
      { key: "기타", label: "기타", icon: "mail" }
    ],
    // 마음 한마디 필터 버튼 순서 및 라벨
    minds: [
      { key: "전체", label: "전체", icon: "sparkles" },
      { key: "고마워요", label: "고마워요", icon: "star" },
      { key: "미안해요", label: "미안해요", icon: "moon" },
      { key: "응원해요", label: "응원해요", icon: "wand" },
      { key: "소중해요", label: "소중해요", icon: "heart" },
      { key: "그 밖의 마음", label: "그 밖의 마음", icon: "sparkle4" }
    ]
  },

  // 첫 페이지 대표 사연 큐레이션 설정 (주제별 8통씩, 총 32통)
  featured: {
    enabled: true,
    perCategory: 8,
    categories: ["고마워요", "미안해요", "응원해요", "소중해요"],
    // 각 주제별 우선 배치할 대표 사연 ID (비워 두면 긴 사연 순으로 자동 선택됩니다)
    featuredIdsByCategory: {
      "고마워요": [25, 180, 62, 39, 66, 94, 151, 88],
      "미안해요": [93, 164, 72, 179, 89, 16, 19, 148],
      "응원해요": [37, 112, 74, 130, 133, 137, 52, 6],
      "소중해요": [124, 117, 145, 34, 51, 3, 20, 27]
    },
    showAllButtonText: "전체 사연 보기",
    collapseButtonText: "대표 사연 32통만 보기"
  },

  // 목록 및 모달 안내 문구
  labels: {
    storiesBannerText: "우리들의 사연 보기",
    storiesHintText: "편지를 누르면 펼쳐집니다",
    resetFilterText: "대표 사연 보기",
    emptyTitle: "밤하늘에서 일치하는 편지를 찾지 못했어요",
    emptyDescription: "다른 낱말을 입력하거나 필터를 초기화해 보세요.",
    pledgeTitle: "P.S. 앞으로의 나의 다짐",
    prevButton: "이전 편지",
    nextButton: "다음 편지",
    anotherRandomButton: "다른 별 편지 뽑기",
    toPrefix: "TO."
  }
};
