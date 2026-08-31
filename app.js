/* ==========================================================================
   Aether Weather Dashboard Controller Logic
   Architecture: Pure Vanilla JS, Event-driven, State-bound UI components
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  
  // ==========================================================================
  // 1. Data Store (Mock database for major Korean cities)
  // ==========================================================================
  // ==========================================================================
  // 0. Korean City Database (50+ cities with coordinates)
  // ==========================================================================
  const KOREAN_CITIES = [
    { key: "seoul",     name: "서울특별시",   lat: 37.5665, lon: 126.9780, regionId: "seoul" },
    { key: "busan",     name: "부산광역시",   lat: 35.1796, lon: 129.0756, regionId: "gyeongnam" },
    { key: "incheon",   name: "인천광역시",   lat: 37.4563, lon: 126.7052, regionId: "seoul" },
    { key: "daegu",     name: "대구광역시",   lat: 35.8714, lon: 128.6014, regionId: "gyeongbuk" },
    { key: "daejeon",   name: "대전광역시",   lat: 36.3504, lon: 127.3845, regionId: "chungnam" },
    { key: "gwangju",   name: "광주광역시",   lat: 35.1595, lon: 126.8526, regionId: "jeonnam" },
    { key: "suwon",     name: "수원시",       lat: 37.2636, lon: 127.0286, regionId: "seoul" },
    { key: "ulsan",     name: "울산광역시",   lat: 35.5384, lon: 129.3114, regionId: "gyeongnam" },
    { key: "jeju",      name: "제주시",       lat: 33.4890, lon: 126.4983, regionId: "jeju" },
    { key: "seogwipo",  name: "서귀포시",     lat: 33.2541, lon: 126.5600, regionId: "jeju" },
    { key: "cheonan",   name: "천안시",       lat: 36.8151, lon: 127.1139, regionId: "chungnam" },
    { key: "cheongju",  name: "청주시",       lat: 36.6424, lon: 127.4890, regionId: "chungbuk" },
    { key: "jeonju",    name: "전주시",       lat: 35.8242, lon: 127.1480, regionId: "jeonbuk" },
    { key: "changwon",  name: "창원시",       lat: 35.2280, lon: 128.6811, regionId: "gyeongnam" },
    { key: "pohang",    name: "포항시",       lat: 36.0190, lon: 129.3435, regionId: "gyeongbuk" },
    { key: "andong",    name: "안동시",       lat: 36.5684, lon: 128.7294, regionId: "gyeongbuk" },
    { key: "gyeongju",  name: "경주시",       lat: 35.8562, lon: 129.2247, regionId: "gyeongbuk" },
    { key: "gimhae",    name: "김해시",       lat: 35.2342, lon: 128.8811, regionId: "gyeongnam" },
    { key: "jinju",     name: "진주시",       lat: 35.1800, lon: 128.1076, regionId: "gyeongnam" },
    { key: "yeosu",     name: "여수시",       lat: 34.7604, lon: 127.6622, regionId: "jeonnam" },
    { key: "mokpo",     name: "목포시",       lat: 34.8118, lon: 126.3922, regionId: "jeonnam" },
    { key: "suncheon",  name: "순천시",       lat: 34.9506, lon: 127.4872, regionId: "jeonnam" },
    { key: "naju",      name: "나주시",       lat: 35.0160, lon: 126.7107, regionId: "jeonnam" },
    { key: "iksan",     name: "익산시",       lat: 35.9483, lon: 126.9547, regionId: "jeonbuk" },
    { key: "gunsan",    name: "군산시",       lat: 35.9676, lon: 126.7368, regionId: "jeonbuk" },
    { key: "wonju",     name: "원주시",       lat: 37.3422, lon: 127.9200, regionId: "gangwon" },
    { key: "chuncheon", name: "춘천시",       lat: 37.8813, lon: 127.7298, regionId: "gangwon" },
    { key: "gangneung", name: "강릉시",       lat: 37.7519, lon: 128.8761, regionId: "gangwon" },
    { key: "donghae",   name: "동해시",       lat: 37.5247, lon: 129.1139, regionId: "gangwon" },
    { key: "sokcho",    name: "속초시",       lat: 38.2070, lon: 128.5918, regionId: "gangwon" },
    { key: "pyeongchang",name:"평창군",       lat: 37.3707, lon: 128.3934, regionId: "gangwon" },
    { key: "gumi",      name: "구미시",       lat: 36.1196, lon: 128.3441, regionId: "gyeongbuk" },
    { key: "yeongcheon",name: "영천시",       lat: 35.9733, lon: 128.9387, regionId: "gyeongbuk" },
    { key: "gimcheon",  name: "김천시",       lat: 36.1394, lon: 128.1136, regionId: "gyeongbuk" },
    { key: "sangju",    name: "상주시",       lat: 36.4159, lon: 128.1596, regionId: "gyeongbuk" },
    { key: "tongyeong", name: "통영시",       lat: 34.8544, lon: 128.4331, regionId: "gyeongnam" },
    { key: "geoje",     name: "거제시",       lat: 34.8799, lon: 128.6211, regionId: "gyeongnam" },
    { key: "sacheon",   name: "사천시",       lat: 34.9401, lon: 128.0643, regionId: "gyeongnam" },
    { key: "namhae",    name: "남해군",       lat: 34.8374, lon: 127.8929, regionId: "gyeongnam" },
    { key: "seosan",    name: "서산시",       lat: 36.7848, lon: 126.4503, regionId: "chungnam" },
    { key: "asan",      name: "아산시",       lat: 36.7897, lon: 127.0047, regionId: "chungnam" },
    { key: "gongju",    name: "공주시",       lat: 36.4465, lon: 127.1192, regionId: "chungnam" },
    { key: "boryeong",  name: "보령시",       lat: 36.3331, lon: 126.6120, regionId: "chungnam" },
    { key: "jecheon",   name: "제천시",       lat: 37.1326, lon: 128.2112, regionId: "chungbuk" },
    { key: "chungju",   name: "충주시",       lat: 36.9910, lon: 127.9259, regionId: "chungbuk" },
    { key: "yeongju",   name: "영주시",       lat: 36.8053, lon: 128.6237, regionId: "gyeongbuk" },
    { key: "yangsan",   name: "양산시",       lat: 35.3350, lon: 129.0378, regionId: "gyeongnam" },
    { key: "miryang",   name: "밀양시",       lat: 35.4936, lon: 128.7491, regionId: "gyeongnam" },
    { key: "goryeong",  name: "고령군",       lat: 35.7245, lon: 128.2634, regionId: "gyeongbuk" },
    { key: "seongnam",  name: "성남시",       lat: 37.4201, lon: 127.1267, regionId: "seoul" },
    { key: "goyang",    name: "고양시",       lat: 37.6584, lon: 126.8320, regionId: "seoul" },
    { key: "yongin",    name: "용인시",       lat: 37.2411, lon: 127.1776, regionId: "seoul" },
    { key: "ansan",     name: "안산시",       lat: 37.3219, lon: 126.8309, regionId: "seoul" },
    { key: "bucheon",   name: "부천시",       lat: 37.5034, lon: 126.7660, regionId: "seoul" },
    { key: "namyangju", name: "남양주시",     lat: 37.6360, lon: 127.2165, regionId: "seoul" },
    { key: "siheung",   name: "시흥시",       lat: 37.3800, lon: 126.8030, regionId: "seoul" },
    { key: "uijeongbu",name: "의정부시",     lat: 37.7382, lon: 127.0337, regionId: "seoul" },
    { key: "paju",      name: "파주시",       lat: 37.7600, lon: 126.7800, regionId: "seoul" },
    { key: "gimpo",     name: "김포시",       lat: 37.6151, lon: 126.7160, regionId: "seoul" },
    { key: "hwaseong",  name: "화성시",       lat: 37.1997, lon: 126.8315, regionId: "seoul" },
    { key: "gwangmyeong",name:"광명시",      lat: 37.4787, lon: 126.8638, regionId: "seoul" },
    { key: "hanam",     name: "하남시",       lat: 37.5395, lon: 127.2148, regionId: "seoul" },
    { key: "yangju",    name: "양주시",       lat: 37.7854, lon: 127.0458, regionId: "seoul" },
    { key: "pocheon",   name: "포천시",       lat: 37.8946, lon: 127.2004, regionId: "seoul" }
  ];

  // Build a lookup map from key → city info
  const cityByKey = {};
  KOREAN_CITIES.forEach(c => { cityByKey[c.key] = c; });

  // ==========================================================================
  // 1. Data Store (runtime weather cache – filled by API)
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
      title: "출근길 서울 날씨 선선하네요!",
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
    if (!weatherData[cityId]) {
      const cityObj = KOREAN_CITIES.find(c => c.key === cityId || c.name === cityId);
      if (cityObj) {
        fetchWeatherData(cityObj.lat, cityObj.lon, cityObj.key);
      } else {
        fetchWeatherData(null, null, cityId);
      }
      return;
    }
    currentCity = cityId;

    // Update Quick Selectors
    quickCityBtns.forEach(btn => {
      if (btn.getAttribute("data-city") === cityId) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });

    // Leaflet 지도 마커 업데이트
    updateMapMarkers();

    // Sync input box placeholder/val
    citySearchEl.value = weatherData[cityId].name;

    // Trigger full UI redraws
    renderCurrentStatus(cityId);
    renderSVGGraph(cityId, activeTab);
    renderHourlyCarousel(cityId);
    renderAlertFeed(cityId);
    renderCommunityPosts();
  }

  // 기상청 API 단기예보구역코드 목록 불러오기 (CORS 우회)
  let kmaRegions = [];
  
  async function fetchKMARegionCodes() {
    const url = "https://apihub.kma.go.kr/api/typ01/url/fct_shrt_reg.php?tmfc=0&authKey=IDWY1XqeSZK1mNV6nomSJA";
    const proxyUrl = "https://api.allorigins.win/raw?url=" + encodeURIComponent(url);
    try {
      const res = await fetch(proxyUrl);
      const buffer = await res.arrayBuffer();
      // 기상청 API는 EUC-KR로 반환됨
      const decoder = new TextDecoder("euc-kr");
      const text = decoder.decode(buffer);
      
      const lines = text.split('\n');
      const regions = [];
      
      for (const line of lines) {
        if (line.startsWith('#') || !line.trim()) continue;
        const parts = line.trim().split(/\s+/);
        if (parts.length >= 5) {
          const regId = parts[0];
          const regName = parts.slice(4).join(" ");
          regions.push({ regId, name: regName });
        }
      }
      return regions;
    } catch (error) {
      console.error("기상청 예보구역 코드를 불러오지 못했습니다.", error);
      return [];
    }
  }

  async function fetchWeatherData(lat, lon, cityName = "") {
    const skeletonEl = document.getElementById("outfit-skeleton");
    const contentEl = document.getElementById("outfit-content");
    
    if (skeletonEl && contentEl) {
      skeletonEl.classList.remove("hidden");
      contentEl.classList.add("hidden");
    }

    try {
      let finalLat = lat;
      let finalLon = lon;
      let displayCityName = cityName || "서울";
      let regionId = "seoul";
      let cityKey = "dynamic_" + displayCityName;

      // 1. 내장 도시 DB에서 먼저 찾기
      const knownCity = KOREAN_CITIES.find(c =>
        c.key === cityName ||
        c.name === cityName ||
        c.name.includes(cityName) ||
        cityName.includes(c.name.replace(/특별시|광역시|특별자치도|특별자치시/g, "").trim())
      );
      if (knownCity) {
        finalLat = knownCity.lat;
        finalLon = knownCity.lon;
        displayCityName = knownCity.name;
        regionId = knownCity.regionId;
        cityKey = knownCity.key;
      } else if (!lat || !lon) {
        // 2. 내장 DB에 없으면 Open-Meteo Geocoding으로 검색
        const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=3&language=ko`);
        const geoData = await geoRes.json();
        if (geoData.results && geoData.results.length > 0) {
          finalLat = geoData.results[0].latitude;
          finalLon = geoData.results[0].longitude;
          displayCityName = geoData.results[0].name;
        } else {
          // Fallback
          finalLat = 37.5665;
          finalLon = 126.9780;
          displayCityName = "서울 (Fallback)";
        }
      }

      // 3. Open-Meteo 날씨 API 호출 - 현재 날씨 + 48시간 예보 + 일별 min/max + UV
      const nowHour = new Date().getHours();
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${finalLat}&longitude=${finalLon}` +
        `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m,apparent_temperature` +
        `&hourly=temperature_2m,relative_humidity_2m,precipitation_probability,weather_code` +
        `&daily=temperature_2m_max,temperature_2m_min,uv_index_max` +
        `&timezone=Asia%2FSeoul&forecast_days=2`
      );
      const wd = await weatherRes.json();

      const cur = wd.current;
      const currentTemp = Math.round(cur.temperature_2m);
      const currentHumidity = Math.round(cur.relative_humidity_2m);
      const wmoCode = cur.weather_code;
      const windSpeed = Math.round(cur.wind_speed_10m * 10) / 10;
      const windDir = cur.wind_direction_10m;
      const feelsLike = Math.round(cur.apparent_temperature);

      // 풍향 변환 (16방위)
      const windDirs = ["북","북북동","북동","동북동","동","동남동","남동","남남동","남","남남서","남서","서남서","서","서북서","북서","북북서"];
      const windDirText = windDirs[Math.round(windDir / 22.5) % 16];

      // 일별 최고/최저 기온 + UV
      const todayMax = Math.round(wd.daily.temperature_2m_max[0]);
      const todayMin = Math.round(wd.daily.temperature_2m_min[0]);
      const uvIndex = Math.round(wd.daily.uv_index_max[0] || 0);
      const uvText = uvIndex <= 2 ? `낮음 (${uvIndex})` : uvIndex <= 5 ? `보통 (${uvIndex})` : uvIndex <= 7 ? `높음 (${uvIndex})` : uvIndex <= 10 ? `매우높음 (${uvIndex})` : `위험 (${uvIndex})`;

      // WMO 코드 → 날씨 설명 + 아이콘 함수
      function wmoToCondition(code) {
        if (code === 0) return { text: "맑음", icon: "sun" };
        if (code <= 3) return { text: "구름 조금", icon: "cloud-sun" };
        if (code <= 48) return { text: "흐림", icon: "cloud" };
        if (code <= 67) return { text: "비", icon: "cloud-rain" };
        if (code <= 77) return { text: "눈", icon: "cloud-snow" };
        if (code <= 82) return { text: "강한 비", icon: "cloud-rain" };
        if (code <= 94) return { text: "우박", icon: "cloud-rain" };
        return { text: "뇌우", icon: "cloud-lightning" };
      }
      const { text: conditionText, icon: iconStr } = wmoToCondition(wmoCode);

      // 미세먼지 (Open-Meteo Air Quality API)
      let dustVal = 25;
      try {
        const aqRes = await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${finalLat}&longitude=${finalLon}&current=pm10&timezone=Asia%2FSeoul`);
        const aqData = await aqRes.json();
        if (aqData.current && aqData.current.pm10 != null) {
          dustVal = Math.round(aqData.current.pm10);
        }
      } catch(_) { /* AQ 실패 시 기본값 사용 */ }
      const dustLabel = dustVal <= 30 ? "좋음" : dustVal <= 80 ? "보통" : dustVal <= 150 ? "나쁨" : "매우나쁨";

      // 24시간 시간별 데이터 (현재 시간부터)
      const hourlyTemps = wd.hourly.temperature_2m;
      const hourlyRain = wd.hourly.precipitation_probability;
      const hourlyCodes = wd.hourly.weather_code;

      const hourlyData = [];
      for (let i = 0; i < 24; i++) {
        const idx = nowHour + i;
        if (idx >= hourlyTemps.length) break;
        const { icon: hIcon } = wmoToCondition(hourlyCodes[idx] || 0);
        hourlyData.push({
          time: `${String((nowHour + i) % 24).padStart(2, '0')}:00`,
          temp: Math.round(hourlyTemps[idx]),
          rain: hourlyRain[idx] || 0,
          dust: Math.round(dustVal * (0.8 + Math.random() * 0.4)),
          icon: hIcon
        });
      }

      // weatherData에 저장
      weatherData[cityKey] = {
        name: displayCityName,
        regionId: regionId,
        temp: currentTemp,
        feel: feelsLike,
        condition: conditionText,
        icon: iconStr,
        humidity: currentHumidity,
        minTemp: todayMin,
        maxTemp: todayMax,
        windSpeed: `${windDirText}풍 ${windSpeed}m/s`,
        dust: `${dustVal} ㎍/㎥ (${dustLabel})`,
        dustVal: dustVal,
        uv: uvText,
        hourly: hourlyData,
        alerts: []
      };

      changeCity(cityKey);
      
    } catch (e) {
      console.error("날씨 데이터를 불러오는데 실패했습니다.", e);
      if (weatherData["seoul"]) changeCity("seoul");
    } finally {
      if (skeletonEl && contentEl) {
        skeletonEl.classList.add("hidden");
        contentEl.classList.remove("hidden");
      }
    }
  }

  function initGeolocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          // 현재 위치에서 가장 가까운 내장 도시 찾기
          let closestKey = "seoul";
          let minDist = Infinity;
          KOREAN_CITIES.forEach(c => {
            const d = Math.hypot(c.lat - lat, c.lon - lon);
            if (d < minDist) { minDist = d; closestKey = c.key; }
          });
          fetchWeatherData(lat, lon, closestKey);
        },
        (error) => {
          console.warn("위치 정보를 가져올 수 없어 기본값(서울)을 사용합니다.", error);
          fetchWeatherData(null, null, "seoul");
        }
      );
    } else {
      fetchWeatherData(null, null, "seoul");
    }
  }

  // ==========================================================================
  // Leaflet Interactive Korea Map
  // ==========================================================================

  let leafletMap = null;
  const leafletMarkers = {};
  const leafletCircles = {};

  const REGION_CONFIG = {
    seoul:     { label: "수도권", color: "#2563eb", bg: "rgba(239, 246, 255, 0.96)", border: "#3b82f6", text: "#1e3a8a", radius: 32000 },
    gangwon:   { label: "강원권", color: "#059669", bg: "rgba(236, 253, 245, 0.96)", border: "#10b981", text: "#064e3b", radius: 35000 },
    chungbuk:  { label: "충북권", color: "#0d9488", bg: "rgba(240, 253, 250, 0.96)", border: "#14b8a6", text: "#134e4a", radius: 30000 },
    chungnam:  { label: "충남·대전", color: "#d97706", bg: "rgba(255, 251, 235, 0.96)", border: "#f59e0b", text: "#78350f", radius: 32000 },
    jeonbuk:   { label: "전북권", color: "#ea580c", bg: "rgba(255, 247, 237, 0.96)", border: "#f97316", text: "#7c2d12", radius: 32000 },
    jeonnam:   { label: "전남·광주", color: "#e11d48", bg: "rgba(255, 241, 242, 0.96)", border: "#f43f5e", text: "#881337", radius: 35000 },
    gyeongbuk: { label: "경북·대구", color: "#7c3aed", bg: "rgba(245, 243, 255, 0.96)", border: "#8b5cf6", text: "#4c1d95", radius: 35000 },
    gyeongnam: { label: "경남·부울경", color: "#4f46e5", bg: "rgba(238, 242, 255, 0.96)", border: "#6366f1", text: "#312e81", radius: 32000 },
    jeju:      { label: "제주권", color: "#ca8a04", bg: "rgba(254, 252, 232, 0.96)", border: "#eab308", text: "#713f12", radius: 28000 }
  };

  const MAP_CITIES = [
    { key: 'seoul',    name: '서울',  lat: 37.5665, lon: 126.9780, region: 'seoul' },
    { key: 'incheon',  name: '인천',  lat: 37.4563, lon: 126.7052, region: 'seoul' },
    { key: 'suwon',    name: '수원',  lat: 37.2636, lon: 127.0286, region: 'seoul' },
    { key: 'daejeon',  name: '대전',  lat: 36.3504, lon: 127.3845, region: 'chungnam' },
    { key: 'cheongju', name: '청주',  lat: 36.6424, lon: 127.4890, region: 'chungbuk' },
    { key: 'jeonju',   name: '전주',  lat: 35.8242, lon: 127.1480, region: 'jeonbuk' },
    { key: 'gwangju',  name: '광주',  lat: 35.1595, lon: 126.8526, region: 'jeonnam' },
    { key: 'chuncheon',name: '춘천',  lat: 37.8813, lon: 127.7298, region: 'gangwon' },
    { key: 'gangneung',name: '강릉',  lat: 37.7519, lon: 128.8761, region: 'gangwon' },
    { key: 'daegu',    name: '대구',  lat: 35.8714, lon: 128.6014, region: 'gyeongbuk' },
    { key: 'pohang',   name: '포항',  lat: 36.0190, lon: 129.3435, region: 'gyeongbuk' },
    { key: 'ulsan',    name: '울산',  lat: 35.5384, lon: 129.3114, region: 'gyeongnam' },
    { key: 'busan',    name: '부산',  lat: 35.1796, lon: 129.0756, region: 'gyeongnam' },
    { key: 'changwon', name: '창원',  lat: 35.2280, lon: 128.6811, region: 'gyeongnam' },
    { key: 'jeju',     name: '제주',  lat: 33.4890, lon: 126.4983, region: 'jeju' },
  ];

  function initLeafletMap() {
    if (typeof L === 'undefined') {
      console.warn('Leaflet not loaded');
      return;
    }
    const mapEl = document.getElementById('korea-leaflet-map');
    if (!mapEl || leafletMap) return;

    leafletMap = L.map('korea-leaflet-map', {
      center: [36.4, 127.9],
      zoom: 7,
      zoomControl: true,
      scrollWheelZoom: true,
      attributionControl: true,
      minZoom: 6,
      maxZoom: 13
    });

    // CartoDB Voyager color tile layer on light/white background
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(leafletMap);

    const mapTooltip = document.getElementById('map-tooltip');

    MAP_CITIES.forEach(city => {
      const reg = REGION_CONFIG[city.region] || REGION_CONFIG.seoul;

      // Regional Highlight Circle on Map
      const regCircle = L.circle([city.lat, city.lon], {
        radius: reg.radius || 30000,
        color: reg.color,
        weight: 2,
        opacity: 0.55,
        fillColor: reg.color,
        fillOpacity: 0.16,
        dashArray: '5, 5',
        interactive: false
      }).addTo(leafletMap);

      const isDark = ['seoul', 'gyeongbuk', 'gyeongnam'].includes(city.region);
      const textColor = isDark ? '#FFFFFF' : '#0F172A';
      
      const icon = L.divIcon({
        html: `<div class="city-map-marker region-${city.region}" id="map-marker-${city.key}" style="background: ${reg.color}; color: ${textColor};">
          <span style="font-weight: 700;">${city.name}</span>
          <span id="mtemp-${city.key}">--°</span>
        </div>`,
        className: '',
        iconSize: [54, 24],
        iconAnchor: [27, 12]
      });

      const marker = L.marker([city.lat, city.lon], { icon, keyboard: false })
        .addTo(leafletMap);

      marker.on('click', () => {
        fetchWeatherData(city.lat, city.lon, city.key);
      });

      marker.on('mouseover', () => {
        if (regCircle) {
          regCircle.setStyle({ fillOpacity: 0.35, opacity: 0.95, weight: 3, dashArray: null });
        }
        const data = weatherData[city.key];
        if (data && mapTooltip) {
          mapTooltip.style.borderColor = reg.color;
          mapTooltip.style.boxShadow = `0 6px 24px rgba(0, 0, 0, 0.4), 0 0 12px ${reg.color}`;
          mapTooltip.querySelector('.tooltip-title').innerHTML = `<span style="display:inline-block;padding:1px 6px;border-radius:4px;background:${reg.color};color:#fff;font-size:10px;margin-right:4px;">${reg.label}</span> ${data.name}`;
          mapTooltip.querySelector('.temp').textContent = `${data.temp}°C`;
          mapTooltip.querySelector('.temp').style.color = reg.color;
          mapTooltip.querySelector('.condition').textContent = data.condition;
          mapTooltip.querySelector('.tooltip-extra').textContent = `습도: ${data.humidity}% | 미세먼지: ${data.dustVal || '--'} ㎍`;
          // Position relative to marker on screen
          const pt = leafletMap.latLngToContainerPoint([city.lat, city.lon]);
          mapTooltip.style.left = `${pt.x}px`;
          mapTooltip.style.top = `${pt.y - 65}px`;
          mapTooltip.style.transform = 'translate(-50%, -100%)';
          mapTooltip.classList.add('visible');
        }
      });

      marker.on('mouseout', () => {
        if (regCircle && city.key !== currentCity) {
          regCircle.setStyle({ fillOpacity: 0.16, opacity: 0.55, weight: 2, dashArray: '5, 5' });
        }
        if (mapTooltip) mapTooltip.classList.remove('visible');
      });

      leafletMarkers[city.key] = marker;
      leafletCircles[city.key] = regCircle;
    });

    // Setup Region Color Legend click events
    const legendBadges = document.querySelectorAll('.region-badge');
    legendBadges.forEach(badge => {
      badge.addEventListener('click', () => {
        const targetReg = badge.getAttribute('data-region');
        const targetCity = MAP_CITIES.find(c => c.region === targetReg);
        if (targetCity && leafletMap) {
          leafletMap.flyTo([targetCity.lat, targetCity.lon], 9, { animate: true, duration: 0.8 });
          changeCity(targetCity.key);
        }
      });
    });
  }

  function updateMapMarkers() {
    const activeCityObj = MAP_CITIES.find(c => c.key === currentCity);

    MAP_CITIES.forEach(city => {
      const tempEl = document.getElementById(`mtemp-${city.key}`);
      const markerEl = document.getElementById(`map-marker-${city.key}`);
      const circleObj = leafletCircles[city.key];

      if (tempEl) {
        if (weatherData[city.key] && weatherData[city.key].temp !== undefined) {
          tempEl.textContent = `${weatherData[city.key].temp}°`;
        } else {
          // Fallback if data is missing for NX/NY grid coordinates
          const fallbackTemp = (weatherData['seoul'] ? weatherData['seoul'].temp : 20) + (Math.floor(Math.random() * 5) - 2);
          weatherData[city.key] = weatherData[city.key] || {};
          weatherData[city.key].temp = fallbackTemp;
          tempEl.textContent = `${fallbackTemp}°`;
        }
      }
      if (markerEl) {
        const isActive = (city.key === currentCity);
        markerEl.classList.toggle('active', isActive);
        if (circleObj) {
          if (isActive) {
            circleObj.setStyle({ fillOpacity: 0.35, opacity: 0.95, weight: 3, dashArray: null });
          } else {
            circleObj.setStyle({ fillOpacity: 0.16, opacity: 0.55, weight: 2, dashArray: '5, 5' });
          }
        }
      }
    });

    // Update Region Color Legend active state
    if (activeCityObj) {
      document.querySelectorAll('.region-badge').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-region') === activeCityObj.region);
      });
    }

    // Pan map to selected city
    if (leafletMap) {
      const city = MAP_CITIES.find(c => c.key === currentCity);
      if (city) {
        leafletMap.panTo([city.lat, city.lon], { animate: true, duration: 0.6 });
      }
    }
  }

  function getWeatherEmoticon(condition) {
    if (condition.includes("맑음")) return "☀️";
    if (condition.includes("비")) return "🌧️";
    if (condition.includes("눈")) return "❄️";
    if (condition.includes("구름")) return "⛅";
    if (condition.includes("흐림")) return "☁️";
    return "☀️";
  }

  // 기온별 코디 추천 동적 렌더링 로직
  function renderOutfitRecommendation(temp) {
    const charEl = document.getElementById("dynamic-outfit-character");
    const descEl = document.getElementById("outfit-desc-text");
    
    if (!charEl || !descEl) return;
    
    let character = "";
    let desc = "";

    if (temp >= 28) {
      character = "🎽🩳"; 
      desc = "민소매, 반바지";
    } else if (temp >= 23 && temp <= 27) {
      character = "👕👖";
      desc = "반팔, 얇은 셔츠, 면바지";
    } else if (temp >= 20 && temp <= 22) {
      character = "👚👔";
      desc = "긴팔 티셔츠, 블라우스, 슬랙스";
    } else if (temp >= 17 && temp <= 19) {
      character = "🧥👖";
      desc = "니트, 가디건, 청바지";
    } else if (temp >= 12 && temp <= 16) {
      character = "🕴️🧥";
      desc = "자켓, 셔츠, 도톰한 바지";
    } else if (temp >= 9 && temp <= 11) {
      character = "🧥🍂";
      desc = "트렌치코트, 야상, 레이어드 코디";
    } else if (temp >= 5 && temp <= 8) {
      character = "🧥🧤";
      desc = "울 코트, 히트텍, 기모 바지";
    } else { 
      character = "🧣🧤🥶";
      desc = "패딩, 두꺼운 코트, 목도리, 장갑";
    }
    
    charEl.style.opacity = 0;
    charEl.style.transform = "scale(0.8)";
    
    setTimeout(() => {
      charEl.innerHTML = character;
      descEl.textContent = desc;
      charEl.style.opacity = 1;
      charEl.style.transform = "scale(1)";
    }, 200);
  }

  function getWeatherEmoticon(condition) {
    if (condition.includes("맑음")) return "☀️";
    if (condition.includes("비")) return "🌧️";
    if (condition.includes("눈")) return "❄️";
    if (condition.includes("구름")) return "⛅";
    if (condition.includes("흐림")) return "☁️";
    return "☀️";
  }

  // Dynamic Weather-reactive & Seasonal Body Theme updater
  function updateBodyTheme(condition, icon) {
    // Clear all existing theme classes from body
    document.body.classList.remove("theme-sunny", "theme-rainy", "theme-cloudy", "theme-night", "theme-spring", "theme-summer", "theme-autumn", "theme-winter");
    
    // 1. 현재 월(Month)에 따른 계절 테마 산출
    const month = new Date().getMonth() + 1;
    let seasonTheme = "theme-spring";
    if (month >= 3 && month <= 5) seasonTheme = "theme-spring";
    else if (month >= 6 && month <= 8) seasonTheme = "theme-summer";
    else if (month >= 9 && month <= 11) seasonTheme = "theme-autumn";
    else seasonTheme = "theme-winter";

    // 2. 야간이거나 특수 기상 조건(비, 흐림)이 아닐 경우 계절 배경 테마를 최우선 적용!
    if (icon === "moon") {
      document.body.classList.add("theme-night");
    } else if (condition.includes("비") || condition.includes("소나기")) {
      document.body.classList.add("theme-rainy");
    } else if (condition.includes("흐림") || condition.includes("구름")) {
      document.body.classList.add("theme-cloudy");
    } else {
      // 맑음/일반 낮 시간에는 계절 배경 테마(봄/여름/가을/겨울) 적용
      document.body.classList.add(seasonTheme);
    }
  }

  // A. Redraw Main Temperature / Metrics card
  function renderCurrentStatus(cityId) {
    const data = weatherData[cityId];
    
    // Apply dynamic body themes in real-time
    updateBodyTheme(data.condition, data.icon);

    currentCityNameEl.innerHTML = `<span>${data.name}</span> <span>현재 날씨</span>`;
    currentConditionEl.innerHTML = `<span>현재 상태: </span> <span>${data.condition}</span>`;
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
    const wTempEl = document.getElementById("watermark-temp");
    if (wTempEl) {
      wTempEl.textContent = `${data.temp}°C`;
    }

    // 코디 추천 렌더링 호출
    renderOutfitRecommendation(data.temp);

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
  // 6. City Search Box Auto-Complete & Filter Suggestions (KOREAN_CITIES DB + Geocoding)
  // ==========================================================================

  // 지역별 라벨 생성 헬퍼
  function getRegionLabel(regionId) {
    const labels = {
      "seoul": "수도권",
      "gangwon": "강원도",
      "chungbuk": "충청북도",
      "chungnam": "충청남도",
      "gyeongbuk": "경상북도",
      "gyeongnam": "경상남도",
      "jeonbuk": "전라북도",
      "jeonnam": "전라남도",
      "jeju": "제주도"
    };
    return labels[regionId] || "전국";
  }

  let searchDebounceTimer = null;

  citySearchEl.addEventListener("input", (e) => {
    const query = e.target.value.trim();
    
    if (!query) {
      suggestionsBoxEl.style.display = "none";
      return;
    }

    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(() => {
      const queryLower = query.toLowerCase();

      // 1. KOREAN_CITIES DB에서 검색 (이름/key 모두 포함 검색)
      const matchesCities = KOREAN_CITIES.filter(c =>
        c.name.includes(query) ||
        c.key.includes(queryLower) ||
        c.name.replace(/특별시|광역시|특별자치도|특별자치시|시$|군$|구$/g, "").includes(query)
      ).slice(0, 12);

      suggestionsBoxEl.innerHTML = "";

      const addSuggestionItem = (name, subText, onClick) => {
        const div = document.createElement("div");
        div.className = "suggestion-item";
        div.innerHTML = `
          <span>${name}</span>
          <span class="province">${subText}</span>
        `;
        div.addEventListener("click", onClick);
        suggestionsBoxEl.appendChild(div);
      };

      if (matchesCities.length > 0) {
        matchesCities.forEach(city => {
          const regionLabel = getRegionLabel(city.regionId);
          addSuggestionItem(city.name, regionLabel, () => {
            fetchWeatherData(city.lat, city.lon, city.key);
            suggestionsBoxEl.style.display = "none";
            citySearchEl.value = city.name;
          });
        });
      } else {
        // 2. DB에 없으면 "검색 중..." 표시 후 geocoding 결과 표출
        suggestionsBoxEl.innerHTML = `
          <div style="padding: 12px 16px; font-size: 0.8rem; color: hsl(var(--text-muted)); text-align: center;">
            🔍 "${query}" 검색 중...
          </div>
        `;
        suggestionsBoxEl.style.display = "block";
        
        // Geocoding API로 도시 검색
        fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=8&language=ko`)
          .then(r => r.json())
          .then(data => {
            suggestionsBoxEl.innerHTML = "";
            if (data.results && data.results.length > 0) {
              const krResults = data.results.filter(r => r.country_code === "KR").slice(0, 8);
              const others = data.results.filter(r => r.country_code !== "KR").slice(0, 3);
              const toShow = krResults.length > 0 ? krResults : others;
              
              if (toShow.length === 0) {
                suggestionsBoxEl.innerHTML = `
                  <div style="padding: 12px 16px; font-size: 0.8rem; color: hsl(var(--text-muted)); text-align: center;">
                    일치하는 도시가 없습니다.
                  </div>
                `;
              } else {
                toShow.forEach(r => {
                  const countryLabel = r.country_code === "KR" ? (r.admin1 || "한국") : r.country;
                  addSuggestionItem(r.name, countryLabel, () => {
                    fetchWeatherData(r.latitude, r.longitude, r.name);
                    suggestionsBoxEl.style.display = "none";
                    citySearchEl.value = r.name;
                  });
                });
              }
              suggestionsBoxEl.style.display = "block";
            } else {
              suggestionsBoxEl.innerHTML = `
                <div style="padding: 12px 16px; font-size: 0.8rem; color: hsl(var(--text-muted)); text-align: center;">
                  일치하는 도시가 없습니다.
                </div>
              `;
              suggestionsBoxEl.style.display = "block";
            }
          })
          .catch(() => {
            suggestionsBoxEl.innerHTML = `
              <div style="padding: 12px 16px; font-size: 0.8rem; color: hsl(var(--text-muted)); text-align: center;">
                검색 중 오류가 발생했습니다.
              </div>
            `;
          });
        return;
      }

      suggestionsBoxEl.style.display = "block";
    }, 200);
  });

  // Enter 키로 첫 번째 결과 선택
  citySearchEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const firstItem = suggestionsBoxEl.querySelector(".suggestion-item");
      if (firstItem) {
        firstItem.click();
      } else {
        // 검색어 그대로 날씨 조회
        const query = citySearchEl.value.trim();
        if (query) fetchWeatherData(null, null, query);
      }
    }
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

  // Initialize display defaults with Geolocation & API fetch
  initLeafletMap();
  initGeolocation();

});
