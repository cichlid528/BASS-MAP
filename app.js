const STORAGE_KEY = "mie-bass-map-v1";
const CATCH_STORAGE_KEY = "mie-bass-catches-v1";
const CUSTOM_SPOT_STORAGE_KEY = "mie-bass-custom-spots-v1";
const OSM_BOUNDS = "(33.70,135.80,35.35,136.95)";

const seedSpots = [
  { id: "ano-river", name: "安濃川", type: "川", area: "津市・芸濃町周辺", lat: 34.7476, lng: 136.4960, zoom: 13 },
  { id: "shidomo-river", name: "志登茂川", type: "川", area: "津市北部", lat: 34.7626, lng: 136.5234, zoom: 13 },
  { id: "iwata-river", name: "岩田川", type: "川", area: "津市中心部", lat: 34.7115, lng: 136.5135, zoom: 14 },
  { id: "kumozu-river", name: "雲出川", type: "川", area: "津市・松阪市", lat: 34.6318, lng: 136.5158, zoom: 12 },
  { id: "kushida-river", name: "櫛田川", type: "川", area: "松阪市・多気町", lat: 34.5578, lng: 136.5908, zoom: 12 },
  { id: "miya-river", name: "宮川", type: "川", area: "伊勢市・大台町", lat: 34.4880, lng: 136.7140, zoom: 11 },
  { id: "suzuka-river", name: "鈴鹿川", type: "川", area: "鈴鹿市・亀山市", lat: 34.8715, lng: 136.5660, zoom: 12 },
  { id: "machiya-river", name: "町屋川", type: "川", area: "四日市市・桑名市", lat: 35.0128, lng: 136.6610, zoom: 12 },
  { id: "ano-dam", name: "安濃ダム", type: "ダム", area: "津市芸濃町", lat: 34.8069, lng: 136.3825, zoom: 15 },
  { id: "kimigano-dam", name: "君ヶ野ダム", type: "ダム", area: "津市美杉町", lat: 34.5900, lng: 136.3230, zoom: 15 },
  { id: "misetani-dam", name: "三瀬谷ダム", type: "ダム", area: "多気郡大台町", lat: 34.3892, lng: 136.4011, zoom: 15 },
  { id: "miyagawa-dam", name: "宮川ダム", type: "ダム", area: "多気郡大台町", lat: 34.2867, lng: 136.1961, zoom: 14 },
  { id: "hachisu-dam", name: "蓮ダム", type: "ダム", area: "松阪市飯高町", lat: 34.3769, lng: 136.2089, zoom: 14 },
  { id: "hinachi-dam", name: "比奈知ダム", type: "ダム", area: "名張市", lat: 34.6142, lng: 136.1556, zoom: 15 },
  { id: "shorenji-dam", name: "青蓮寺ダム", type: "ダム", area: "名張市", lat: 34.6042, lng: 136.1200, zoom: 15 },
  { id: "isakadamu", name: "伊坂ダム", type: "ダム", area: "四日市市", lat: 35.0386, lng: 136.6186, zoom: 15 },
  { id: "nishiaoyama-reservoir", name: "西青山調整池", type: "池", area: "津市白山町", lat: 34.6508, lng: 136.2230, zoom: 15 },
  { id: "katada-pond", name: "片田貯水池", type: "池", area: "津市片田", lat: 34.7250, lng: 136.4288, zoom: 15 },
  { id: "takaoka-pond", name: "高岡調整池", type: "池", area: "鈴鹿市高岡町", lat: 34.8918, lng: 136.5670, zoom: 15 },
  { id: "kameyama-sunshine-park", name: "亀山サンシャインパーク池", type: "池", area: "亀山市", lat: 34.8573, lng: 136.4107, zoom: 15 },
  { id: "matsusaka-agri-pond", name: "松阪農業公園ベルファーム池", type: "池", area: "松阪市", lat: 34.5894, lng: 136.4730, zoom: 15 },
  { id: "chubudai-pond", name: "中部台運動公園池", type: "池", area: "松阪市立野町", lat: 34.5601, lng: 136.5077, zoom: 15 },
  { id: "igaueno-pond", name: "上野運動公園池", type: "池", area: "伊賀市", lat: 34.7649, lng: 136.1327, zoom: 15 },
  { id: "shakujo-lake", name: "錫杖湖", type: "池", area: "津市芸濃町", lat: 34.8076, lng: 136.3828, zoom: 15 },
  { id: "kimigano-lake", name: "君ヶ野湖", type: "池", area: "津市美杉町", lat: 34.5900, lng: 136.3230, zoom: 15 },
  { id: "okukahada-lake", name: "奥香肌湖", type: "池", area: "松阪市飯高町", lat: 34.3769, lng: 136.2089, zoom: 14 },
  { id: "shorenji-lake", name: "青蓮寺湖", type: "池", area: "名張市", lat: 34.6042, lng: 136.1200, zoom: 15 },
  { id: "hinachi-lake", name: "ひなち湖", type: "池", area: "名張市", lat: 34.6142, lng: 136.1556, zoom: 15 },
  { id: "nanairo-reservoir", name: "七色貯水池", type: "池", area: "熊野市・紀和町周辺", lat: 33.9603, lng: 136.0022, zoom: 14 },
  { id: "isaka-reservoir", name: "伊坂貯水池", type: "池", area: "四日市市", lat: 35.0386, lng: 136.6186, zoom: 15 },
  { id: "misetani-reservoir", name: "三瀬谷貯水池", type: "池", area: "多気郡大台町", lat: 34.3892, lng: 136.4011, zoom: 15 },
  { id: "gokatsura-pond", name: "五桂池", type: "池", area: "多気町五桂", lat: 34.5036, lng: 136.5310, zoom: 15 },
  { id: "ishigaki-pond", name: "石垣池", type: "池", area: "鈴鹿市桜島町", lat: 34.8488, lng: 136.5720, zoom: 15 },
  { id: "suzuka-youth-forest-pond", name: "鈴鹿青少年の森池", type: "池", area: "鈴鹿市住吉町", lat: 34.8700, lng: 136.5335, zoom: 15 },
  { id: "kairaku-park-pond", name: "津偕楽公園池", type: "池", area: "津市広明町", lat: 34.7336, lng: 136.5054, zoom: 16 },
  { id: "maruyama-pond-tsu", name: "丸山池", type: "池", area: "津市安濃町周辺", lat: 34.7890, lng: 136.4460, zoom: 15 },
  { id: "oyamada-pond", name: "小山田池", type: "池", area: "津市高野尾町周辺", lat: 34.7994, lng: 136.4855, zoom: 15 },
  { id: "kushigata-pond", name: "櫛形池", type: "池", area: "津市分部周辺", lat: 34.7386, lng: 136.4225, zoom: 15 },
  { id: "takachaya-pond", name: "高茶屋池", type: "池", area: "津市高茶屋周辺", lat: 34.6652, lng: 136.5158, zoom: 15 },
  { id: "bellfarm-pond-east", name: "ベルファーム東池", type: "池", area: "松阪市伊勢寺町", lat: 34.5904, lng: 136.4764, zoom: 16 },
  { id: "bellfarm-pond-west", name: "ベルファーム西池", type: "池", area: "松阪市伊勢寺町", lat: 34.5890, lng: 136.4716, zoom: 16 },
  { id: "matsusaka-castle-moat", name: "松阪城跡お堀", type: "池", area: "松阪市殿町", lat: 34.5750, lng: 136.5272, zoom: 16 },
  { id: "daibutsuyama-pond", name: "大仏山公園池", type: "池", area: "明和町・伊勢市周辺", lat: 34.5484, lng: 136.6635, zoom: 15 },
  { id: "magatama-pond", name: "勾玉池", type: "池", area: "伊勢市豊川町", lat: 34.4872, lng: 136.7054, zoom: 16 },
  { id: "isuzu-park-pond", name: "五十鈴公園池", type: "池", area: "伊勢市宇治館町", lat: 34.4638, lng: 136.7248, zoom: 16 },
  { id: "central-green-park-pond", name: "中央緑地公園池", type: "池", area: "四日市市日永東", lat: 34.9488, lng: 136.6040, zoom: 16 },
  { id: "nanbu-hills-pond", name: "南部丘陵公園池", type: "池", area: "四日市市波木町", lat: 34.9285, lng: 136.5870, zoom: 15 },
  { id: "tarusaka-park-pond", name: "垂坂公園池", type: "池", area: "四日市市垂坂町", lat: 35.0120, lng: 136.6090, zoom: 15 },
  { id: "kameyama-park-pond", name: "亀山公園池", type: "池", area: "亀山市若山町", lat: 34.8547, lng: 136.4512, zoom: 16 },
  { id: "nabarichuo-park-pond", name: "名張中央公園池", type: "池", area: "名張市夏見", lat: 34.6200, lng: 136.1010, zoom: 15 },
  { id: "ueno-castle-moat", name: "上野城跡お堀", type: "池", area: "伊賀市上野丸之内", lat: 34.7681, lng: 136.1306, zoom: 16 },
  { id: "yono-park-pond", name: "余野公園池", type: "池", area: "伊賀市柘植町", lat: 34.8420, lng: 136.2550, zoom: 15 },
  { id: "tado-pond", name: "多度公園池", type: "池", area: "桑名市多度町", lat: 35.1330, lng: 136.6358, zoom: 16 },
  { id: "kuwana-castle-moat", name: "九華公園お堀", type: "池", area: "桑名市吉之丸", lat: 35.0645, lng: 136.6976, zoom: 16 },
  { id: "inabe-park-pond", name: "いなべ公園池", type: "池", area: "いなべ市員弁町", lat: 35.1160, lng: 136.5620, zoom: 15 },
  { id: "nanairo-dam", name: "七色ダム", type: "ダム", area: "熊野市・紀和町周辺", lat: 33.9603, lng: 136.0022, zoom: 14 }
];

