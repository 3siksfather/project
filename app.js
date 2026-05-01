const insights = [
  {
    mark: "!",
    title: "타이어 위치 교환을 예약하세요",
    body: "최근 8,000 km 동안 위치 교환 기록이 없습니다. 고속 주행이 많다면 이번 주 점검을 권장합니다.",
  },
  {
    mark: "i",
    title: "엔진오일 교환 시점이 가까워졌습니다",
    body: "현재 패턴 기준 약 1,760 km 후 교환 주기에 도달합니다. 예상 비용은 85,000원입니다.",
  },
  {
    mark: "✓",
    title: "배터리 전압 이력은 안정적입니다",
    body: "최근 정비 기록상 배터리 관련 이상 신호는 낮습니다. 겨울 전 점검만 예약하면 충분합니다.",
  },
];

const schedule = [
  {
    date: "5월 09일",
    title: "타이어 공기압 및 편마모 점검",
    detail: "예상 30분 · 권장 정비소 2곳",
  },
  {
    date: "5월 28일",
    title: "엔진오일 및 오일필터 교환",
    detail: "예상 비용 85,000원 · 주행거리 기반",
  },
  {
    date: "6월 11일",
    title: "자동차 정기검사",
    detail: "검사 만료 D-41 · 사전 예약 필요",
  },
];

let records = [
  {
    date: "2026-04-18",
    name: "브레이크 패드 점검",
    mileage: "47,820 km",
    cost: "₩0",
    status: "정상",
  },
  {
    date: "2026-03-22",
    name: "엔진오일 교환",
    mileage: "44,120 km",
    cost: "₩86,000",
    status: "완료",
  },
  {
    date: "2026-02-03",
    name: "에어컨 필터 교환",
    mileage: "41,650 km",
    cost: "₩32,000",
    status: "완료",
  },
  {
    date: "2025-12-16",
    name: "배터리 성능 점검",
    mileage: "38,400 km",
    cost: "₩15,000",
    status: "정상",
  },
];

const insightList = document.querySelector("#insightList");
const timeline = document.querySelector("#timeline");
const recordTable = document.querySelector("#recordTable");
const recordSearch = document.querySelector("#recordSearch");
const recordDialog = document.querySelector("#recordDialog");
const recordForm = document.querySelector("#recordForm");
const addRecordButton = document.querySelector("#addRecord");
const closeDialogButton = document.querySelector("#closeDialog");
const cancelRecordButton = document.querySelector("#cancelRecord");
const refreshButton = document.querySelector("#refreshInsights");
const optimizeButton = document.querySelector("#optimizeSchedule");
const riskScore = document.querySelector("#riskScore");

function renderInsights() {
  insightList.innerHTML = insights
    .map(
      (item) => `
        <li>
          <span class="severity">${item.mark}</span>
          <div>
            <strong>${item.title}</strong>
            <p>${item.body}</p>
          </div>
        </li>
      `,
    )
    .join("");
}

function renderSchedule(items = schedule) {
  timeline.innerHTML = items
    .map(
      (item) => `
        <div class="timeline-item">
          <span class="timeline-date">${item.date}</span>
          <div>
            <h4>${item.title}</h4>
            <p>${item.detail}</p>
          </div>
        </div>
      `,
    )
    .join("");
}

function renderRecords(filter = "") {
  const normalizedFilter = filter.trim().toLowerCase();
  const filteredRecords = records.filter((record) =>
    Object.values(record).join(" ").toLowerCase().includes(normalizedFilter),
  );

  recordTable.innerHTML = filteredRecords
    .map(
      (record) => `
        <tr>
          <td>${record.date}</td>
          <td>${record.name}</td>
          <td>${record.mileage}</td>
          <td>${record.cost}</td>
          <td><span class="tag">${record.status}</span></td>
        </tr>
      `,
    )
    .join("");
}

function formatCurrency(value) {
  return new Intl.NumberFormat("ko-KR", {
    style: "currency",
    currency: "KRW",
    maximumFractionDigits: 0,
  }).format(value);
}

addRecordButton.addEventListener("click", () => {
  recordDialog.showModal();
});

recordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.querySelector("#serviceName").value;
  const mileage = Number(document.querySelector("#serviceMileage").value);
  const cost = Number(document.querySelector("#serviceCost").value);

  records = [
    {
      date: new Date().toISOString().slice(0, 10),
      name,
      mileage: `${mileage.toLocaleString("ko-KR")} km`,
      cost: formatCurrency(cost),
      status: "신규",
    },
    ...records,
  ];

  recordForm.reset();
  recordDialog.close();
  renderRecords(recordSearch.value);
});

closeDialogButton.addEventListener("click", () => {
  recordDialog.close();
});

cancelRecordButton.addEventListener("click", () => {
  recordForm.reset();
  recordDialog.close();
});

recordSearch.addEventListener("input", (event) => {
  renderRecords(event.target.value);
});

refreshButton.addEventListener("click", () => {
  insights.unshift(insights.pop());
  const nextScore = 78 + Math.floor(Math.random() * 10);
  riskScore.textContent = nextScore;
  renderInsights();
});

optimizeButton.addEventListener("click", () => {
  const optimized = [...schedule].sort((a, b) => a.title.localeCompare(b.title, "ko"));
  renderSchedule(optimized);
  optimizeButton.textContent = "완료";
  setTimeout(() => {
    optimizeButton.textContent = "최적화";
  }, 1400);
});

renderInsights();
renderSchedule();
renderRecords();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {
      // Local preview still works if the browser blocks service workers.
    });
  });
}
