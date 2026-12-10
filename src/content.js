const content = {
  brand: '매일 운동',
  pageTitle: '매일 운동 - 운동을 잊지 않도록 매일 알림',
  navigationLabel: '주요 메뉴',
  navigation: [
    { label: '서비스 소개', href: '#about' },
    { label: '이용 방법', href: '#how-it-works' },
    { label: '자주 묻는 질문', href: '#faq' },
    { label: '운동 보상', href: '#rewards' },
  ],
  hero: {
    eyebrow: '오늘의 운동, 내일도 이어지도록',
    title: '운동할 마음이 없어도,\n알림은 매일 찾아와요',
    description:
      '하고 싶은 운동을 입력해두면 매일 알림으로 챙겨드려요. 운동을 하면 포인트 같은 보상도 받을 수 있어요.',
    action: '오픈 알림 신청하기',
    note: '아직 오픈 준비 중이에요. 조금만 기다려주세요!',
    reminder: '오늘의 운동',
    workout: '가볍게 산책하기',
    reminderTime: '오늘 오후 6:00',
  },
  about: {
    eyebrow: '그 마음, 잘 알아요',
    title: '운동해야 하는 건 알지만,\n시작할 마음이 나지 않을 때',
    description:
      '운동할 의지는 부족해도 괜찮아요. 내가 고른 운동을 잊지 않도록 매일 알림으로 챙겨드릴게요.',
    empathy: '“오늘은 꼭 해야지” 생각만 하다 하루가 다 가버린 적 있나요?',
    reassurance: '괜찮아요. 시작은 가벼운 알림 하나면 충분하니까요.',
  },
  howItWorks: {
    eyebrow: '이용 방법',
    title: '하고 싶은 운동을 정하고,\n매일 알림으로 이어가요',
    description: '원하는 운동을 입력하면 매일 알림으로 알려드려요.',
    steps: [
      {
        number: '01',
        icon: '✍️',
        title: '운동을 입력해요',
        description: '내가 하고 싶은 운동을 정해 입력해요.',
      },
      {
        number: '02',
        icon: '🔔',
        title: '매일 알림을 받아요',
        description: '입력한 운동을 꾸준히 떠올릴 수 있도록 알려드려요.',
      },
      {
        number: '03',
        icon: '🎁',
        title: '운동하고 보상을 받아요',
        description: '운동을 하면 포인트 같은 보상을 받을 수 있어요.',
      },
    ],
  },
  faq: {
    eyebrow: '자주 묻는 질문',
    title: '궁금한 점을 확인해보세요',
    items: [
      {
        question: '매일 운동은 어떤 서비스인가요?',
        answer:
          '하고 싶은 운동을 입력해두면 매일 알림으로 알려드리고, 운동을 하면 포인트 같은 보상도 받을 수 있는 서비스예요.',
      },
      {
        question: '어떤 운동을 등록할 수 있나요?',
        answer:
          '산책이나 스트레칭처럼 내가 하고 싶은 운동을 정해 입력하면 돼요. 원하는 운동을 떠올릴 수 있도록 매일 알림으로 챙겨드려요.',
      },
      {
        question: '운동 후 보상은 어떻게 받을 수 있나요?',
        answer:
          '운동을 하면 게임 포인트 같은 보상을 받을 수 있어요. 자세한 이용 방법과 보상 내용은 서비스 오픈 후 안내해드릴게요.',
      },
    ],
  },
  rewards: {
    eyebrow: '작은 성취가 모이도록',
    title: '운동한 날에는\n보상도 함께',
    description: '운동을 하면 게임 포인트 같은 보상을 받을 수 있어요.',
    highlight: '움직인 만큼 쌓이는 기분 좋은 보상',
    detail: '오늘의 운동을 완료하고, 나만의 성취를 차곡차곡 모아보세요.',
    pointsLabel: '오늘의 포인트',
    pointsValue: '+120 P',
    pointsCaption: '오늘도 한 걸음 성공!',
  },
  waitlist: {
    eyebrow: '곧 만나요',
    title: '매일 운동, 오픈 소식을\n가장 먼저 받아보세요',
    description: '이메일을 등록하고 서비스 오픈 소식을 받아보세요.',
    emailLabel: '이메일 주소',
    placeholder: 'name@example.com',
    submit: '등록하기',
    count: '이 브라우저에서 등록된 대기자: {count}명',
    error: '이메일 형식을 확인해 주세요.',
    done: '등록이 완료됐어요. 오픈 소식을 기다려주세요!',
    storageError: '등록 정보를 불러오거나 저장하지 못했어요. 잠시 후 다시 시도해 주세요.',
  },
  footer: '운동을 미루는 마음까지 응원하는 매일 운동',
}

export default content