let customSpots = JSON.parse(localStorage.getItem(CUSTOM_SPOT_STORAGE_KEY) || "[]");
let spots = [...seedSpots, ...customSpots];

const map = L.map("map", {
  zoomControl: true,
  preferCanvas: true,
  zoomAnimation: false,
  fadeAnimation: false,
  markerZoomAnimation: false
}).setView([34.6761, 136.5086], 9);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 18,
  keepBuffer: 4,
  updateWhenIdle: false,
  updateWhenZooming: false,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

const savedState = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
const spotList = document.querySelector("#spotList");
const searchInput = document.querySelector("#searchInput");
const visibleCount = document.querySelector("#visibleCount");
const spotCard = document.querySelector("#spotCard");
const dataStatus = document.querySelector("#dataStatus");
const spotTab = document.querySelector("#spotTab");
const catchTab = document.querySelector("#catchTab");
const spotListHead = document.querySelector("#spotListHead");
const catchListHead = document.querySelector("#catchListHead");
const catchList = document.querySelector("#catchList");
const addSpotModeButton = document.querySelector("#addSpotMode");
const addCatchModeButton = document.querySelector("#addCatchMode");
const spotPanel = document.querySelector("#spotPanel");
const spotForm = document.querySelector("#spotForm");
const spotLat = document.querySelector("#spotLat");
const spotLng = document.querySelector("#spotLng");
const spotNameInput = document.querySelector("#spotNameInput");
const spotTypeInput = document.querySelector("#spotTypeInput");
const spotAreaInput = document.querySelector("#spotAreaInput");
const spotMemoInput = document.querySelector("#spotMemoInput");
const deleteSpotButton = document.querySelector("#deleteSpot");
const closeSpotPanelButton = document.querySelector("#closeSpotPanel");
const catchPanel = document.querySelector("#catchPanel");
const catchForm = document.querySelector("#catchForm");
const catchSpot = document.querySelector("#catchSpot");
const catchTime = document.querySelector("#catchTime");
const catchLat = document.querySelector("#catchLat");
const catchLng = document.querySelector("#catchLng");
const catchBait = document.querySelector("#catchBait");
const catchWeather = document.querySelector("#catchWeather");
const catchWind = document.querySelector("#catchWind");
const catchWater = document.querySelector("#catchWater");
const catchSize = document.querySelector("#catchSize");
const catchMemo = document.querySelector("#catchMemo");
const deleteCatchButton = document.querySelector("#deleteCatch");
const closeCatchPanelButton = document.querySelector("#closeCatchPanel");
const filterButtons = [...document.querySelectorAll(".filter-chip")];
const markers = new Map();
const catchMarkers = new Map();
let catches = JSON.parse(localStorage.getItem(CATCH_STORAGE_KEY) || "[]");
let selectedId = null;
let activeFilter = "all";
let activeList = "spots";
let spotMode = false;
let editingSpotId = null;
let catchMode = false;
let editingCatchId = null;

