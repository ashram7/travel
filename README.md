# ✈️ 여행 플래너

가고 싶은 지역의 관광지를 검색하고, 날짜별로 나만의 여행 일정과 예상 경비를 계획하는 웹앱입니다.
React + Vite로 만들었고, 모든 데이터는 브라우저 LocalStorage에 저장됩니다(서버·로그인 불필요).

## 주요 기능

| 기능 | 설명 |
| --- | --- |
| 🔍 관광지 검색 | 7개 지역(서울·부산·제주·경주·강릉·전주·여수) 40곳. 지역/분류 필터와 키워드(이름·설명·태그) 검색 |
| 🖼️ 이미지 | 한국어 위키백과 API에서 대표 사진을 한 번에 모아 불러오고 7일간 캐시. 이미지가 없으면 분류별 대체 이미지 |
| ♥ 즐겨찾기 | 카드의 하트 버튼으로 저장, 즐겨찾기 탭에서 모아보기 |
| 🗓️ 일정 관리 | 여행 생성·수정·삭제, 날짜(Day)별 장소 추가, 시간·메모·비용 편집, 순서 변경, 시간순 정렬, 다른 날로 이동 |
| 💰 경비 계산 | 장소별 입장료(1인 요금 × 인원 자동 입력) + 교통·숙박·식비·쇼핑·기타 항목. 총액, 1인당, 하루 평균, 목표 예산 대비 잔액 |
| ⚙️ 설정 | 화면 테마(밝은·다크·자동), 저장된 데이터 현황, JSON 백업 내보내기/가져오기, 이미지 캐시 삭제, 전체 초기화 |
| ☰ 햄버거 메뉴 | 헤더 왼쪽 버튼으로 여는 서랍 메뉴: 전체 메뉴, 다가오는 여행, 새 여행, 지역 바로가기, 테마 전환 |
| 🎠 추천 캐러셀 | 홈의 지역별 추천 관광지를 터치 플리킹·마우스 드래그·화살표·점·키보드로 넘김 |
| 📱 반응형 | 하단 메뉴 4개(홈·검색·내 여행·설정). 모바일: 하단 탭바와 아래에서 올라오는 시트 / 데스크톱: 상단 메뉴, 다단 그리드 |
| 🎨 디자인 | 보라(#5C1680) + 노랑(#FFC926) 테마, lucide-react 선형 아이콘 |

## 실행

```bash
npm install
npm run dev       # 개발 서버 (http://localhost:5173)
npm run build     # dist/ 에 배포용 빌드
npm run preview   # 빌드 결과 미리보기
```

## GitHub Pages 배포

`.github/workflows/deploy.yml`이 포함되어 있어 `master` 브랜치에 푸시하면 자동으로 배포됩니다.

1. GitHub에 저장소를 만들고 코드를 푸시합니다.
   ```bash
   git init
   git add .
   git commit -m "여행 플래너"
   git branch -M master
   git remote add origin https://github.com/<사용자명>/<저장소명>.git
   git push -u origin master
   ```
2. 저장소 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 바꿉니다.
3. **Actions** 탭에서 워크플로가 끝나면 `https://<사용자명>.github.io/<저장소명>/`에서 열립니다.

`vite.config.js`에 `base: './'`를 지정했기 때문에 저장소 이름이 무엇이든 설정을 바꾸지 않아도 됩니다.

## 구조

```
src/
├── App.jsx                  # 4개 탭(홈·검색·내 여행·설정), 전역 상태, 모달 관리
├── index.css                # 반응형 스타일 (모바일 우선)
├── data/attractions.js      # 관광지·지역·경비 분류 데이터
├── hooks/
│   ├── useLocalStorage.js   # LocalStorage와 동기화되는 state
│   ├── useTheme.js          # 밝은/다크/자동 테마 (시스템 설정 감지)
│   └── useWikiImage.js      # 위키백과 이미지 일괄 조회 + 캐시
├── utils/helpers.js         # 날짜, 금액 형식, 경비 계산
└── components/
    ├── HomeView.jsx         # 홈: 검색 헤더, 다가오는 여행, 지역 바로가기
    ├── SettingsView.jsx     # 설정: 테마, 백업·복원, 캐시 삭제, 초기화
    ├── SideMenu.jsx         # 햄버거 서랍 메뉴
    ├── PickCarousel.jsx     # 드래그/플리킹 추천 캐러셀
    ├── icons.jsx            # 카테고리·지역·경비 아이콘 매핑, 노랑 포인트 아이콘
    ├── AttractionCard.jsx   # 관광지 카드
    ├── FilterBar.jsx        # 검색창 + 지역/분류 칩
    ├── AddToTripModal.jsx   # 카드에서 '일정에 추가'
    ├── TripForm.jsx         # 여행 생성/수정
    ├── TripList.jsx         # 여행 목록
    ├── TripDetail.jsx       # 날짜별 일정 타임라인
    ├── AttractionPicker.jsx # 일정 화면에서 관광지 고르기
    ├── ItemModal.jsx        # 일정 항목 편집/직접 입력
    └── BudgetPanel.jsx      # 경비 요약과 항목 관리
```

## LocalStorage 키

- `travel-planner:trips`: 여행 목록 (일정, 경비 포함)
- `travel-planner:favorites`: 즐겨찾기한 관광지 id 목록
- `travel-planner:image-cache:v2`: 이미지 URL 캐시
- `travel-planner:theme`: 화면 테마 (`light` | `dark` | `auto`)

관광지 데이터에서 관광지를 추가하려면 `src/data/attractions.js`의 `ATTRACTIONS` 배열에 항목을 넣으세요. `wiki` 필드에 한국어 위키백과 문서 제목을 적으면 사진이 자동으로 표시됩니다.

> 입장료는 참고용 예상 금액입니다. 방문 전에 실제 요금을 확인하세요.
