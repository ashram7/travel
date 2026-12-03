// 관광지 데이터
// - wiki: 한국어 위키백과 문서 제목 (대표 이미지를 위키백과 API에서 불러옴)
// - fee: 성인 1인 기준 예상 입장료/이용료(원). 실제 요금은 방문 전 확인 필요
// - hours: 권장 체류 시간
export const REGIONS = ['서울', '부산', '제주', '경주', '강릉', '전주', '여수']

export const CATEGORIES = ['역사', '자연', '도시', '문화', '체험']

export const CATEGORY_EMOJI = {
  역사: '🏯',
  자연: '🌿',
  도시: '🏙️',
  문화: '🎨',
  체험: '🎡',
}

export const ATTRACTIONS = [
  // 서울
  { id: 'seoul-gyeongbokgung', region: '서울', name: '경복궁', wiki: '경복궁', category: '역사', fee: 3000, hours: 2, desc: '조선 왕조의 법궁. 수문장 교대식과 한복 입고 궁궐 산책이 인기입니다.', tags: ['궁궐', '한복', '야간개장'] },
  { id: 'seoul-changdeokgung', region: '서울', name: '창덕궁', wiki: '창덕궁', category: '역사', fee: 3000, hours: 2, desc: '유네스코 세계유산. 자연과 어우러진 후원(비원)이 특히 아름답습니다.', tags: ['궁궐', '세계유산', '정원'] },
  { id: 'seoul-bukchon', region: '서울', name: '북촌한옥마을', wiki: '북촌 한옥마을', category: '문화', fee: 0, hours: 1.5, desc: '경복궁과 창덕궁 사이 전통 한옥이 모여 있는 골목길 산책 코스.', tags: ['한옥', '골목', '사진'] },
  { id: 'seoul-namsan', region: '서울', name: 'N서울타워', wiki: 'N서울타워', category: '도시', fee: 26000, hours: 2, desc: '남산 정상의 랜드마크. 서울 야경과 사랑의 자물쇠로 유명합니다.', tags: ['야경', '전망대', '데이트'] },
  { id: 'seoul-lotteworldtower', region: '서울', name: '롯데월드타워', wiki: '롯데월드타워', category: '도시', fee: 31000, hours: 2, desc: '123층 국내 최고층 빌딩. 서울스카이 전망대에서 서울을 한눈에.', tags: ['전망대', '쇼핑', '야경'] },
  { id: 'seoul-gwangjang', region: '서울', name: '광장시장', wiki: '광장시장', category: '체험', fee: 0, hours: 1.5, desc: '빈대떡, 마약김밥, 육회로 유명한 100년 넘은 전통시장.', tags: ['먹거리', '시장'] },

  // 부산
  { id: 'busan-haeundae', region: '부산', name: '해운대해수욕장', wiki: '해운대해수욕장', category: '자연', fee: 0, hours: 2, desc: '부산을 대표하는 해변. 해변열차와 스카이캡슐도 함께 즐겨보세요.', tags: ['바다', '해변', '여름'] },
  { id: 'busan-gamcheon', region: '부산', name: '감천문화마을', wiki: '감천문화마을', category: '문화', fee: 0, hours: 1.5, desc: '산비탈 계단식 알록달록한 집들. 부산의 마추픽추라 불립니다.', tags: ['벽화', '사진', '골목'] },
  { id: 'busan-yonggungsa', region: '부산', name: '해동용궁사', wiki: '해동용궁사', category: '역사', fee: 0, hours: 1, desc: '바닷가 절벽 위에 세워진 보기 드문 해안 사찰.', tags: ['사찰', '바다', '일출'] },
  { id: 'busan-gwangalli', region: '부산', name: '광안리해수욕장', wiki: '광안리해수욕장', category: '도시', fee: 0, hours: 2, desc: '광안대교 야경이 펼쳐지는 해변. 주말 드론쇼가 볼거리입니다.', tags: ['야경', '바다', '카페'] },
  { id: 'busan-jagalchi', region: '부산', name: '자갈치시장', wiki: '자갈치시장', category: '체험', fee: 0, hours: 1.5, desc: '국내 최대 수산시장. 싱싱한 회와 해산물을 바로 맛볼 수 있어요.', tags: ['먹거리', '시장', '해산물'] },
  { id: 'busan-taejongdae', region: '부산', name: '태종대', wiki: '태종대', category: '자연', fee: 4000, hours: 2, desc: '기암절벽과 등대가 있는 해안 공원. 다누비 열차로 편하게 둘러보세요.', tags: ['절벽', '등대', '산책'] },

  // 제주
  { id: 'jeju-seongsan', region: '제주', name: '성산일출봉', wiki: '성산일출봉', category: '자연', fee: 5000, hours: 2, desc: '바다 위로 솟은 응회구. 정상에서 보는 일출이 장관입니다.', tags: ['일출', '세계유산', '등산'] },
  { id: 'jeju-hallasan', region: '제주', name: '한라산', wiki: '한라산', category: '자연', fee: 0, hours: 8, desc: '남한 최고봉. 성판악·관음사 코스는 탐방 예약이 필요해요.', tags: ['등산', '국립공원'] },
  { id: 'jeju-udo', region: '제주', name: '우도', wiki: '우도', category: '자연', fee: 10500, hours: 4, desc: '에메랄드빛 바다와 땅콩 아이스크림. 왕복 도항선 요금 포함.', tags: ['섬', '바다', '자전거'] },
  { id: 'jeju-manjanggul', region: '제주', name: '만장굴', wiki: '만장굴', category: '자연', fee: 4000, hours: 1, desc: '세계적 규모의 용암동굴. 여름에도 서늘해요.', tags: ['동굴', '세계유산'] },
  { id: 'jeju-hyeopjae', region: '제주', name: '협재해수욕장', wiki: '협재해수욕장', category: '자연', fee: 0, hours: 2, desc: '비양도가 보이는 투명한 옥빛 바다. 노을 명소입니다.', tags: ['바다', '노을', '해변'] },
  { id: 'jeju-cheonjiyeon', region: '제주', name: '천지연폭포', wiki: '천지연폭포', category: '자연', fee: 2000, hours: 1, desc: '서귀포 난대림 사이로 떨어지는 폭포. 야간 산책도 좋아요.', tags: ['폭포', '산책', '야간'] },

  // 경주
  { id: 'gyeongju-bulguksa', region: '경주', name: '불국사', wiki: '불국사', category: '역사', fee: 0, hours: 2, desc: '신라 불교 예술의 정수. 다보탑과 석가탑이 있는 세계유산.', tags: ['사찰', '세계유산'] },
  { id: 'gyeongju-seokguram', region: '경주', name: '석굴암', wiki: '석굴암', category: '역사', fee: 0, hours: 1, desc: '토함산 자락의 석굴 사원. 본존불의 미소를 만나보세요.', tags: ['불상', '세계유산'] },
  { id: 'gyeongju-cheomseongdae', region: '경주', name: '첨성대', wiki: '첨성대', category: '역사', fee: 0, hours: 0.5, desc: '동양에서 가장 오래된 천문대. 주변 꽃단지 산책도 즐거워요.', tags: ['신라', '꽃'] },
  { id: 'gyeongju-donggung', region: '경주', name: '동궁과 월지', wiki: '동궁과 월지', category: '역사', fee: 3000, hours: 1, desc: '연못에 비친 전각 야경이 아름다운 신라 별궁 터.', tags: ['야경', '연못'] },
  { id: 'gyeongju-daereungwon', region: '경주', name: '대릉원', wiki: '대릉원', category: '역사', fee: 0, hours: 1, desc: '거대한 신라 고분들이 모인 공원. 천마총 내부 관람 가능.', tags: ['고분', '산책', '황리단길'] },
  { id: 'gyeongju-yangdong', region: '경주', name: '양동마을', wiki: '경주 양동마을', category: '문화', fee: 4000, hours: 1.5, desc: '조선 시대 양반 마을이 그대로 남아 있는 세계유산.', tags: ['한옥', '세계유산'] },

  // 강릉
  { id: 'gangneung-gyeongpo', region: '강릉', name: '경포해변', wiki: '경포해수욕장', category: '자연', fee: 0, hours: 2, desc: '동해안 최대 해변. 경포호와 함께 둘러보기 좋아요.', tags: ['바다', '호수', '해변'] },
  { id: 'gangneung-ojukheon', region: '강릉', name: '오죽헌', wiki: '오죽헌', category: '역사', fee: 3000, hours: 1, desc: '신사임당과 율곡 이이가 태어난 곳. 검은 대나무(오죽)가 특징.', tags: ['한옥', '인물'] },
  { id: 'gangneung-jeongdongjin', region: '강릉', name: '정동진', wiki: '정동진역', category: '자연', fee: 0, hours: 1.5, desc: '바다와 가장 가까운 기차역. 해돋이 명소로 유명합니다.', tags: ['일출', '기차', '바다'] },
  { id: 'gangneung-anmok', region: '강릉', name: '안목해변 커피거리', wiki: '안목해변', category: '도시', fee: 0, hours: 1.5, desc: '바다를 바라보는 카페들이 줄지어 있는 강릉 커피의 성지.', tags: ['카페', '바다'] },
  { id: 'gangneung-seongyojang', region: '강릉', name: '선교장', wiki: '강릉 선교장', category: '역사', fee: 5000, hours: 1, desc: '300년 넘게 보존된 조선 사대부 가옥.', tags: ['한옥', '고택'] },

  // 전주
  { id: 'jeonju-hanok', region: '전주', name: '전주한옥마을', wiki: '전주 한옥마을', category: '문화', fee: 0, hours: 3, desc: '700여 채의 한옥이 모인 마을. 한복 대여와 길거리 음식이 가득.', tags: ['한옥', '한복', '먹거리'] },
  { id: 'jeonju-gyeonggijeon', region: '전주', name: '경기전', wiki: '경기전', category: '역사', fee: 3000, hours: 1, desc: '태조 이성계의 어진을 모신 곳. 대나무 숲길이 아름다워요.', tags: ['역사', '대나무'] },
  { id: 'jeonju-jeondong', region: '전주', name: '전동성당', wiki: '전동성당', category: '역사', fee: 0, hours: 0.5, desc: '호남 최초의 로마네스크 양식 성당. 사진 명소입니다.', tags: ['성당', '건축', '사진'] },
  { id: 'jeonju-omokdae', region: '전주', name: '오목대', wiki: '오목대', category: '자연', fee: 0, hours: 0.5, desc: '한옥마을 지붕 물결을 한눈에 내려다볼 수 있는 전망 포인트.', tags: ['전망', '산책'] },
  { id: 'jeonju-deokjin', region: '전주', name: '덕진공원', wiki: '덕진공원', category: '자연', fee: 0, hours: 1, desc: '여름이면 호수 가득 연꽃이 피는 전주 대표 공원. 연화교 산책이 좋아요.', tags: ['연꽃', '호수', '산책'] },
  { id: 'jeonju-jaman', region: '전주', name: '자만벽화마을', wiki: '자만벽화마을', category: '문화', fee: 0, hours: 1, desc: '한옥마을 건너편 언덕의 아기자기한 벽화 골목.', tags: ['벽화', '사진', '골목'] },

  // 여수
  { id: 'yeosu-odongdo', region: '여수', name: '오동도', wiki: '오동도', category: '자연', fee: 0, hours: 1.5, desc: '방파제로 연결된 동백섬. 봄이면 붉은 동백꽃이 장관.', tags: ['섬', '동백', '산책'] },
  { id: 'yeosu-cablecar', region: '여수', name: '여수 해상케이블카', wiki: '여수 해상케이블카', category: '체험', fee: 17000, hours: 1, desc: '바다 위를 가로지르는 케이블카. 크리스탈 캐빈도 있어요.', tags: ['케이블카', '야경'] },
  { id: 'yeosu-hyangiram', region: '여수', name: '향일암', wiki: '향일암', category: '역사', fee: 0, hours: 1.5, desc: '해를 향한 암자. 남해 일출 명소로 손꼽힙니다.', tags: ['사찰', '일출'] },
  { id: 'yeosu-dolsan', region: '여수', name: '돌산대교', wiki: '돌산대교', category: '도시', fee: 0, hours: 1, desc: '"여수 밤바다"를 대표하는 야경 명소.', tags: ['야경', '다리'] },
  { id: 'yeosu-jinnamgwan', region: '여수', name: '진남관', wiki: '여수 진남관', category: '역사', fee: 0, hours: 0.5, desc: '이순신 장군의 전라좌수영 객사. 국내 최대 규모의 단층 목조 건물.', tags: ['국보', '이순신'] },
]

export const ATTRACTION_MAP = Object.fromEntries(ATTRACTIONS.map((a) => [a.id, a]))

export const EXPENSE_CATEGORIES = [
  { id: 'transport', label: '교통', emoji: '🚆', color: '#0ea5e9' },
  { id: 'lodging', label: '숙박', emoji: '🏨', color: '#8b5cf6' },
  { id: 'food', label: '식비', emoji: '🍜', color: '#f97316' },
  { id: 'shopping', label: '쇼핑', emoji: '🛍️', color: '#ec4899' },
  { id: 'etc', label: '기타', emoji: '📦', color: '#64748b' },
]