function markerClass(type) {
  if (type === "川") return "river";
  if (type === "ダム") return "dam";
  return "pond";
}

function markerLabel(type) {
  if (type === "川") return "川";
  if (type === "ダム") return "堰";
  return "池";
}

function makeIcon(spot) {
  return L.divIcon({
    className: "",
    html: `<div class="custom-marker ${markerClass(spot.type)}">${markerLabel(spot.type)}</div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -14]
  });
}

function makeCatchIcon(number) {
  return L.divIcon({
    className: "",
    html: `<div class="catch-marker"><span>${number}</span></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -28]
  });
}

function toSpotType(tags = {}) {
  const name = tags.name || "";
  if (tags.waterway === "river" || name.endsWith("川")) return "川";
  if (tags.water === "reservoir" || tags.man_made === "reservoir_covered" || name.endsWith("ダム")) return "ダム";
  return "池";
}

function baseName(name) {
  return name
    .replace(/[ヶケ]/g, "ヶ")
    .replace(/ダム湖$/, "")
    .replace(/ダム$/, "")
    .replace(/貯水池$/, "")
    .replace(/調整池$/, "")
    .replace(/湖$/, "")
    .replace(/沼$/, "")
    .replace(/池$/, "")
    .replace(/\s/g, "");
}

function escapeOverpassRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function knownNameKeys(spot) {
  return new Set([
    `${spot.name}-${spot.type}`,
    `${baseName(spot.name)}-${spot.type}`,
    `${baseName(spot.name)}-池`,
    `${baseName(spot.name)}-湖`,
    `${baseName(spot.name)}-貯水池`,
    `${baseName(spot.name)}-ダム`
  ]);
}

