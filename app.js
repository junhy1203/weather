/* ==========================================================================
   Aether Weather Dashboard Controller Logic
   Architecture: Pure Vanilla JS, Event-driven, State-bound UI components
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  
  // ==========================================================================
  // 1. Data Store (Mock database for major Korean cities)
  // ==========================================================================
  const weatherData = {
    seoul: {
      name: "서울특별시",
      regionId: "seoul",
      temp: 16,
      condition: "맑음",
      icon: "sun",
      humidity: 50,
      minTemp: 12,
      maxTemp: 22,
      windSpeed: "북서풍 3.2m/s",
      dust: "18 ㎍/㎥ (좋음)",
      dustVal: 18,
      uv: "보통 (3)",
      hourly: [
        { time: "00:00", temp: 13, rain: 0, dust: 22, icon: "moon" },
        { time: "02:00", temp: 12, rain: 0, dust: 20, icon: "moon" },
        { time: "04:00", temp: 12, rain: 0, dust: 19, icon: "moon" },
        { time: "06:00", temp: 16, rain: 0, dust: 18, icon: "sun" },
        { time: "08:00", temp: 18, rain: 0, dust: 19, icon: "sun" },
        { time: "10:00", temp: 20, rain: 0, dust: 21, icon: "sun" },
        { time: "12:00", temp: 22, rain: 0, dust: 24, icon: "sun" },
        { time: "14:00", temp: 21, rain: 0, dust: 23, icon: "cloud-sun" },
        { time: "16:00", temp: 19, rain: 5, dust: 22, icon: "cloud" },
        { time: "18:00", temp: 17, rain: 15, dust: 18, icon: "cloud-rain" },
        { time: "20:00", temp: 15, rain: 40, dust: 15, icon: "cloud-rain" },
        { time: "22:00", temp: 14, rain: 10, dust: 14, icon: "cloud" }
      ],
      alerts: [
        {
          id: "alert-sl-1",
          level: "orange",
          levelText: "경고",
          title: "건조 주의보 발령",
          brief: "실내 습도 유지 및 화재 예방 특별 유의",
          detail: "서울 전역에 실효습도가 35% 이하로 내려가 건조주의보가 발령되었습니다. 산불 및 도심 화재 예방에 각별한 주의가 필요합니다.",
          guides: [
            "산림 인접지에서 쓰레기 소각 금지",
            "가정 내 전열기구 사용 후 플러그 뽑기 확인",
            "충분한 수분 섭취 및 실내 습도 40~60% 유지"
          ],
          time: "오전 05:30"
        },
        {
          id: "alert-sl-2",
          level: "blue",
          levelText: "안내",
          title: "일교차 대비 건강관리 안내",
          brief: "낮과 밤의 기온 차 10도 이상 발생",
          detail: "환절기 급격한 일교차로 인해 면역력 저하가 우려됩니다. 출퇴근길 가벼운 외투를 휴대하시어 체온 유지에 유의하시기 바랍니다.",
          guides: [
            "얇은 옷을 여러 겹 겹쳐 입어 수시로 기온에 적응",
            "외출 후 비누로 30초 이상 깨끗이 손 씻기",
            "비타민 C가 풍부한 과일 섭취"
          ],
          time: "오전 04:00"
        }
      ]
    },
    busan: {
      name: "부산광역시",
      regionId: "gyeongnam",
      temp: 17,
      condition: "흐리고 비",
      icon: "cloud-rain",
      humidity: 85,
      minTemp: 14,
      maxTemp: 19,
      windSpeed: "남동풍 6.5m/s",
      dust: "12 ㎍/㎥ (좋음)",
      dustVal: 12,
      uv: "낮음 (1)",
      hourly: [
        { time: "00:00", temp: 15, rain: 10, dust: 14, icon: "cloud" },
        { time: "02:00", temp: 15, rain: 20, dust: 13, icon: "cloud" },
        { time: "04:00", temp: 16, rain: 50, dust: 12, icon: "cloud-rain" },
        { time: "06:00", temp: 17, rain: 85, dust: 12, icon: "cloud-rain" },
        { time: "08:00", temp: 17, rain: 90, dust: 11, icon: "cloud-rain" },
        { time: "10:00", temp: 18, rain: 75, dust: 11, icon: "cloud-rain" },
        { time: "12:00", temp: 19, rain: 60, dust: 12, icon: "cloud-rain" },
        { time: "14:00", temp: 19, rain: 40, dust: 13, icon: "cloud" },
        { time: "16:00", temp: 18, rain: 20, dust: 14, icon: "cloud" },
        { time: "18:00", temp: 17, rain: 10, dust: 15, icon: "cloud-sun" },
        { time: "20:00", temp: 16, rain: 0, dust: 16, icon: "moon" },
        { time: "22:00", temp: 15, rain: 0, dust: 16, icon: "moon" }
      ],
      alerts: [
        {
          id: "alert-bs-1",
          level: "red",
          levelText: "긴급",
          title: "호우 경보 발령",
          brief: "남부 해안가 저지대 침수 대비 및 안전선 이동",
          detail: "해안 기압골 유입으로 부산 연안 지역에 시간당 30mm 이상의 강한 비가 내리고 있습니다. 배수구 점검 및 해안도로 안전 이동에 힘써주시기 바랍니다.",
          guides: [
            "하천 주변 산책로 및 저지대 주차장 즉시 대피",
            "지하차도 통행 시 침수 여부 반드시 확인 후 서행",
            "가로등, 신호등 근처 누전 및 감전 위험 구역 접근 금지"
          ],
          time: "오전 06:12"
        },
        {
          id: "alert-bs-2",
          level: "orange",
          levelText: "경고",
          title: "강풍 주의보 해안 강타",
          brief: "순간 풍속 최대 15m/s 이상의 강한 바람 주의",
          detail: "부산 영도구, 해운대구 등 해안가 중심으로 매우 강한 바람이 불고 있으니 간판, 현수막 등 낙하 위험 시설물을 사전 결박해 주시기 바랍니다.",
          guides: [
            "창문 및 베란다 샷시 단단히 고정",
            "외출 시 공사장 주변, 높은 건물 낙하물 위험 지역 피하기",
            "선박 통제 지침에 절대 준수"
          ],
          time: "오전 05:45"
        }
      ]
    },
    incheon: {
      name: "인천광역시",
      regionId: "seoul", // Map region map-binds
      temp: 15,
      condition: "구름 많음",
      icon: "cloud",
      humidity: 65,
      minTemp: 11,
      maxTemp: 20,
      windSpeed: "서풍 4.0m/s",
      dust: "35 ㎍/㎥ (보통)",
      dustVal: 35,
      uv: "보통 (3)",
      hourly: [
        { time: "00:00", temp: 12, rain: 0, dust: 40, icon: "moon" },
        { time: "02:00", temp: 12, rain: 0, dust: 38, icon: "moon" },
        { time: "04:00", temp: 11, rain: 0, dust: 36, icon: "cloud" },
        { time: "06:00", temp: 15, rain: 0, dust: 35, icon: "cloud" },
        { time: "08:00", temp: 16, rain: 0, dust: 38, icon: "cloud" },
        { time: "10:00", temp: 18, rain: 0, dust: 41, icon: "cloud-sun" },
        { time: "12:00", temp: 20, rain: 5, dust: 43, icon: "cloud-sun" },
        { time: "14:00", temp: 19, rain: 10, dust: 40, icon: "cloud" },
        { time: "16:00", temp: 17, rain: 15, dust: 35, icon: "cloud" },
        { time: "18:00", temp: 16, rain: 5, dust: 32, icon: "cloud" },
        { time: "20:00", temp: 14, rain: 0, dust: 30, icon: "moon" },
        { time: "22:00", temp: 13, rain: 0, dust: 28, icon: "moon" }
      ],
      alerts: [
        {
          id: "alert-ic-1",
          level: "orange",
          levelText: "경고",
          title: "서해 연안 짙은 안개 경보",
          brief: "가시거리 200m 미만, 선박/항공 통제 가능성",
          detail: "인천 대교, 영종 대교 부근 해무의 영향으로 시야 확보가 극도로 제한됩니다. 안개등을 켜고 안전거리를 대폭 유지해 주시기 바랍니다.",
          guides: [
            "인천국제공항 및 영종도 인근 도로 운행 시 비상등 점멸 운행",
            "소형 선박 출항 금지 및 여객선 지연 여부 실시간 확인",
            "시야가 흐린 횡단보도 이용 시 보행 안전 확보"
          ],
          time: "오전 06:00"
        }
      ]
    },
    gwangju: {
      name: "광주광역시",
      regionId: "jeonnam",
      temp: 17,
      condition: "맑음",
      icon: "sun",
      humidity: 55,
      minTemp: 13,
      maxTemp: 24,
      windSpeed: "남서풍 2.1m/s",
      dust: "20 ㎍/㎥ (좋음)",
      dustVal: 20,
      uv: "높음 (6)",
      hourly: [
        { time: "00:00", temp: 14, rain: 0, dust: 22, icon: "moon" },
        { time: "02:00", temp: 13, rain: 0, dust: 21, icon: "moon" },
        { time: "04:00", temp: 13, rain: 0, dust: 20, icon: "moon" },
        { time: "06:00", temp: 17, rain: 0, dust: 20, icon: "sun" },
        { time: "08:00", temp: 19, rain: 0, dust: 22, icon: "sun" },
        { time: "10:00", temp: 21, rain: 0, dust: 25, icon: "sun" },
        { time: "12:00", temp: 23, rain: 0, dust: 24, icon: "sun" },
        { time: "14:00", temp: 24, rain: 0, dust: 22, icon: "sun" },
        { time: "16:00", temp: 22, rain: 0, dust: 20, icon: "cloud-sun" },
        { time: "18:00", temp: 20, rain: 0, dust: 18, icon: "cloud" },
        { time: "20:00", temp: 17, rain: 0, dust: 17, icon: "moon" },
        { time: "22:00", temp: 15, rain: 0, dust: 16, icon: "moon" }
      ],
      alerts: [
        {
          id: "alert-gj-1",
          level: "blue",
          levelText: "안내",
          title: "자외선 지수 '높음' 등급 안내",
          brief: "오전 10시~오후 3시 실외 자외선 차단 권장",
          detail: "낮 기온이 상승하고 구름 없는 맑은 날씨로 인해 남부 내륙을 중심으로 높은 광화학 자외선이 유입됩니다. 선크림 및 모자 착용을 권장합니다.",
          guides: [
            "외출 30분 전 자외선 차단제 필수 도포",
            "가급적 모자나 양산, 선글라스로 신체 보호",
            "오전 11시 ~ 오후 2시 야외 작업 자제"
          ],
          time: "오전 06:15"
        }
      ]
    },
    daegu: {
      name: "대구광역시",
      regionId: "gyeongbuk",
      temp: 19,
      condition: "맑음",
      icon: "sun",
      humidity: 45,
      minTemp: 14,
      maxTemp: 26,
      windSpeed: "동풍 1.8m/s",
      dust: "45 ㎍/㎥ (보통)",
      dustVal: 45,
      uv: "매우높음 (8)",
      hourly: [
        { time: "00:00", temp: 15, rain: 0, dust: 40, icon: "moon" },
        { time: "02:00", temp: 14, rain: 0, dust: 42, icon: "moon" },
        { time: "04:00", temp: 14, rain: 0, dust: 43, icon: "moon" },
        { time: "06:00", temp: 19, rain: 0, dust: 45, icon: "sun" },
        { time: "08:00", temp: 21, rain: 0, dust: 48, icon: "sun" },
        { time: "10:00", temp: 23, rain: 0, dust: 52, icon: "sun" },
        { time: "12:00", temp: 25, rain: 0, dust: 55, icon: "sun" },
        { time: "14:00", temp: 26, rain: 0, dust: 54, icon: "sun" },
        { time: "16:00", temp: 24, rain: 0, dust: 50, icon: "sun" },
        { time: "18:00", temp: 21, rain: 0, dust: 46, icon: "cloud-sun" },
        { time: "20:00", temp: 18, rain: 0, dust: 42, icon: "moon" },
        { time: "22:00", temp: 16, rain: 0, dust: 39, icon: "moon" }
      ],
      alerts: [
        {
          id: "alert-dg-1",
          level: "orange",
          levelText: "경고",
          title: "낮 최고 기온 급상승에 따른 폭염 경고",
          brief: "한낮 최고 26°C 돌파 예견, 수분 보충 철저",
          detail: "지형적 효과 및 온난한 바람의 영향으로 대구 분지 일대의 정오 기온이 크게 오릅니다. 밀폐된 야외 비닐하우스 등 고온 다습한 곳에서의 작업을 중단해 주세요.",
          guides: [
            "야외 작업자는 매 시간당 15분 이상의 규칙적인 휴식 시간 보유",
            "카페인이나 알코올 음료 대신 보리차, 미네랄 이온 음료 섭취",
            "노약자 및 독거 어르신 안부 여부 정기 확인"
          ],
          time: "오전 06:05"
        }
      ]
    },
    jeju: {
      name: "제주특별자치도",
      regionId: "jeju",
      temp: 20,
      condition: "흐림",
      icon: "cloud",
      humidity: 70,
      minTemp: 16,
      maxTemp: 23,
      windSpeed: "남동풍 5.2m/s",
      dust: "15 ㎍/㎥ (좋음)",
      dustVal: 15,
      uv: "보통 (4)",
      hourly: [
        { time: "00:00", temp: 17, rain: 0, dust: 12, icon: "moon" },
        { time: "02:00", temp: 17, rain: 5, dust: 13, icon: "cloud" },
        { time: "04:00", temp: 16, rain: 10, dust: 14, icon: "cloud" },
        { time: "06:00", temp: 20, rain: 10, dust: 15, icon: "cloud" },
        { time: "08:00", temp: 21, rain: 15, dust: 16, icon: "cloud" },
        { time: "10:00", temp: 22, rain: 20, dust: 15, icon: "cloud" },
        { time: "12:00", temp: 23, rain: 10, dust: 15, icon: "cloud-sun" },
        { time: "14:00", temp: 22, rain: 5, dust: 14, icon: "sun" },
        { time: "16:00", temp: 21, rain: 0, dust: 13, icon: "sun" },
        { time: "18:00", temp: 19, rain: 0, dust: 12, icon: "cloud-sun" },
        { time: "20:00", temp: 18, rain: 0, dust: 12, icon: "moon" },
        { time: "22:00", temp: 17, rain: 0, dust: 11, icon: "moon" }
      ],
      alerts: [
        {
          id: "alert-jj-1",
          level: "blue",
          levelText: "안내",
          title: "남부 해안가 너울성 파도 주의",
          brief: "안전 펜스 안쪽 이동 및 갯바위 낚시 금지",
          detail: "먼 바다 기압골 유입으로 제주 남부 서귀포 해안가에 높은 너울성 파도가 밀려옵니다. 방파제나 갯바위에 서 있는 행위는 급격히 파도에 휩쓸릴 수 있으니 통제에 적극 응해 주십시오.",
          guides: [
            "방파제 테트라포드 도보 이동 금지",
            "조수 썰물 시간 전 안전 대피 확보",
            "지정 안전 해수욕장 외 다이빙 및 물놀이 절대 엄금"
          ],
          time: "오전 05:00"
        }
      ]
    }
  };

  // Live Community Posts Initial Data Array
  let communityPosts = [
    {
      id: "post-1",
      city: "seoul",
      tag: "맑음",
      title: "오늘 아침 기상청 보도 16도라더니 진짜 선선해요!",
      excerpt: "바람막이 하나 걸치고 나왔는데 딱이네요. 오후에는 22도까지 올라간다고 하니 다들 외투 얇은거 하나 챙기셔요~",
      author: "아침형인간",
      time: "15분 전",
      likes: 8,
      commentsCount: 3,
      comments: [
        { name: "출근러", content: "진짜 오늘 날씨 대박이에요! 구름 한 점 없네요.", time: "12분 전" },
        { name: "날씨요정", content: "바람막이 꿀팁 감사합니다. 저도 들고 나옴요!", time: "10분 전" },
        { name: "커피한잔", content: "대구는 벌써 더우려고 하네요... 부럽습니다.", time: "8분 전" }
      ]
    },
    {
      id: "post-2",
      city: "busan",
      tag: "비/눈",
      title: "부산 실시간 폭우 내리네요;; 세차 왜했지ㅠ",
      excerpt: "영도 부근에 볼일 있어서 내려왔는데 양동이로 붓는 수준으로 비 옵니다. 시야 거의 가려지니까 안전 운전 필수에요.",
      author: "휠스핀",
      time: "32분 전",
      likes: 12,
      commentsCount: 2,
      comments: [
        { name: "갈매기파워", content: "와... 영도는 지금 바람도 엄청나다고 하던데 조심하세요.", time: "25분 전" },
        { name: "세차장주인", content: "눈물의 추천 하나 드리고 갑니다... 힘내세요.", time: "20분 전" }
      ]
    },
    {
      id: "post-3",
      city: "daegu",
      tag: "맑음",
      title: "대구 대프리카 시작인가요? 선풍기 꺼냈습니다.",
      excerpt: "오전 6시 기온이 벌써 19도네요. 한낮에는 26도까지 가는데 이게 5월 날씨가 맞나요? 여름 옷 미리 빨아두길 다행..",
      author: "더위사냥꾼",
      time: "48분 전",
      likes: 6,
      commentsCount: 1,
      comments: [
        { name: "열대야", content: "진짜 대구 기온은 과학이네요. 낮에 밖에 나가지 말아야겠어요.", time: "30분 전" }
      ]
    },
    {
      id: "post-4",
      city: "incheon",
      tag: "바람",
      title: "서해 안개로 영종대교 거북이 운행 중입니다.",
      excerpt: "가시거리 거의 안 나오네요. 비상등 키고 전부 시속 40키로로 달리고 있습니다. 출근하시는 분들 참고하셔요.",
      author: "안개속으로",
      time: "1시간 전",
      likes: 15,
      commentsCount: 4,
      comments: [
        { name: "공항리무진", content: "영종 부근 안개 조언 정말 감사합니다! 출근 시간 늘려 잡아야겠네요.", time: "50분 전" },
        { name: "안전제일", content: "안개 낀 대교는 급제동 절대 주의해야 합니다. 모두 방어운전 하세요!", time: "45분 전" }
      ]
    }
  ];

  // ==========================================================================
  // 2. DOM Caching & Application State
  // ==========================================================================
  let currentCity = "seoul";
  let activeTab = "weather"; // weather, rain, dust

  // DOM Elements Cached
  const liveClockEl = document.getElementById("live-clock");
  const citySearchEl = document.getElementById("city-search");
  const suggestionsBoxEl = document.getElementById("search-suggestions");
  const quickCityBtns = document.querySelectorAll(".quick-city-selector .city-btn");
  const mapRegionPaths = document.querySelectorAll(".region-path");
  const mapTooltipEl = document.getElementById("map-tooltip");
  // Map Layers carousel slider state definitions
  const sliderLayers = [
    { id: "cloud", label: "구름 레이어", icon: "cloud", layerEl: document.getElementById("overlay-cloud-layer"), checked: true },
    { id: "wind", label: "바람 레이어", icon: "wind", layerEl: document.getElementById("overlay-wind-layer"), checked: false },
    { id: "dust", label: "미세먼지 레이어", icon: "info", layerEl: document.getElementById("overlay-dust-layer"), checked: false },
    { id: "typhoon", label: "태풍 경보", icon: "hurricane", layerEl: document.getElementById("overlay-typhoon-layer"), checked: false },
    { id: "lightning", label: "번개 관측", icon: "zap", layerEl: document.getElementById("overlay-lightning-layer"), checked: true },
    { id: "uv", label: "자외선 지수", icon: "sun", layerEl: document.getElementById("overlay-uv-layer"), checked: false }
  ];
  let activeLayerIdx = 0;

  const viewTabs = document.querySelectorAll(".view-tab");
  const currentCityNameEl = document.getElementById("current-city-name");
  const currentConditionEl = document.getElementById("current-condition");
  const mainWeatherIconEl = document.getElementById("main-weather-icon");
  const currentTempEl = document.getElementById("current-temp-val");
  const currentHumidityEl = document.getElementById("current-humidity-val");
  const metricTempRangeEl = document.getElementById("metric-temp-range");
  const metricWindEl = document.getElementById("metric-wind");
  const metricDustEl = document.getElementById("metric-dust");
  const metricUvEl = document.getElementById("metric-uv");

  // Chart Elements
  const chartTitleEl = document.getElementById("chart-title");
  const chartIconEl = document.getElementById("chart-icon");
  const svgChart = document.getElementById("svg-trend-chart");
  const chartCurvePath = document.getElementById("chart-curve-path");
  const chartAreaPath = document.getElementById("chart-area-path");
  const chartDataNodesGroup = document.getElementById("chart-data-nodes");
  const chartHoverLine = document.getElementById("chart-hover-line");
  const chartHoverDot = document.getElementById("chart-hover-dot");
  const chartTooltipEl = document.getElementById("chart-tooltip");

  // Carousel Elements
  const carouselTrack = document.getElementById("forecast-track");
  const carouselPrevBtn = document.getElementById("carousel-prev");
  const carouselNextBtn = document.getElementById("carousel-next-btn");

  // Alert Feed Elements
  const alertsFeedEl = document.getElementById("alerts-feed");

  // Community Elements
  const communityGridEl = document.getElementById("community-posts-grid");
  const openWriteModalBtn = document.getElementById("open-write-modal-btn");
  const writeModalOverlay = document.getElementById("write-modal");
  const closeWriteModalBtn = document.getElementById("close-modal-btn");
  const cancelWriteModalBtn = document.getElementById("cancel-modal-btn");
  const newPostForm = document.getElementById("new-post-form");

  // Comment Modal Elements
  const commentsModalOverlay = document.getElementById("comments-modal");
  const closeCommentModalBtn = document.getElementById("close-comment-modal-btn");
  const commentPostPreviewEl = document.getElementById("comment-post-preview");
  const commentsListBox = document.getElementById("comments-list-box");
  const newCommentInput = document.getElementById("new-comment-input");
  const submitCommentBtn = document.getElementById("submit-comment-btn");
  let currentCommentPostId = null;

  // ==========================================================================
  // 3. System Initialization
  // ==========================================================================
  
  // A. Live clock tick
  function startLiveClock() {
    function tick() {
      const now = new Date();
      // Lock target date to 2026-05-27 as in sketch or dynamically current date, keeping user metadata year/date
      const currentYear = now.getFullYear();
      const currentMonth = String(now.getMonth() + 1).padStart(2, "0");
      const currentDate = String(now.getDate()).padStart(2, "0");
      
      let hours = now.getHours();
      const ampm = hours >= 12 ? "오후" : "오전";
      hours = hours % 12;
      hours = hours ? hours : 12; // hour 0 is 12
      const minutes = String(now.getMinutes()).padStart(2, "0");
      const seconds = String(now.getSeconds()).padStart(2, "0");
      
      liveClockEl.textContent = `${currentYear}년 ${currentMonth}월 ${currentDate}일 ${ampm} ${String(hours).padStart(2, "0")}:${minutes}:${seconds}`;
    }
    tick();
    setInterval(tick, 1000);
  }
  startLiveClock();

  // B. Icon Loader helper (using Lucide icons CDN)
  function renderLucideIcons() {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  // C. Map region binding setup
  function setupMapInteractions() {
    mapRegionPaths.forEach(path => {
      // Hover event to trigger glassmorphic tooltip
      path.addEventListener("mouseenter", (e) => {
        const regionId = path.getAttribute("data-region");
        // find a matched key in weatherData
        const matchedCityKey = Object.keys(weatherData).find(key => weatherData[key].regionId === regionId) || "seoul";
        const matchedData = weatherData[matchedCityKey];
        
        mapTooltipEl.querySelector(".tooltip-title").textContent = matchedData.name;
        mapTooltipEl.querySelector(".temp").textContent = `${matchedData.temp}°C`;
        mapTooltipEl.querySelector(".condition").textContent = matchedData.condition;
        mapTooltipEl.querySelector(".tooltip-extra").textContent = `습도: ${matchedData.humidity}% | 미세먼지: ${matchedData.dust.split(" ")[1]}`;
        
        mapTooltipEl.classList.add("visible");
      });
      
      path.addEventListener("mousemove", (e) => {
        // Calculate offset positioning inside map box
        const mapContainerRect = path.closest(".map-container").getBoundingClientRect();
        const tooltipX = e.clientX - mapContainerRect.left;
        const tooltipY = e.clientY - mapContainerRect.top - 12;
        
        mapTooltipEl.style.left = `${tooltipX}px`;
        mapTooltipEl.style.top = `${tooltipY}px`;
      });
      
      path.addEventListener("mouseleave", () => {
        mapTooltipEl.classList.remove("visible");
      });
      
      path.addEventListener("click", () => {
        const regionId = path.getAttribute("data-region");
        // Find which city uses this regionId
        const matchedCityKey = Object.keys(weatherData).find(key => weatherData[key].regionId === regionId);
        if (matchedCityKey) {
          changeCity(matchedCityKey);
        }
      });
    });

    // Setup Map Overlay Slider Navigation Controls
    const prevLayerBtn = document.getElementById("layer-prev-btn");
    const nextLayerBtn = document.getElementById("layer-next-btn");
    const sliderCheckbox = document.getElementById("slider-toggle-checkbox");

    function updateLayerSliderUI() {
      const activeLayer = sliderLayers[activeLayerIdx];
      const sliderLabel = document.getElementById("slider-layer-label");

      let iconName = activeLayer.icon;
      if (iconName === "hurricane") iconName = "wind";
      
      sliderLabel.innerHTML = `<i data-lucide="${iconName}" class="mini-icon"></i> ${activeLayer.label}`;
      sliderCheckbox.checked = activeLayer.checked;
      
      renderLucideIcons();
    }

    function setLayerChecked(idx, isChecked) {
      sliderLayers[idx].checked = isChecked;
      const layerEl = sliderLayers[idx].layerEl;
      if (layerEl) {
        if (isChecked) {
          layerEl.classList.remove("hidden");
        } else {
          layerEl.classList.add("hidden");
        }
      }
    }

    prevLayerBtn.addEventListener("click", () => {
      activeLayerIdx = (activeLayerIdx - 1 + sliderLayers.length) % sliderLayers.length;
      updateLayerSliderUI();
    });

    nextLayerBtn.addEventListener("click", () => {
      activeLayerIdx = (activeLayerIdx + 1) % sliderLayers.length;
      updateLayerSliderUI();
    });

    sliderCheckbox.addEventListener("change", () => {
      setLayerChecked(activeLayerIdx, sliderCheckbox.checked);
    });

    // Initialize all map overlays default visibility state
    sliderLayers.forEach((layer, idx) => {
      setLayerChecked(idx, layer.checked);
    });

    updateLayerSliderUI();
  }
  setupMapInteractions();

  // D. Quick selector click bindings
  quickCityBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const city = btn.getAttribute("data-city");
      changeCity(city);
    });
  });

  // E. Tabs control
  viewTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      viewTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      activeTab = tab.getAttribute("data-tab");
      
      updateChartTheme();
      renderSVGGraph(currentCity, activeTab);
    });
  });

  // ==========================================================================
  // 4. Core Core UI Update Functions
  // ==========================================================================

  // City change dispatcher
  function changeCity(cityId) {
    if (!weatherData[cityId]) return;
    currentCity = cityId;

    // Update Quick Selectors
    quickCityBtns.forEach(btn => {
      if (btn.getAttribute("data-city") === cityId) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });

    // Update SVG map selected styling
    const regionId = weatherData[cityId].regionId;
    mapRegionPaths.forEach(path => {
      if (path.getAttribute("data-region") === regionId) {
        path.classList.add("active");
      } else {
        path.classList.remove("active");
      }
    });

    // Sync input box placeholder/val
    citySearchEl.value = weatherData[cityId].name;

    // Trigger full UI redraws
    renderCurrentStatus(cityId);
    renderSVGGraph(cityId, activeTab);
    renderHourlyCarousel(cityId);
    renderAlertFeed(cityId);
    renderCommunityPosts();
  }

  // Clothes advice and emoticons helpers
  function getClothesAdvice(temp) {
    if (temp >= 24) {
      return `오늘 기온은 ${temp}°C로 더운 편이네요! 반팔티, 얇은 셔츠, 시원한 반바지를 입으시면 딱 좋겠습니다. ☀️`;
    } else if (temp >= 19) {
      return `오늘 기온은 ${temp}°C로 아주 선선하고 기분 좋네요. 얇은 가디건이나 긴팔 티셔츠를 매치해 보세요! 🧥`;
    } else if (temp >= 15) {
      return `오늘 기온은 ${temp}°C네요! 자켓, 면바지, 가디건을 걸치고 나가시면 적당히 선선하고 쾌적합니다. 🧥`;
    } else if (temp >= 11) {
      return `오늘 기온은 ${temp}°C로 제법 쌀쌀해요. 가벼운 코트나 야상을 입어 추위에 대비하세요. 🧣`;
    } else if (temp >= 6) {
      return `오늘 기온은 ${temp}°C로 꽤 춥습니다. 가죽 자켓, 울 코트, 니트를 꼭 챙겨 든든하게 단장하세요. ❄️`;
    } else {
      return `오늘 기온은 ${temp}°C로 강추위가 기승입니다! 두꺼운 패딩, 목도리, 따뜻한 장갑을 꼭 두르고 나가세요! 🥶`;
    }
  }

  function getCharacterAvatar(temp) {
    if (temp >= 24) return "🕶️";
    if (temp >= 17) return "🧑‍💼";
    if (temp >= 12) return "🧥";
    if (temp >= 6) return "🧣";
    return "🥶";
  }

  function getWeatherEmoticon(condition) {
    if (condition.includes("맑음")) return "☀️";
    if (condition.includes("비")) return "🌧️";
    if (condition.includes("눈")) return "❄️";
    if (condition.includes("구름")) return "⛅";
    if (condition.includes("흐림")) return "☁️";
    return "☀️";
  }

  // Dynamic Weather-reactive Body Theme updater
  function updateBodyTheme(condition, icon) {
    // Clear all existing theme classes from body
    document.body.classList.remove("theme-sunny", "theme-rainy", "theme-cloudy", "theme-night");
    
    if (icon === "moon") {
      document.body.classList.add("theme-night");
    } else if (condition.includes("비") || condition.includes("소나기")) {
      document.body.classList.add("theme-rainy");
    } else if (condition.includes("맑음") || condition.includes("화창")) {
      document.body.classList.add("theme-sunny");
    } else if (condition.includes("흐림") || condition.includes("구름")) {
      document.body.classList.add("theme-cloudy");
    } else {
      // Fallback default
      document.body.classList.add("theme-sunny");
    }
  }

  // A. Redraw Main Temperature / Metrics card
  function renderCurrentStatus(cityId) {
    const data = weatherData[cityId];
    
    // Apply dynamic body themes in real-time
    updateBodyTheme(data.condition, data.icon);

    currentCityNameEl.innerHTML = `${data.name} <span>현재 날씨</span>`;
    currentConditionEl.textContent = `현재 날씨... ${data.condition}`;
    currentTempEl.textContent = data.temp;
    currentHumidityEl.textContent = `${data.humidity}%`;
    
    metricTempRangeEl.textContent = `${data.minTemp}°C / ${data.maxTemp}°C`;
    metricWindEl.textContent = data.windSpeed;
    metricDustEl.textContent = data.dust;
    metricUvEl.textContent = data.uv;

    // Swap condition icon based on weather icon state
    let iconName = "sun";
    if (data.icon === "cloud") iconName = "cloud";
    else if (data.icon === "cloud-rain") iconName = "cloud-rain";
    else if (data.icon === "cloud-sun") iconName = "cloud-sun";
    else if (data.icon === "moon") iconName = "moon";

    mainWeatherIconEl.setAttribute("data-lucide", iconName);
    
    // Animate large icon entry
    mainWeatherIconEl.style.transform = "scale(0.8) rotate(-15deg)";
    mainWeatherIconEl.style.opacity = "0.3";
    setTimeout(() => {
      mainWeatherIconEl.style.transition = "transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.8s ease";
      mainWeatherIconEl.style.transform = "scale(1) rotate(0deg)";
      mainWeatherIconEl.style.opacity = "1";
    }, 50);

    // Update Graph Watermark Overlay dynamically
    const wEmoticonEl = document.getElementById("watermark-emoticon");
    const wTempEl = document.getElementById("watermark-temp");
    if (wEmoticonEl && wTempEl) {
      wEmoticonEl.textContent = getWeatherEmoticon(data.condition);
      wTempEl.textContent = `${data.temp}°C`;
    }

    // Update Weather Coordinator Advice Speech Bubble & Avatar
    const recEl = document.getElementById("clothes-recommendation");
    const avatarEl = document.getElementById("character-avatar");
    if (recEl && avatarEl) {
      recEl.textContent = getClothesAdvice(data.temp);
      avatarEl.querySelector(".avatar-icon").textContent = getCharacterAvatar(data.temp);
      
      // Temporarily expand the speech bubble to draw immediate attention
      recEl.classList.add("active");
      setTimeout(() => {
        recEl.classList.remove("active");
      }, 5000);
    }

    renderLucideIcons();
  }

  // B. SVG Graph Dynamic Gradient Theme update
  function updateChartTheme() {
    const areaGlowGrad = document.getElementById("chart-area-gradient");
    const lineGlowGrad = document.getElementById("chart-line-gradient");
    
    if (activeTab === "weather") {
      chartTitleEl.textContent = "오늘의 기온 변화 추이 (24시간)";
      chartIconEl.setAttribute("data-lucide", "trending-up");
      chartIconEl.className = "card-icon orange";
      
      areaGlowGrad.innerHTML = `
        <stop offset="0%" stop-color="#FF8C00" stop-opacity="0.35" />
        <stop offset="100%" stop-color="#FF8C00" stop-opacity="0.0" />
      `;
      lineGlowGrad.innerHTML = `
        <stop offset="0%" stop-color="#FF8C00" />
        <stop offset="50%" stop-color="#FF5E62" />
        <stop offset="100%" stop-color="#FF8C00" />
      `;
    } else if (activeTab === "rain") {
      chartTitleEl.textContent = "시간대별 예상 강수량 추이 (24시간)";
      chartIconEl.setAttribute("data-lucide", "droplets");
      chartIconEl.className = "card-icon blue";
      
      areaGlowGrad.innerHTML = `
        <stop offset="0%" stop-color="#00C9FF" stop-opacity="0.35" />
        <stop offset="100%" stop-color="#00C9FF" stop-opacity="0.0" />
      `;
      lineGlowGrad.innerHTML = `
        <stop offset="0%" stop-color="#00C9FF" />
        <stop offset="50%" stop-color="#92FE9D" />
        <stop offset="100%" stop-color="#00C9FF" />
      `;
    } else if (activeTab === "dust") {
      chartTitleEl.textContent = "시간대별 미세먼지(PM10) 농도 변화";
      chartIconEl.setAttribute("data-lucide", "wind");
      chartIconEl.className = "card-icon green";
      
      areaGlowGrad.innerHTML = `
        <stop offset="0%" stop-color="#8E2DE2" stop-opacity="0.35" />
        <stop offset="100%" stop-color="#8E2DE2" stop-opacity="0.0" />
      `;
      lineGlowGrad.innerHTML = `
        <stop offset="0%" stop-color="#8E2DE2" />
        <stop offset="50%" stop-color="#4A00E0" />
        <stop offset="100%" stop-color="#8E2DE2" />
      `;
    }
    renderLucideIcons();
  }

  // C. Core Graph Rendering Logic using Bezier curves math
  function renderSVGGraph(cityId, tabId) {
    const data = weatherData[cityId];
    const points = data.hourly;
    
    // Find min and max value in data range to automatically scale Y-axis bounds
    let values = [];
    if (tabId === "weather") {
      values = points.map(p => p.temp);
      document.getElementById("y-label-1").textContent = "30°C";
      document.getElementById("y-label-2").textContent = "20°C";
      document.getElementById("y-label-3").textContent = "10°C";
      document.getElementById("y-label-4").textContent = "0°C";
    } else if (tabId === "rain") {
      values = points.map(p => p.rain);
      document.getElementById("y-label-1").textContent = "100%";
      document.getElementById("y-label-2").textContent = "50%";
      document.getElementById("y-label-3").textContent = "20%";
      document.getElementById("y-label-4").textContent = "0%";
    } else if (tabId === "dust") {
      values = points.map(p => p.dust);
      document.getElementById("y-label-1").textContent = "80 ㎍";
      document.getElementById("y-label-2").textContent = "50 ㎍";
      document.getElementById("y-label-3").textContent = "30 ㎍";
      document.getElementById("y-label-4").textContent = "0 ㎍";
    }

    const minVal = Math.min(...values, 0);
    const maxVal = Math.max(...values, tabId === "weather" ? 30 : tabId === "rain" ? 100 : 80);
    const valRange = maxVal - minVal || 1;

    // SVG coordinates setup
    const graphWidth = 560; // from X=70 to X=630
    const graphHeight = 150; // from Y=40 to Y=190
    const xOffset = 70;
    const yOffset = 40;

    // Generate Cartesian XY points arrays
    const xyPoints = points.map((p, idx) => {
      const x = xOffset + (idx / (points.length - 1)) * graphWidth;
      const val = tabId === "weather" ? p.temp : tabId === "rain" ? p.rain : p.dust;
      // Invert Y coordinate since SVG Y grows downwards
      const y = yOffset + graphHeight - ((val - minVal) / valRange) * graphHeight;
      return { x, y, data: p, val };
    });

    // Make smooth cubic bezier curve paths
    function getBezierCurveDString(arr) {
      if (arr.length === 0) return "";
      let d = `M ${arr[0].x} ${arr[0].y}`;
      
      for (let i = 0; i < arr.length - 1; i++) {
        const p0 = arr[i];
        const p1 = arr[i + 1];
        
        // Control points offsets
        const cpX1 = p0.x + (p1.x - p0.x) / 2;
        const cpY1 = p0.y;
        const cpX2 = p0.x + (p1.x - p0.x) / 2;
        const cpY2 = p1.y;
        
        d += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${p1.x} ${p1.y}`;
      }
      return d;
    }

    const lineD = getBezierCurveDString(xyPoints);
    chartCurvePath.setAttribute("d", lineD);

    // Make gradient area fill path by dropping lines down to Y=190 baseline
    const firstPoint = xyPoints[0];
    const lastPoint = xyPoints[xyPoints.length - 1];
    const areaD = `${lineD} L ${lastPoint.x} 190 L ${firstPoint.x} 190 Z`;
    chartAreaPath.setAttribute("d", areaD);

    // Draw active hover dots/circle layers
    chartDataNodesGroup.innerHTML = "";
    xyPoints.forEach((pt, idx) => {
      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      circle.setAttribute("cx", pt.x);
      circle.setAttribute("cy", pt.y);
      circle.setAttribute("r", 4);
      circle.setAttribute("class", "chart-data-node");
      circle.style.fill = "#fff";
      circle.style.stroke = activeTab === "weather" ? "#FF5E62" : activeTab === "rain" ? "#00C9FF" : "#8E2DE2";
      circle.style.strokeWidth = "2px";
      circle.style.cursor = "pointer";
      circle.style.transition = "transform 0.2s";
      
      chartDataNodesGroup.appendChild(circle);
    });

    // Graph mouse tracking for the interactive guide overlay
    svgChart.onmousemove = (e) => {
      const svgRect = svgChart.getBoundingClientRect();
      const clientX = e.clientX - svgRect.left;
      
      // Calculate active X point index mapping
      const rawX = (clientX / svgRect.width) * 700; // Map back to 700 viewBox coordinates
      
      // Keep boundaries inside graph line area
      if (rawX < xOffset || rawX > xOffset + graphWidth) {
        hideGraphGuide();
        return;
      }

      // Find closest X index
      let closestIdx = 0;
      let minDiff = Infinity;
      xyPoints.forEach((pt, index) => {
        const diff = Math.abs(pt.x - rawX);
        if (diff < minDiff) {
          minDiff = diff;
          closestIdx = index;
        }
      });

      const matchedPoint = xyPoints[closestIdx];
      
      // Show Vertical Line and hovering circle anchor
      chartHoverLine.setAttribute("x1", matchedPoint.x);
      chartHoverLine.setAttribute("x2", matchedPoint.x);
      chartHoverLine.classList.remove("hidden");

      chartHoverDot.setAttribute("cx", matchedPoint.x);
      chartHoverDot.setAttribute("cy", matchedPoint.y);
      chartHoverDot.setAttribute("stroke", activeTab === "weather" ? "#FF5E62" : activeTab === "rain" ? "#00C9FF" : "#8E2DE2");
      chartHoverDot.classList.remove("hidden");

      // Floating Chart Tooltip positioning inside container
      const tooltipX = (matchedPoint.x / 700) * svgRect.width;
      const tooltipY = (matchedPoint.y / 240) * svgRect.height;
      
      chartTooltipEl.style.left = `${tooltipX}px`;
      chartTooltipEl.style.top = `${tooltipY}px`;
      
      chartTooltipEl.querySelector(".time").textContent = `오늘 ${matchedPoint.data.time}`;
      
      let unitSuffix = "°C";
      if (tabId === "rain") unitSuffix = "% 강수";
      else if (tabId === "dust") unitSuffix = " ㎍/㎥";
      
      chartTooltipEl.querySelector(".value").textContent = `${matchedPoint.val}${unitSuffix}`;
      chartTooltipEl.classList.remove("hidden");
    };

    svgChart.onmouseleave = () => {
      hideGraphGuide();
    };

    function hideGraphGuide() {
      chartHoverLine.classList.add("hidden");
      chartHoverDot.classList.add("hidden");
      chartTooltipEl.classList.add("hidden");
    }
  }

  // D. Render Hourly Carousel cards
  function renderHourlyCarousel(cityId) {
    const data = weatherData[cityId];
    carouselTrack.innerHTML = "";

    data.hourly.forEach(hour => {
      const card = document.createElement("div");
      card.className = "hourly-card";
      
      // Active highlight for closest hour or current clock (e.g. 06:00 as default in sketch)
      if (hour.time === "06:00") {
        card.classList.add("active");
      }

      let iconName = "sun";
      if (hour.icon === "moon") iconName = "moon";
      else if (hour.icon === "cloud-sun") iconName = "cloud-sun";
      else if (hour.icon === "cloud") iconName = "cloud";
      else if (hour.icon === "cloud-rain") iconName = "cloud-rain";

      card.innerHTML = `
        <span class="time">${hour.time}</span>
        <i data-lucide="${iconName}" class="hourly-icon"></i>
        <span class="temp">${hour.temp}°</span>
      `;

      carouselTrack.appendChild(card);
    });

    renderLucideIcons();
    resetCarouselScroll();
  }

  // Carousel Scrolling Navigation Logic
  let scrollPosition = 0;
  function resetCarouselScroll() {
    scrollPosition = 0;
    carouselTrack.style.transform = `translateX(0px)`;
  }

  carouselPrevBtn.addEventListener("click", () => {
    const viewportWidth = document.getElementById("forecast-viewport").clientWidth;
    scrollPosition = Math.min(scrollPosition + 120, 0);
    carouselTrack.style.transform = `translateX(${scrollPosition}px)`;
  });

  carouselNextBtn.addEventListener("click", () => {
    const viewportWidth = document.getElementById("forecast-viewport").clientWidth;
    const trackWidth = carouselTrack.scrollWidth;
    const maxScroll = -(trackWidth - viewportWidth);
    scrollPosition = Math.max(scrollPosition - 120, maxScroll - 10);
    carouselTrack.style.transform = `translateX(${scrollPosition}px)`;
  });

  // E. Redraw Emergency Safety Alerts Feed
  function renderAlertFeed(cityId) {
    const alerts = weatherData[cityId].alerts;
    alertsFeedEl.innerHTML = "";

    if (alerts.length === 0) {
      alertsFeedEl.innerHTML = `
        <div style="text-align: center; color: hsl(var(--text-muted)); padding: 40px 10px; font-size: 0.85rem;">
          <i data-lucide="check-circle" style="width: 28px; height: 28px; color: #2ecc71; margin-bottom: 8px; opacity: 0.7;"></i>
          <div>현재 발령된 기상 특보나 안전 문자가 없습니다. 안전하고 평온한 하루 보내세요!</div>
        </div>
      `;
      renderLucideIcons();
      return;
    }

    alerts.forEach((alert) => {
      const card = document.createElement("div");
      card.className = "alert-card-item";
      card.setAttribute("data-alert-id", alert.id);

      let colorClass = "blue";
      if (alert.level === "red") colorClass = "red";
      else if (alert.level === "orange") colorClass = "orange";

      let guideItemsHtml = alert.guides.map(guide => `<li class="alert-guide-item">${guide}</li>`).join("");

      card.innerHTML = `
        <div class="alert-card-header">
          <div class="alert-tag-group">
            <span class="alert-tag ${colorClass}">${alert.levelText}</span>
            <span class="alert-beacon"></span>
          </div>
          <span class="time">${alert.time}</span>
        </div>
        <div class="alert-title">${alert.title}</div>
        <div class="alert-body-brief">${alert.brief}</div>
        
        <!-- Accordion slide down guide block -->
        <div class="alert-expand-content">
          <div class="alert-detail-text">${alert.detail}</div>
          <div class="alert-guide-list">
            <div class="alert-guide-title">
              <i data-lucide="shield-alert" style="width: 14px; height: 14px; color: hsl(var(--accent-orange));"></i>
              시민 안전 행동 지침
            </div>
            <ul>
              ${guideItemsHtml}
            </ul>
          </div>
        </div>
        
        <div class="alert-card-header" style="margin-top: 10px; padding-top: 8px; border-top: 1px dashed rgba(255,255,255,0.03);">
          <span style="font-size: 0.72rem; color: hsl(var(--text-muted)); font-weight: 500;">상세 행동 요령 보기</span>
          <i data-lucide="chevron-down" class="alert-chevron"></i>
        </div>
      `;

      // Accordion expanded toggle listener
      card.addEventListener("click", (e) => {
        // Prevent trigger loop if clicked elements inside guides
        if (e.target.closest(".alert-expand-content")) return;
        
        const isExpanded = card.classList.contains("expanded");
        // Collapse all others first for clean accordions layout
        document.querySelectorAll(".alert-card-item").forEach(item => item.classList.remove("expanded"));
        
        if (!isExpanded) {
          card.classList.add("expanded");
        }
      });

      alertsFeedEl.appendChild(card);
    });

    renderLucideIcons();
  }

  // F. Render 4 Community cards
  function renderCommunityPosts() {
    communityGridEl.innerHTML = "";
    
    // Sort array by time/ID so recently added posts show first
    const postsToRender = [...communityPosts].reverse().slice(0, 4);

    postsToRender.forEach(post => {
      const card = document.createElement("div");
      card.className = "community-post-card";
      card.setAttribute("data-post-id", post.id);

      let tagClass = "";
      if (post.tag === "맑음") tagClass = "tag-sunny";
      else if (post.tag === "비/눈") tagClass = "tag-rainy";
      else if (post.tag === "바람") tagClass = "tag-windy";

      card.innerHTML = `
        <div class="post-card-top">
          <div class="post-card-meta">
            <span class="post-tag-badge ${tagClass}">#${post.tag}</span>
            <span class="post-time">${post.time}</span>
          </div>
          <div class="post-title">${post.title}</div>
          <div class="post-excerpt">${post.excerpt}</div>
        </div>
        
        <div class="post-card-bottom">
          <span class="post-author">@${post.author}</span>
          <div class="post-interactions">
            <button class="interaction-btn like-btn" onclick="event.stopPropagation();">
              <i data-lucide="thumbs-up"></i>
              <span class="likes-count">${post.likes}</span>
            </button>
            <button class="interaction-btn comment-btn" onclick="event.stopPropagation();">
              <i data-lucide="message-circle"></i>
              <span>${post.commentsCount}</span>
            </button>
          </div>
        </div>
      `;

      // Likes button click event mapping
      const likeBtn = card.querySelector(".like-btn");
      likeBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        
        // Find matching post index
        const index = communityPosts.findIndex(p => p.id === post.id);
        if (index !== -1) {
          const isLiked = likeBtn.classList.contains("liked");
          if (!isLiked) {
            communityPosts[index].likes += 1;
            likeBtn.classList.add("liked");
            
            // Heart particle burst effect
            triggerHeartBurst(e.clientX, e.clientY);
          } else {
            communityPosts[index].likes -= 1;
            likeBtn.classList.remove("liked");
          }
          likeBtn.querySelector(".likes-count").textContent = communityPosts[index].likes;
        }
      });

      // Comment button click opens overlay listing comments
      const commentBtn = card.querySelector(".comment-btn");
      const openCommentModal = () => {
        openCommentsOverlay(post.id);
      };
      commentBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openCommentModal();
      });
      card.addEventListener("click", openCommentModal);

      communityGridEl.appendChild(card);
    });

    renderLucideIcons();
  }

  // Heart particle burst creation helper
  function triggerHeartBurst(x, y) {
    const particleCount = 6;
    for (let i = 0; i < particleCount; i++) {
      const heart = document.createElement("span");
      heart.className = "like-particle-burst";
      heart.innerHTML = "❤";
      
      // Calculate random trajectories
      const angle = Math.random() * Math.PI * 2;
      const distance = 40 + Math.random() * 50;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance - 30; // Float upwards a bit
      
      heart.style.left = `${x}px`;
      heart.style.top = `${y}px`;
      heart.style.setProperty("--tx", `${tx}px`);
      heart.style.setProperty("--ty", `${ty}px`);
      
      document.body.appendChild(heart);
      
      // Clean garbage nodes
      setTimeout(() => {
        heart.remove();
      }, 800);
    }
  }

  // ==========================================================================
  // 5. Interactive Modals Management
  // ==========================================================================
  
  // A. Create Post Modal
  openWriteModalBtn.addEventListener("click", () => {
    writeModalOverlay.classList.remove("hidden");
  });

  function closeWriteModal() {
    writeModalOverlay.classList.add("hidden");
    newPostForm.reset();
  }
  closeWriteModalBtn.addEventListener("click", closeWriteModal);
  cancelWriteModalBtn.addEventListener("click", closeWriteModal);

  newPostForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("post-title").value;
    const author = document.getElementById("post-author").value;
    const tag = document.getElementById("post-tag").value;
    const content = document.getElementById("post-content").value;

    const newPost = {
      id: `post-${Date.now()}`,
      city: currentCity,
      tag: tag,
      title: title,
      excerpt: content,
      author: author,
      time: "방금 전",
      likes: 0,
      commentsCount: 0,
      comments: []
    };

    // Add to local state array
    communityPosts.push(newPost);
    closeWriteModal();
    renderCommunityPosts();
  });

  // B. Comments Viewer Modal
  function openCommentsOverlay(postId) {
    const post = communityPosts.find(p => p.id === postId);
    if (!post) return;
    
    currentCommentPostId = postId;
    
    commentPostPreviewEl.innerHTML = `
      <span class="author-badge">@${post.author}님의 이야기 (${post.time})</span>
      <div class="body-text" style="font-weight: 600; margin-bottom: 8px;">${post.title}</div>
      <div class="body-text">${post.excerpt}</div>
    `;

    document.getElementById("comment-modal-title").textContent = `댓글 (${post.comments.length}개)`;
    renderCommentsList(post);
    
    commentsModalOverlay.classList.remove("hidden");
  }

  function renderCommentsList(post) {
    commentsListBox.innerHTML = "";
    
    if (post.comments.length === 0) {
      commentsListBox.innerHTML = `
        <div style="text-align: center; color: hsl(var(--text-muted)); font-size: 0.8rem; padding: 24px 0;">
          첫 번째 소중한 댓글을 남겨보세요!
        </div>
      `;
      return;
    }

    post.comments.forEach(comment => {
      const el = document.createElement("div");
      el.className = "comment-item";
      el.innerHTML = `
        <div class="comment-item-header">
          <span class="name">@${comment.name}</span>
          <span class="time">${comment.time}</span>
        </div>
        <div class="comment-body">${comment.content}</div>
      `;
      commentsListBox.appendChild(el);
    });
  }

  function closeCommentsModal() {
    commentsModalOverlay.classList.add("hidden");
    newCommentInput.value = "";
    currentCommentPostId = null;
  }
  closeCommentModalBtn.addEventListener("click", closeCommentsModal);

  // Submit comments logic
  function postNewComment() {
    const text = newCommentInput.value.trim();
    if (!text || !currentCommentPostId) return;

    const postIndex = communityPosts.findIndex(p => p.id === currentCommentPostId);
    if (postIndex !== -1) {
      const commentObj = {
        name: "손님",
        content: text,
        time: "방금 전"
      };

      communityPosts[postIndex].comments.push(commentObj);
      communityPosts[postIndex].commentsCount += 1;

      newCommentInput.value = "";
      renderCommentsList(communityPosts[postIndex]);
      document.getElementById("comment-modal-title").textContent = `댓글 (${communityPosts[postIndex].comments.length}개)`;
      
      // Update behind community card numbers list
      renderCommunityPosts();
    }
  }

  submitCommentBtn.addEventListener("click", postNewComment);
  newCommentInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      postNewComment();
    }
  });

  // ==========================================================================
  // 6. City Search Box Auto-Complete & Filter Suggestions
  // ==========================================================================
  
  citySearchEl.addEventListener("input", (e) => {
    const query = e.target.value.trim().toLowerCase();
    
    if (!query) {
      suggestionsBoxEl.style.display = "none";
      return;
    }

    // Filter cities matching search
    const matches = Object.keys(weatherData).filter(key => {
      const name = weatherData[key].name.toLowerCase();
      const pinyin = key.toLowerCase();
      return name.includes(query) || pinyin.includes(query) || key.includes(query);
    });

    suggestionsBoxEl.innerHTML = "";

    if (matches.length === 0) {
      suggestionsBoxEl.innerHTML = `
        <div style="padding: 12px 16px; font-size: 0.8rem; color: hsl(var(--text-muted)); text-align: center;">
          일치하는 도시가 없습니다.
        </div>
      `;
      suggestionsBoxEl.style.display = "block";
      return;
    }

    matches.forEach(matchKey => {
      const data = weatherData[matchKey];
      const div = document.createElement("div");
      div.className = "suggestion-item";
      div.innerHTML = `
        <span>${data.name}</span>
        <span class="province">${matchKey.toUpperCase()}</span>
      `;
      
      div.addEventListener("click", () => {
        changeCity(matchKey);
        suggestionsBoxEl.style.display = "none";
      });

      suggestionsBoxEl.appendChild(div);
    });

    suggestionsBoxEl.style.display = "block";
  });

  // Close suggestions if clicked outside
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-box")) {
      suggestionsBoxEl.style.display = "none";
    }
  });

  // Keyboard Navigation inside suggests
  citySearchEl.addEventListener("focus", () => {
    if (citySearchEl.value.trim()) {
      suggestionsBoxEl.style.display = "block";
    }
  });

  // Initialize display defaults
  changeCity("seoul");

});