function candidateNamesMatch(spot, osmName) {
  if (!osmName) return false;
  const spotBase = baseName(spot.name);
  const osmBase = baseName(osmName);
  return spot.name === osmName || spotBase === osmBase;
}

function osmCandidateScore(spot, element) {
  const tags = element.tags || {};
  const osmName = tags.name || "";
  let score = candidateNamesMatch(spot, osmName) ? 10 : 0;

  if (spot.name === osmName) score += 4;
  if (spot.type === "川" && tags.waterway === "river") score += 6;
  if (spot.type === "ダム" && (tags.water === "reservoir" || tags.natural === "water")) score += 8;
  if (spot.type === "ダム" && tags.man_made === "dam") score += 3;
  if (spot.type === "池" && (tags.natural === "water" || tags.water === "pond" || tags.water === "reservoir")) score += 6;
  if (element.type === "relation") score += 2;
  if (element.type === "way") score += 1;

  return score;
}

function addMarker(spot) {
  if (markers.has(spot.id)) return;
  const marker = L.marker([spot.lat, spot.lng], { icon: makeIcon(spot) })
    .addTo(map)
    .bindPopup(`<strong>${spot.name}</strong><br>${spot.type} / ${spot.area}`);
  marker.on("click", () => selectSpot(spot.id));
  markers.set(spot.id, marker);
}

function makeOsmId(element) {
  return `osm-${element.type}-${element.id}`;
}

function centerOf(element) {
  if (element.center) return [element.center.lat, element.center.lon];
  if (typeof element.lat === "number" && typeof element.lon === "number") return [element.lat, element.lon];
  if (element.bounds) {
    return [
      (element.bounds.minlat + element.bounds.maxlat) / 2,
      (element.bounds.minlon + element.bounds.maxlon) / 2
    ];
  }
  return null;
}

function updateSpotPosition(spot, lat, lng) {
  spot.lat = lat;
  spot.lng = lng;

  const marker = markers.get(spot.id);
  if (marker) {
    marker.setLatLng([lat, lng]);
  }

  if (spot.id === selectedId) {
    moveMapTo(lat, lng, spot.zoom);
    if (marker) marker.openPopup();
  }
}

function deleteCustomSpot(spotId) {
  const target = spots.find((spot) => spot.id === spotId);
  if (!target?.custom) return;

  spots = spots.filter((spot) => spot.id !== spotId);
  const marker = markers.get(spotId);
  if (marker) marker.remove();
  markers.delete(spotId);
  delete savedState[spotId];
  catches = catches.map((catchLog) => (
    catchLog.spotId === spotId ? { ...catchLog, spotId: spots[0]?.id || "" } : catchLog
  ));

  persist();
  persistCustomSpots();
  persistCatches();
  populateCatchSpots();
  renderList();
  renderCatchMarkers();
  renderCatchList();
  closeSpotPanel();

  selectedId = null;
  spotCard.innerHTML = `
    <p class="spot-card-type">選択中</p>
    <h2>左のリストから場所を選択</h2>
    <p>選んだ場所へ地図が移動します。</p>
  `;
}

async function fetchOsmWaterElements() {
  const names = [...new Set(seedSpots.flatMap((spot) => [spot.name, baseName(spot.name)]))]
    .filter(Boolean)
    .map(escapeOverpassRegex)
    .join("|");

  const query = `
    [out:json][timeout:25];
    (
      node["name"~"^(${names})$"]${OSM_BOUNDS};
      way["name"~"^(${names})$"]${OSM_BOUNDS};
      relation["name"~"^(${names})$"]${OSM_BOUNDS};
    );
    out tags center 240;
  `;

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 8000);
  let response;

  try {
    response = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      body: new URLSearchParams({ data: query }),
      signal: controller.signal
    });
  } finally {
    window.clearTimeout(timeout);
  }

  if (!response.ok) throw new Error("overpass failed");
  const payload = await response.json();
  return payload.elements || [];
}

async function fetchOsmAdditionalWaterElements() {
  const query = `
    [out:json][timeout:25];
    area["name"="三重県"]["boundary"="administrative"]->.mie;
    (
      node["name"]["waterway"="river"](area.mie);
      way["name"]["waterway"="river"](area.mie);
      relation["name"]["waterway"="river"](area.mie);
      node["name"]["natural"="water"](area.mie);
      way["name"]["natural"="water"](area.mie);
      relation["name"]["natural"="water"](area.mie);
      node["name"]["water"~"^(pond|reservoir|lake|basin)$"](area.mie);
      way["name"]["water"~"^(pond|reservoir|lake|basin)$"](area.mie);
      relation["name"]["water"~"^(pond|reservoir|lake|basin)$"](area.mie);
      node["name"]["landuse"="reservoir"](area.mie);
      way["name"]["landuse"="reservoir"](area.mie);
      relation["name"]["landuse"="reservoir"](area.mie);
    );
    out tags center;
  `;

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 25000);
  let response;

  try {
    response = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      body: new URLSearchParams({ data: query }),
      signal: controller.signal
    });
  } finally {
    window.clearTimeout(timeout);
  }

  if (!response.ok) throw new Error("overpass failed");
  const payload = await response.json();
  return payload.elements || [];
}

async function correctSeedSpotPositions() {
  try {
    const elements = await fetchOsmAdditionalWaterElements();
    let correctedCount = 0;

    seedSpots.forEach((spot) => {
      const best = elements
        .filter((element) => candidateNamesMatch(spot, element.tags?.name) && centerOf(element))
        .map((element) => ({ element, score: osmCandidateScore(spot, element) }))
        .sort((a, b) => b.score - a.score)[0];

      if (!best || best.score < 10) return;
      const [lat, lng] = centerOf(best.element);
      const moved = Math.abs(spot.lat - lat) > 0.0004 || Math.abs(spot.lng - lng) > 0.0004;
      updateSpotPosition(spot, lat, lng);
      if (moved) correctedCount += 1;
    });

    dataStatus.textContent = correctedCount
      ? `OpenStreetMapで${correctedCount}件の位置を補正`
      : "初期リストを表示中";
  } catch (error) {
    dataStatus.textContent = "初期リストを表示中";
  }
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(savedState));
}

function persistCustomSpots() {
  customSpots = spots.filter((spot) => spot.custom);
  localStorage.setItem(CUSTOM_SPOT_STORAGE_KEY, JSON.stringify(customSpots));
}

function persistCatches() {
  localStorage.setItem(CATCH_STORAGE_KEY, JSON.stringify(catches));
}

function formatDateTimeForInput(date = new Date()) {
  const pad = (value) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function formatCatchTime(value) {
  if (!value) return "未入力";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value.replace("T", " ");
  return date.toLocaleString("ja-JP", {
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function nearestSpotId(lat, lng) {
  let nearest = spots[0]?.id || "";
  let nearestDistance = Infinity;

  spots.forEach((spot) => {
    const distance = Math.hypot(spot.lat - lat, spot.lng - lng);
    if (distance < nearestDistance) {
      nearest = spot.id;
      nearestDistance = distance;
    }
  });

  return nearest;
}

function catchPopupHtml(catchLog) {
  const spot = spots.find((item) => item.id === catchLog.spotId);
  const number = catches.findIndex((item) => item.id === catchLog.id) + 1;
  const rows = [
    ["No.", number || "-"],
    ["場所", spot?.name || "未選択"],
    ["日時", formatCatchTime(catchLog.time)],
    ["ルアー", catchLog.bait || "未入力"],
    ["天気", catchLog.weather || "未入力"],
    ["風", catchLog.wind || "未入力"],
    ["水", catchLog.water || "未入力"],
    ["サイズ", catchLog.size || "未入力"]
  ];

  const detailRows = rows
    .map(([label, value]) => `<dt>${label}</dt><dd>${value}</dd>`)
    .join("");

  return `
    <div class="catch-popup">
      <strong>釣果記録</strong>
      <dl>${detailRows}</dl>
      ${catchLog.memo ? `<p>${catchLog.memo}</p>` : ""}
      <button class="popup-edit-button" type="button" data-catch-id="${catchLog.id}">編集</button>
    </div>
  `;
}

function addCatchMarker(catchLog) {
  const number = catches.findIndex((item) => item.id === catchLog.id) + 1;
  const marker = L.marker([catchLog.lat, catchLog.lng], { icon: makeCatchIcon(number) })
    .addTo(map)
    .bindPopup(catchPopupHtml(catchLog));

  marker.on("popupopen", () => {
    const button = document.querySelector(`[data-catch-id="${catchLog.id}"]`);
    if (button) {
      button.addEventListener("click", () => openCatchPanel(catchLog));
    }
  });

  catchMarkers.set(catchLog.id, marker);
}

function renderCatchMarkers() {
  catchMarkers.forEach((marker) => marker.remove());
  catchMarkers.clear();
  catches.forEach(addCatchMarker);
}

function renderCatchList() {
  catchList.replaceChildren();

  if (!catches.length) {
    const empty = document.createElement("div");
    empty.className = "empty-list";
    empty.textContent = "釣果ピンはまだありません";
    catchList.append(empty);
    return;
  }

  catches.forEach((catchLog, index) => {
    const spot = spots.find((item) => item.id === catchLog.spotId);
    const row = document.createElement("button");
    row.className = "catch-row";
    row.type = "button";
    row.addEventListener("click", () => {
      moveMapTo(catchLog.lat, catchLog.lng, 17);
      const marker = catchMarkers.get(catchLog.id);
      if (marker) marker.openPopup();
    });

    const number = document.createElement("span");
    number.className = "catch-number";
    number.textContent = String(index + 1);

    const summary = document.createElement("span");
    summary.className = "catch-summary";

    const title = document.createElement("strong");
    title.textContent = spot?.name || "未選択";

    const meta = document.createElement("span");
    meta.textContent = [
      formatCatchTime(catchLog.time),
      catchLog.bait || "未入力",
      catchLog.weather || "天気未入力"
    ].join(" / ");

    summary.append(title, meta);
    row.append(number, summary);
    catchList.append(row);
  });
}

function setActiveList(nextList) {
  activeList = nextList;
  const showingCatches = activeList === "catches";

  spotTab.classList.toggle("is-active", !showingCatches);
  catchTab.classList.toggle("is-active", showingCatches);
  spotTab.setAttribute("aria-selected", String(!showingCatches));
  catchTab.setAttribute("aria-selected", String(showingCatches));
  spotListHead.classList.toggle("is-hidden", showingCatches);
  spotList.classList.toggle("is-hidden", showingCatches);
  catchListHead.classList.toggle("is-hidden", !showingCatches);
  catchList.classList.toggle("is-hidden", !showingCatches);
  visibleCount.textContent = showingCatches ? `${catches.length}件` : `${spotList.children.length}件`;
}

function populateCatchSpots() {
  catchSpot.replaceChildren();

  spots.forEach((spot) => {
    const option = document.createElement("option");
    option.value = spot.id;
    option.textContent = spot.name;
    catchSpot.append(option);
  });
}

function setCatchMode(active) {
  catchMode = active;
  if (active) setSpotMode(false);
  addCatchModeButton.classList.toggle("is-active", active);
  addCatchModeButton.textContent = active ? "地図をタップ" : "釣果ピン追加";
  map.getContainer().style.cursor = active ? "crosshair" : "";
}

function setSpotMode(active) {
  spotMode = active;
  if (active) setCatchMode(false);
  addSpotModeButton.classList.toggle("is-active", active);
  addSpotModeButton.textContent = active ? "地図をタップ" : "釣り場追加";
  map.getContainer().style.cursor = active ? "crosshair" : "";
}

function closeCatchPanel() {
  catchPanel.classList.remove("is-open");
  catchPanel.setAttribute("aria-hidden", "true");
  editingCatchId = null;
  catchForm.reset();
}

function closeSpotPanel() {
  spotPanel.classList.remove("is-open");
  spotPanel.setAttribute("aria-hidden", "true");
  editingSpotId = null;
  spotForm.reset();
}

function openCatchPanel(catchLog = null, latLng = null) {
  editingCatchId = catchLog?.id || null;

  const lat = catchLog?.lat ?? latLng?.lat;
  const lng = catchLog?.lng ?? latLng?.lng;
  catchLat.value = lat;
  catchLng.value = lng;
  catchSpot.value = catchLog?.spotId || nearestSpotId(lat, lng);
  catchTime.value = catchLog?.time || formatDateTimeForInput();
  catchBait.value = catchLog?.bait || "";
  catchWeather.value = catchLog?.weather || "";
  catchWind.value = catchLog?.wind || "";
  catchWater.value = catchLog?.water || "";
  catchSize.value = catchLog?.size || "";
  catchMemo.value = catchLog?.memo || "";
  deleteCatchButton.classList.toggle("is-hidden", !editingCatchId);

  catchPanel.classList.add("is-open");
  catchPanel.setAttribute("aria-hidden", "false");
  setCatchMode(false);
}

function openSpotPanel(spot = null, latLng = null) {
  editingSpotId = spot?.id || null;
  const lat = spot?.lat ?? latLng?.lat;
  const lng = spot?.lng ?? latLng?.lng;

  spotLat.value = lat;
  spotLng.value = lng;
  spotNameInput.value = spot?.name || "";
  spotTypeInput.value = spot?.type || "池";
  spotAreaInput.value = spot?.area || "";
  spotMemoInput.value = spot?.memo || "";
  deleteSpotButton.classList.toggle("is-hidden", !spot?.custom);

  spotPanel.classList.add("is-open");
  spotPanel.setAttribute("aria-hidden", "false");
  setSpotMode(false);
}

function moveMapTo(lat, lng, zoom) {
  map.closePopup();
  map.invalidateSize({ pan: false });
  map.setView([lat, lng], zoom, { animate: false });

  requestAnimationFrame(() => {
    map.invalidateSize({ pan: false });
  });
}

function selectSpot(id) {
  const spot = spots.find((item) => item.id === id);
  if (!spot) return;

  selectedId = id;
  moveMapTo(spot.lat, spot.lng, spot.zoom);
  const marker = markers.get(id);
  if (marker) marker.openPopup();

  spotCard.innerHTML = `
    <p class="spot-card-type">${spot.type} / ${spot.area}</p>
    <h2>${spot.name}</h2>
    <p>左のチェックで「バスがいる」「いない」「釣り禁止」を記録できます。現地の掲示・管理者情報は必ず確認してください。</p>
    ${spot.custom ? `
      <div class="spot-card-actions">
        <button class="edit-spot-button" type="button" id="editCustomSpot">編集</button>
        <button class="delete-spot-button" type="button" id="deleteCustomSpotCard">削除</button>
      </div>
    ` : ""}
  `;
  const editButton = document.querySelector("#editCustomSpot");
  if (editButton) editButton.addEventListener("click", () => openSpotPanel(spot));
  const deleteButton = document.querySelector("#deleteCustomSpotCard");
  if (deleteButton) deleteButton.addEventListener("click", () => deleteCustomSpot(spot.id));
  renderList();
}

function createCheckbox(spot, kind, label) {
  const input = document.createElement("input");
  input.type = "checkbox";
  input.dataset.kind = kind;
  input.checked = Boolean(savedState[spot.id]?.[kind]);
  input.setAttribute("aria-label", `${spot.name}: ${label}`);
  input.addEventListener("change", (event) => {
    savedState[spot.id] = savedState[spot.id] || {};
    savedState[spot.id][kind] = event.target.checked;

    if (kind === "hasBass" && event.target.checked) savedState[spot.id].noBass = false;
    if (kind === "noBass" && event.target.checked) savedState[spot.id].hasBass = false;

    persist();
    renderList();
  });
  return input;
}

function rowMatches(spot, text) {
  const target = `${spot.name} ${spot.type} ${spot.area}`.toLowerCase();
  return target.includes(text.toLowerCase());
}

function renderList() {
  const text = searchInput.value.trim();
  const filtered = spots.filter((spot) => {
    const typeOk = activeFilter === "all" || spot.type === activeFilter;
    return typeOk && rowMatches(spot, text);
  });

  spotList.replaceChildren();

  filtered.forEach((spot) => {
    const row = document.createElement("article");
    row.className = `spot-row${spot.id === selectedId ? " is-selected" : ""}`;

    const main = document.createElement("button");
    main.className = "spot-main";
    main.type = "button";
    main.addEventListener("click", () => selectSpot(spot.id));

    const name = document.createElement("span");
    name.className = "spot-name";
    name.textContent = spot.name;

    const meta = document.createElement("span");
    meta.className = "spot-meta";
    meta.textContent = `${spot.type} / ${spot.area}`;

    main.append(name, meta);
    row.append(main);

    [
      ["hasBass", "ブラックバスがいる"],
      ["noBass", "ブラックバスがいない"],
      ["banned", "釣り禁止"],
      ["parking", "駐車スペースがある"]
    ].forEach(([kind, label]) => {
      const cell = document.createElement("label");
      cell.className = "check-cell";
      cell.append(createCheckbox(spot, kind, label));
      row.append(cell);
    });

    spotList.append(row);
  });

  if (activeList === "spots") {
    visibleCount.textContent = `${filtered.length}件`;
  }
}

spots.forEach(addMarker);
populateCatchSpots();
renderCatchMarkers();
renderCatchList();

searchInput.addEventListener("input", renderList);

spotTab.addEventListener("click", () => {
  renderList();
  setActiveList("spots");
});

catchTab.addEventListener("click", () => {
  renderCatchList();
  setActiveList("catches");
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    renderList();
  });
});

document.querySelector("#resetView").addEventListener("click", () => {
  selectedId = null;
  moveMapTo(34.6761, 136.5086, 9);
  spotCard.innerHTML = `
    <p class="spot-card-type">選択中</p>
    <h2>左のリストから場所を選択</h2>
    <p>選んだ場所へ地図が移動します。</p>
  `;
  renderList();
});

addCatchModeButton.addEventListener("click", () => setCatchMode(!catchMode));
addSpotModeButton.addEventListener("click", () => setSpotMode(!spotMode));
closeCatchPanelButton.addEventListener("click", closeCatchPanel);
closeSpotPanelButton.addEventListener("click", closeSpotPanel);

deleteSpotButton.addEventListener("click", () => {
  if (!editingSpotId) return;
  deleteCustomSpot(editingSpotId);
});

deleteCatchButton.addEventListener("click", () => {
  if (!editingCatchId) return;
  catches = catches.filter((catchLog) => catchLog.id !== editingCatchId);
  persistCatches();
  renderCatchMarkers();
  renderCatchList();
  setActiveList("catches");
  closeCatchPanel();
});

spotForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = spotNameInput.value.trim() || "未命名の池";
  const area = spotAreaInput.value.trim() || "現地登録";
  const spotData = {
    id: editingSpotId || `custom-spot-${Date.now()}`,
    name,
    type: spotTypeInput.value,
    area,
    lat: Number(spotLat.value),
    lng: Number(spotLng.value),
    zoom: 16,
    memo: spotMemoInput.value.trim(),
    custom: true
  };

  if (editingSpotId) {
    spots = spots.map((spot) => (spot.id === editingSpotId ? spotData : spot));
    const marker = markers.get(spotData.id);
    if (marker) {
      marker.setLatLng([spotData.lat, spotData.lng]);
      marker.setPopupContent(`<strong>${spotData.name}</strong><br>${spotData.type} / ${spotData.area}`);
    }
  } else {
    spots.push(spotData);
    addMarker(spotData);
  }

  persistCustomSpots();
  populateCatchSpots();
  renderList();
  closeSpotPanel();
  setActiveList("spots");
  selectSpot(spotData.id);
});

catchForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const catchLog = {
    id: editingCatchId || `catch-${Date.now()}`,
    spotId: catchSpot.value,
    time: catchTime.value,
    bait: catchBait.value,
    weather: catchWeather.value,
    wind: catchWind.value,
    water: catchWater.value,
    size: catchSize.value,
    memo: catchMemo.value.trim(),
    lat: Number(catchLat.value),
    lng: Number(catchLng.value)
  };

  if (editingCatchId) {
    catches = catches.map((item) => (item.id === editingCatchId ? catchLog : item));
  } else {
    catches.push(catchLog);
  }

  persistCatches();
  renderCatchMarkers();
  renderCatchList();
  setActiveList("catches");
  closeCatchPanel();
  const marker = catchMarkers.get(catchLog.id);
  if (marker) marker.openPopup();
});

function handleMapTap(latlng) {
  if (spotMode) {
    openSpotPanel(null, latlng);
    return;
  }
  if (!catchMode) return;
  openCatchPanel(null, latlng);
}

map.on("click", (event) => {
  handleMapTap(event.latlng);
});

map.getContainer().addEventListener("click", (event) => {
  if (!spotMode && !catchMode) return;
  const rect = map.getContainer().getBoundingClientRect();
  const point = L.point(event.clientX - rect.left, event.clientY - rect.top);
  handleMapTap(map.containerPointToLatLng(point));
});

window.addEventListener("resize", () => map.invalidateSize({ pan: false }));

requestAnimationFrame(() => map.invalidateSize({ pan: false }));

renderList();
setActiveList("spots");

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .then((registration) => {
        console.log("Service worker registered:", registration.scope);
      })
      .catch((error) => {
        console.log("Service worker registration failed:", error);
      });
  });
}
