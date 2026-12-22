const API_BASE = "https://pokeapi.co/api/v2";
const TYPE_NAMES = {
  normal: "ノーマル", fire: "ほのお", water: "みず", electric: "でんき",
  grass: "くさ", ice: "こおり", fighting: "かくとう", poison: "どく",
  ground: "じめん", flying: "ひこう", psychic: "エスパー", bug: "むし",
  rock: "いわ", ghost: "ゴースト", dragon: "ドラゴン", dark: "あく",
  steel: "はがね", fairy: "フェアリー"
};
const TYPE_COLORS = {
  normal: ["#77787c", "#ffffff"], fire: ["#d93624", "#ffffff"],
  water: ["#166db0", "#ffffff"], electric: ["#ffd400", "#17181b"],
  grass: ["#258345", "#ffffff"], ice: ["#168ea5", "#ffffff"],
  fighting: ["#a51d24", "#ffffff"], poison: ["#783bb0", "#ffffff"],
  ground: ["#ae7126", "#ffffff"], flying: ["#5867bd", "#ffffff"],
  psychic: ["#c22f6a", "#ffffff"], bug: ["#758c18", "#17181b"],
  rock: ["#797047", "#ffffff"], ghost: ["#6040a3", "#ffffff"],
  dragon: ["#4c3eb0", "#ffffff"], dark: ["#27282d", "#ffffff"],
  steel: ["#626f7b", "#ffffff"], fairy: ["#c92c79", "#ffffff"]
};
const TYPE_HINTS = {
  electric: { strong: "みず・ひこうタイプ", weak: "じめんタイプ" },
  fire: { strong: "くさ・こおり・むしタイプ", weak: "みず・じめん・いわタイプ" },
  grass: { strong: "みず・じめん・いわタイプ", weak: "ほのお・こおり・ひこうタイプ" },
  water: { strong: "ほのお・じめん・いわタイプ", weak: "くさ・でんきタイプ" },
  normal: { strong: "相手を選ばず戦える", weak: "かくとうタイプ" },
  ice: { strong: "くさ・じめん・ひこうタイプ", weak: "ほのお・かくとう・いわタイプ" },
  fighting: { strong: "ノーマル・こおり・いわタイプ", weak: "ひこう・エスパー・フェアリータイプ" },
  poison: { strong: "くさ・フェアリータイプ", weak: "じめん・エスパータイプ" },
  ground: { strong: "ほのお・でんき・いわタイプ", weak: "みず・くさ・こおりタイプ" },
  flying: { strong: "くさ・かくとう・むしタイプ", weak: "でんき・こおり・いわタイプ" },
  psychic: { strong: "かくとう・どくタイプ", weak: "むし・ゴースト・あくタイプ" },
  bug: { strong: "くさ・エスパー・あくタイプ", weak: "ほのお・ひこう・いわタイプ" },
  rock: { strong: "ほのお・こおり・ひこうタイプ", weak: "みず・くさ・かくとうタイプ" },
  ghost: { strong: "エスパー・ゴーストタイプ", weak: "ゴースト・あくタイプ" },
  dragon: { strong: "ドラゴンタイプ", weak: "こおり・ドラゴン・フェアリータイプ" },
  dark: { strong: "エスパー・ゴーストタイプ", weak: "かくとう・むし・フェアリータイプ" },
  steel: { strong: "こおり・いわ・フェアリータイプ", weak: "ほのお・かくとう・じめんタイプ" },
  fairy: { strong: "かくとう・ドラゴン・あくタイプ", weak: "どく・はがねタイプ" }
};
const ROOT_DETAIL_TOPICS = {
  animal: {
    kicker: "ROOTS / ANIMAL & PLANT",
    title: "動物・植物のルーツ",
    icon: "🐾",
    guidance: "体の形や動きを、タイプや図鑑の説明と合わせて見比べてみましょう。"
  },
  culture: {
    kicker: "ROOTS / CULTURE & STORY",
    title: "人・文化・伝承",
    icon: "📜",
    guidance: "名前の音や色、しぐさから連想できる言葉や文化のイメージを探してみましょう。"
  },
  place: {
    kicker: "ROOTS / PLACE & ENVIRONMENT",
    title: "地理・環境のルーツ",
    icon: "🌱",
    guidance: "タイプや生態から、水辺・森・山など、どんな環境が似合うか想像してみましょう。"
  }
};
const TYPE_ENVIRONMENTS = {
  electric: "発電施設や電気の集まる森", fire: "火山や日当たりのよい高地",
  grass: "木漏れ日の森や水辺", water: "港や川辺", ice: "冷たい山あい",
  ground: "岩場や乾いた大地", rock: "山道や洞窟", flying: "高原や風の通り道",
  bug: "草むらや深い森", poison: "湿った森や洞窟", psychic: "静かな街や遺跡",
  ghost: "古い建物や夜の森", dragon: "山深い高地", fairy: "花の咲く森",
  steel: "鉱山や工場跡", dark: "夕暮れの森", normal: "草原と街の境目",
  fighting: "山道や修行場"
};
const LOCAL_POKEMON = {
  pikachu: { id: 25, japaneseName: "ピカチュウ", types: ["electric"], description: "ほおの りょうがわに ちいさな でんきぶくろを もつ。ピンチのときに ほうでんする。", artwork: "" },
  charizard: { id: 6, japaneseName: "リザードン", types: ["fire", "flying"], description: "ちじょう 1400メートルまで はばたき、こうねつの ほのおを はく。", artwork: "" },
  bulbasaur: { id: 1, japaneseName: "フシギダネ", types: ["grass", "poison"], description: "うまれてから しばらくのあいだ せなかの たねに つまった えいようを とって そだつ。", artwork: "" },
  squirtle: { id: 7, japaneseName: "ゼニガメ", types: ["water"], description: "うまれたあと せなかが ふくらんで かたい こうらが できる。", artwork: "" }
};
const FEATURED_POKEMON = [
  { name: "pikachu", japaneseName: "ピカチュウ", id: 25, generation: 1 },
  { name: "charizard", japaneseName: "リザードン", id: 6, generation: 1 },
  { name: "eevee", japaneseName: "イーブイ", id: 133, generation: 1 },
  { name: "lugia", japaneseName: "ルギア", id: 249, generation: 2 },
  { name: "gardevoir", japaneseName: "サーナイト", id: 282, generation: 3 },
  { name: "lucario", japaneseName: "ルカリオ", id: 448, generation: 4 },
  { name: "zoroark", japaneseName: "ゾロアーク", id: 571, generation: 5 },
  { name: "greninja", japaneseName: "ゲッコウガ", id: 658, generation: 6 },
  { name: "mimikyu", japaneseName: "ミミッキュ", id: 778, generation: 7 },
  { name: "zacian", japaneseName: "ザシアン", id: 888, generation: 8 },
  { name: "sprigatito", japaneseName: "ニャオハ", id: 906, generation: 9 }
];
const GAME_COLUMNS = 6;
const GAME_ROWS = 10;
const GAME_CELL_SIZE = 54;
const GAME_DURATION = 60;
const ORB_COLORS = ["rose", "lemon", "aqua", "lavender", "mint"];
const ORB_PALETTE = {
  rose: ["#ff6377", "#c8102e"],
  lemon: ["#fff04a", "#d4a900"],
  aqua: ["#4be2f0", "#007b99"],
  lavender: ["#bd8cff", "#6334ae"],
  mint: ["#72e58a", "#18843d"]
};
const GAME_CELL_TINTS = [
  "rgba(237, 28, 53, .16)",
  "rgba(255, 212, 0, .14)",
  "rgba(0, 164, 203, .14)",
  "rgba(130, 72, 200, .14)",
  "rgba(24, 132, 61, .14)",
  "rgba(255, 255, 255, .08)"
];

const elements = {
  form: document.getElementById("search-form"),
  query: document.getElementById("pokemon-query"),
  featuredGrid: document.getElementById("featured-pokemon"),
  dexPanel: document.getElementById("dex-panel"),
  gameBoard: document.getElementById("game-board"),
  gameOverlay: document.getElementById("game-overlay"),
  gameOverlayTitle: document.getElementById("game-overlay-title"),
  gameOverlayDescription: document.getElementById("game-overlay-description"),
  gameOverlaySummary: document.getElementById("game-overlay-summary"),
  gameStart: document.getElementById("game-start"),
  gamePause: document.getElementById("game-pause"),
  gameStatus: document.getElementById("game-status"),
  gamePartnerName: document.getElementById("game-partner-name"),
  gamePartnerZoom: document.getElementById("game-partner-image-zoom"),
  gamePartnerImage: document.getElementById("game-partner-image"),
  gamePartnerPlaceholder: document.getElementById("game-partner-placeholder"),
  gameTime: document.getElementById("game-time"),
  gameScore: document.getElementById("game-score"),
  gameChain: document.getElementById("game-chain"),
  abilityButton: document.getElementById("ability-button"),
  abilityFill: document.getElementById("ability-fill"),
  abilityPercent: document.getElementById("ability-percent"),
  bestScore: document.getElementById("best-score"),
  gamePlays: document.getElementById("game-plays"),
  status: document.getElementById("api-status"),
  name: document.getElementById("pokemon-name"),
  englishName: document.getElementById("pokemon-en-name"),
  dexNumber: document.getElementById("dex-number"),
  fileNumber: document.getElementById("file-number"),
  artworkId: document.getElementById("artwork-id"),
  artwork: document.getElementById("pokemon-artwork"),
  artworkZoom: document.getElementById("pokemon-artwork-zoom"),
  placeholder: document.getElementById("artwork-placeholder"),
  lightbox: document.getElementById("pokemon-lightbox"),
  lightboxImage: document.getElementById("pokemon-lightbox-image"),
  lightboxCaption: document.getElementById("pokemon-lightbox-caption"),
  lightboxClose: document.getElementById("pokemon-lightbox-close"),
  rootDetailDialog: document.getElementById("root-detail-dialog"),
  rootDetailKicker: document.getElementById("root-detail-kicker"),
  rootDetailIcon: document.getElementById("root-detail-icon"),
  rootDetailTitle: document.getElementById("root-detail-title"),
  rootDetailSubtitle: document.getElementById("root-detail-subtitle"),
  rootDetailDescription: document.getElementById("root-detail-description"),
  rootDetailGuidance: document.getElementById("root-detail-guidance"),
  rootDetailFocusTitle: document.getElementById("root-detail-focus-title"),
  rootDetailTypes: document.getElementById("root-detail-types"),
  rootDetailPokedex: document.getElementById("root-detail-pokedex"),
  rootDetailClose: document.getElementById("root-detail-close"),
  types: document.getElementById("type-badges"),
  description: document.getElementById("pokemon-description"),
  strong: document.getElementById("type-strong"),
  weak: document.getElementById("type-weak"),
  rootAnimal: document.getElementById("root-animal"),
  rootCulture: document.getElementById("root-culture"),
  rootPlace: document.getElementById("root-place"),
  worldMapStage: document.getElementById("world-map-stage"),
  worldMapExpand: document.getElementById("world-map-expand"),
  worldMapDialog: document.getElementById("world-map-dialog"),
  worldMapDialogClose: document.getElementById("world-map-dialog-close"),
  worldMapExpandedStage: document.getElementById("world-map-expanded-stage"),
  worldMapSelectedTitle: document.getElementById("world-map-selected-title"),
  worldMapSelectionSummary: document.getElementById("world-map-selection-summary"),
  worldRegionDetails: document.getElementById("world-region-details"),
  worldRegions: Array.from(document.querySelectorAll(".world-region")),
  distributionTitle: document.getElementById("distribution-title"),
  distributionNote: document.getElementById("distribution-note"),
  distributionList: document.getElementById("distribution-list"),
  storyCard: document.getElementById("story-card"),
  storySteps: Array.from(document.querySelectorAll(".story-step")),
  sceneNumber: document.getElementById("scene-number"),
  sceneChapter: document.getElementById("scene-chapter"),
  sceneTitle: document.getElementById("scene-title"),
  sceneDescription: document.getElementById("scene-description"),
  sceneLocation: document.getElementById("scene-location"),
  sceneTerrain: document.getElementById("scene-terrain")
};

let stories = {};
let nameMap = {};
let regions = null;
let currentPokemon = null;
let currentStory = null;
let sceneIndex = 0;
let playTimer = null;
let gameTimer = null;
let gameClock = null;
let gameState = null;
let record = { bestScore: 0, plays: 0 };
let effectsEnabled = true;

function padNumber(number) {
  return String(number).padStart(3, "0");
}

function setStatus(message, isError) {
  elements.status.textContent = message;
  elements.status.classList.toggle("is-error", Boolean(isError));
}

function getLocalRecord(name) {
  const entry = LOCAL_POKEMON[name];
  if (!entry) return null;
  const pokemon = { ...entry, name, source: "local" };
  return {
    ...pokemon,
    originRegionId: getOriginRegionId(pokemon),
    distributionRegions: [],
    distributionStatus: "unavailable"
  };
}

function cleanDescription(text) {
  return text.replace(/[\f\r]+/g, " ").replace(/\s+/g, " ").trim();
}

function getTypeHint(types) {
  const hint = TYPE_HINTS[types[0]] || { strong: "タイプの特徴を観察しよう", weak: "相手のタイプを確認しよう" };
  return hint;
}

function typeLabel(type) {
  return TYPE_NAMES[type] || type;
}

function getOriginRegionId(pokemon) {
  const worldRegions = regions?.world?.regions || [];
  const generationRegion = worldRegions.find((region) => region.generation === pokemon.generation);
  if (generationRegion) return generationRegion.id;
  return worldRegions.find((region) => pokemon.id <= region.maxDexNumber)?.id || null;
}

async function loadDistributionRegions(pokemonId) {
  const response = await fetch(`${API_BASE}/pokemon/${pokemonId}/encounters`);
  if (!response.ok) throw new Error(`Encounter data returned ${response.status}`);
  const encounters = await response.json();
  const worldRegions = regions?.world?.regions || [];
  const regionVersions = new Map();
  encounters.forEach((encounter) => {
    encounter.version_details.forEach((detail) => {
      const versionName = detail.version.name;
      const region = worldRegions.find((entry) => entry.versions.includes(versionName));
      if (!region) return;
      if (!regionVersions.has(region.id)) regionVersions.set(region.id, new Set());
      regionVersions.get(region.id).add(versionName);
    });
  });
  return worldRegions
    .filter((region) => regionVersions.has(region.id))
    .map((region) => ({ id: region.id, gameCount: regionVersions.get(region.id).size }));
}

function renderWorldDistribution(pokemon) {
  const worldRegions = regions?.world?.regions || [];
  const originRegionId = pokemon.originRegionId || getOriginRegionId(pokemon);
  const distribution = pokemon.distributionRegions || [];
  const distributionById = new Map(distribution.map((region) => [region.id, region]));
  const dataLoaded = pokemon.distributionStatus === "loaded";
  elements.worldMapStage.classList.toggle("effects-disabled", !effectsEnabled);
  elements.distributionTitle.textContent = `${pokemon.japaneseName}の出現地方`;

  elements.worldRegions.forEach((node) => {
    const regionId = node.dataset.region;
    const regionData = distributionById.get(regionId);
    const isOrigin = regionId === originRegionId;
    node.classList.toggle("is-origin", isOrigin);
    node.classList.toggle("is-distributed", Boolean(regionData));
    const count = node.querySelector(".region-count");
    if (pokemon.distributionStatus === "loading") {
      count.textContent = isOrigin ? "初登場地方" : "調査中";
    } else if (dataLoaded) {
      count.textContent = regionData
        ? `${regionData.gameCount}作品`
        : isOrigin ? "初登場地方" : "記録なし";
    } else {
      count.textContent = isOrigin ? "初登場地方" : "未確認";
    }
    const region = worldRegions.find((entry) => entry.id === regionId);
    node.setAttribute("aria-label", `${region?.name || regionId}地方${regionData ? "に出現記録あり" : isOrigin ? "で初登場" : "の記録なし"}`);
  });

  elements.distributionList.replaceChildren();
  const displayRegions = [...distribution];
  if (originRegionId && !distributionById.has(originRegionId)) {
    displayRegions.push({ id: originRegionId, gameCount: 0 });
  }
  displayRegions.forEach((entry) => {
    const region = worldRegions.find((item) => item.id === entry.id);
    if (!region) return;
    const chip = document.createElement("span");
    chip.className = "distribution-chip";
    if (entry.gameCount) chip.classList.add("is-present");
    if (entry.id === originRegionId) chip.classList.add("is-origin");
    const name = document.createElement("b");
    name.textContent = region.name;
    const detail = document.createElement("small");
    detail.textContent = entry.gameCount
      ? `${entry.gameCount}作品に記録`
      : "初登場地方";
    chip.append(name, detail);
    elements.distributionList.append(chip);
  });

  const originRegion = worldRegions.find((region) => region.id === originRegionId);
  if (pokemon.distributionStatus === "loading") {
    elements.distributionNote.textContent = "PokéAPIからゲーム内の出現記録を確認しています…";
  } else if (pokemon.distributionStatus === "failed") {
    elements.distributionNote.textContent = "出現記録を取得できませんでした。初登場地方のみ表示しています。";
  } else if (pokemon.distributionStatus === "unavailable") {
    elements.distributionNote.textContent = "初登場地方を表示中です。ポケモンを検索するとゲーム内の出現記録を確認できます。";
  } else if (distribution.length) {
    elements.distributionNote.textContent = "数字は出現記録があるゲーム作品数です。";
  } else if (originRegion) {
    elements.distributionNote.textContent = "ゲーム内の出現記録は見つからず、初登場地方のみ表示しています。";
  } else {
    elements.distributionNote.textContent = "このポケモンの地方情報はまだありません。";
  }
}

function renderPokemon(pokemon) {
  currentPokemon = pokemon;
  pokemon.originRegionId = pokemon.originRegionId || getOriginRegionId(pokemon);
  elements.name.textContent = pokemon.japaneseName;
  elements.englishName.textContent = pokemon.name.toUpperCase().replace(/-disguised$/, "").replace(/-/g, " ");
  const originRegion = regions?.world?.regions?.find((region) => region.id === pokemon.originRegionId);
  const regionTag = document.createElement("span");
  regionTag.textContent = `· ${originRegion?.name || "地方不明"}`;
  elements.dexNumber.replaceChildren(document.createTextNode(`NO. ${padNumber(pokemon.id)} `), regionTag);
  elements.fileNumber.textContent = padNumber(pokemon.id);
  elements.artworkId.textContent = padNumber(pokemon.id);
  elements.description.textContent = pokemon.description || "図鑑の説明文はまだ見つかっていません。";
  elements.types.replaceChildren();
  pokemon.types.forEach((type) => {
    const badge = document.createElement("span");
    const colors = TYPE_COLORS[type] || ["#e6e1d2", "#665e4d"];
    badge.className = "type-badge";
    badge.textContent = typeLabel(type);
    badge.style.setProperty("--badge-bg", colors[0]);
    badge.style.setProperty("--badge-color", colors[1]);
    elements.types.append(badge);
  });
  const affinity = getTypeHint(pokemon.types);
  elements.strong.textContent = affinity.strong;
  elements.weak.textContent = affinity.weak;
  if (pokemon.artwork) {
    elements.artwork.src = pokemon.artwork;
    elements.artwork.alt = `${pokemon.japaneseName}の公式アートワーク`;
    elements.artworkZoom.setAttribute("aria-label", `${pokemon.japaneseName}の画像を拡大表示`);
    elements.artworkZoom.hidden = false;
    elements.placeholder.hidden = true;
    elements.artwork.onerror = () => {
      elements.artworkZoom.hidden = true;
      elements.placeholder.hidden = false;
    };
  } else {
    elements.artwork.removeAttribute("src");
    elements.artworkZoom.hidden = true;
    elements.placeholder.hidden = false;
  }
  renderRootsAndStory(pokemon);
  renderWorldDistribution(pokemon);
  renderGamePartner(pokemon);
}

function fallbackRoots(pokemon) {
  const type = pokemon.types[0] || "normal";
  const environment = TYPE_ENVIRONMENTS[type] || "草原と街の境目";
  return {
    animal: `${typeLabel(type)}タイプの特徴や体の形から、身近な生きものの姿を連想できます。これは形や生態から考えた調査メモです。`,
    culture: `${pokemon.japaneseName}の名前や色、動きには、${typeLabel(type)}の印象が込められているように感じられます。`,
    place: `${environment}に暮らしている姿が似合いそう。タイプから生息環境を想像してみましょう。`
  };
}

function makeFallbackStory(pokemon) {
  const type = pokemon.types[0] || "normal";
  const environment = TYPE_ENVIRONMENTS[type] || "草原と街の境目";
  const locations = ["town", type === "water" ? "water" : "forest", type === "fire" ? "island" : "mountain", "plateau"];
  const titles = ["旅のはじまり", "思いがけない試練", "得意な力を発揮", "次の土地へ"];
  const chapters = ["第1幕 · 出会い", "第2幕 · 試練", "第3幕 · 覚醒", "第4幕 · 伝説"];
  const descriptions = [
    `${environment}で${pokemon.japaneseName}と出会います。どんな暮らしをしているのか、足あとをたどってみましょう。`,
    `天候が変わり、道が険しくなりました。まわりの地形を観察し、仲間と安全な道を探します。`,
    `${typeLabel(type)}タイプの特徴を活かすとき。得意なことを知ることが、旅を切りひらく手がかりになります。`,
    `旅の記録を地図に残して、次の土地へ。出会った生きものや環境のことを、調査ノートに書き留めます。`
  ];
  return {
    roots: fallbackRoots(pokemon),
    scenes: titles.map((title, index) => ({
      chapter: chapters[index],
      title,
      description: descriptions[index],
      location: locations[index],
      effect: type
    }))
  };
}

function renderRootsAndStory(pokemon) {
  currentStory = stories[pokemon.name] || makeFallbackStory(pokemon);
  elements.rootAnimal.textContent = currentStory.roots.animal;
  elements.rootCulture.textContent = currentStory.roots.culture;
  elements.rootPlace.textContent = currentStory.roots.place;
  sceneIndex = 0;
  renderScene();
}

function renderScene() {
  const scene = currentStory.scenes[sceneIndex];
  const location = regions?.kanto?.locations?.[scene.location];
  const position = location || { x: 146, y: 246, name: "マサラタウン", terrain: "草原と小さな街" };
  elements.sceneNumber.textContent = padNumber(sceneIndex + 1);
  elements.sceneChapter.textContent = scene.chapter;
  elements.sceneTitle.textContent = scene.title;
  elements.sceneDescription.textContent = scene.description;
  elements.sceneLocation.textContent = position.name;
  elements.sceneTerrain.textContent = position.terrain;
  elements.storySteps.forEach((button, index) => {
    button.setAttribute("aria-current", index === sceneIndex ? "step" : "false");
    button.classList.toggle("is-current", index === sceneIndex);
    button.classList.toggle("is-visited", index < sceneIndex);
  });
  if (effectsEnabled) {
    elements.storyCard.classList.remove("is-changing");
    window.requestAnimationFrame(() => elements.storyCard.classList.add("is-changing"));
  }
}

function renderFeaturedPokemon() {
  elements.featuredGrid.replaceChildren();
  FEATURED_POKEMON.forEach((pokemon, index) => {
    const item = document.createElement("li");
    item.className = "featured-item";
    item.style.setProperty("--reveal-delay", `${index * 70}ms`);
    const card = document.createElement("div");
    card.className = "featured-card";

    const generation = document.createElement("span");
    generation.className = "featured-generation";
    generation.textContent = `第${pokemon.generation}世代`;
    const imageButton = document.createElement("button");
    imageButton.type = "button";
    imageButton.className = "featured-image-button";
    imageButton.dataset.pokemonLightbox = "";
    imageButton.setAttribute("aria-label", `${pokemon.japaneseName}の画像を拡大表示`);
    const artworkStage = document.createElement("span");
    artworkStage.className = "featured-art";
    artworkStage.setAttribute("aria-hidden", "true");
    const pokeball = document.createElement("span");
    pokeball.className = "featured-ball";
    const image = document.createElement("img");
    image.alt = `${pokemon.japaneseName}の公式アートワーク`;
    image.hidden = true;
    image.dataset.featuredImage = pokemon.name;
    artworkStage.append(pokeball, image);
    imageButton.append(artworkStage);

    const selectButton = document.createElement("button");
    selectButton.type = "button";
    selectButton.className = "featured-select";
    selectButton.setAttribute("aria-label", `${pokemon.japaneseName}の図鑑を見る`);
    const name = document.createElement("span");
    name.className = "featured-name";
    name.textContent = pokemon.japaneseName;
    const number = document.createElement("span");
    number.className = "featured-number";
    number.textContent = `NO. ${padNumber(pokemon.id)}`;
    const action = document.createElement("span");
    action.className = "featured-action";
    action.textContent = "図鑑を見る ↗";

    selectButton.append(name, number, action);
    selectButton.addEventListener("click", () => loadAndRevealPokemon(String(pokemon.id)));
    card.append(generation, imageButton, selectButton);
    item.append(card);
    elements.featuredGrid.append(item);
  });
}

async function loadFeaturedImages() {
  const results = await Promise.allSettled(FEATURED_POKEMON.map(async (pokemon) => {
    const response = await fetch(`${API_BASE}/pokemon/${pokemon.id}`);
    if (!response.ok) throw new Error(`PokéAPI returned ${response.status} for ${pokemon.name}`);
    const data = await response.json();
    const artwork = data.sprites.other?.["official-artwork"]?.front_default || data.sprites.front_default;
    if (!artwork) throw new Error(`Artwork is unavailable for ${pokemon.name}`);
    const image = elements.featuredGrid.querySelector(`[data-featured-image="${pokemon.name}"]`);
    return new Promise((resolve, reject) => {
      image.onload = () => {
        image.closest(".featured-card").classList.add("is-loaded");
        resolve();
      };
      image.onerror = () => {
        image.hidden = true;
        reject(new Error(`Artwork failed to load for ${pokemon.name}`));
      };
      image.src = artwork;
      image.hidden = false;
    });
  }));
  return results.filter((result) => result.status === "rejected").length;
}

function resolveQuery(rawQuery) {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return "";
  if (query === "mimikyu" || query === "mimikyu-disguised") return "778";
  const japaneseName = Object.keys(nameMap).find((name) => name.toLowerCase() === query);
  if (japaneseName) return nameMap[japaneseName];
  if (/^#?\d+$/.test(query)) return String(Number(query.replace("#", "")));
  return query;
}

async function fetchPokemon(rawQuery) {
  const query = resolveQuery(rawQuery);
  if (!query) {
    setStatus("図鑑番号または名前を入力してください。", true);
    return false;
  }
  const localName = Object.keys(LOCAL_POKEMON).find((name) => name === query);
  const fallback = localName ? getLocalRecord(localName) : null;
  setStatus("PokéAPIから図鑑データを調査しています…", false);
  try {
    const pokemonResponse = await fetch(`${API_BASE}/pokemon/${encodeURIComponent(query)}`);
    if (!pokemonResponse.ok) {
      if (pokemonResponse.status === 404) {
        setStatus("該当するポケモンが見つかりません。番号や英語名を確認してください。", true);
        return false;
      }
      throw new Error(`PokéAPI returned ${pokemonResponse.status}`);
    }
    const data = await pokemonResponse.json();
    const speciesPromise = fetch(data.species.url).then((response) => {
      if (!response.ok) throw new Error(`Species data returned ${response.status}`);
      return response.json();
    });
    const [speciesResult, distributionResult] = await Promise.allSettled([
      speciesPromise,
      loadDistributionRegions(data.id)
    ]);
    if (speciesResult.status === "rejected") throw speciesResult.reason;
    if (distributionResult.status === "rejected") {
      console.error("ポケモンの出現記録を読み込めませんでした。", distributionResult.reason);
    }
    const species = speciesResult.value;
    const jpName = species.names.find((entry) => entry.language.name === "ja-Hrkt")
      || species.names.find((entry) => entry.language.name === "ja");
    const flavor = species.flavor_text_entries.find((entry) => entry.language.name === "ja")
      || species.flavor_text_entries.find((entry) => entry.language.name === "ja-Hrkt");
    const artwork = data.sprites.other?.["official-artwork"]?.front_default
      || data.sprites.front_default
      || "";
    const pokemon = {
      id: data.id,
      name: data.name,
      japaneseName: jpName?.name || data.name,
      types: data.types.map((entry) => entry.type.name),
      description: flavor ? cleanDescription(flavor.flavor_text) : "図鑑の説明文はまだ見つかっていません。",
      artwork,
      generation: species.generation?.name,
      originRegionId: getOriginRegionId({ id: data.id, generation: species.generation?.name }),
      distributionRegions: distributionResult.status === "fulfilled" ? distributionResult.value : [],
      distributionStatus: distributionResult.status === "fulfilled" ? "loaded" : "failed",
      source: "api"
    };
    renderPokemon(pokemon);
    setStatus("PokéAPIの図鑑データを読み込みました。", false);
    return true;
  } catch (error) {
    if (fallback) {
      renderPokemon(fallback);
      setStatus("PokéAPIに接続できません。ローカルの調査メモを表示しています。通信状況をご確認ください。", true);
      return true;
    }
    setStatus("PokéAPIとの通信に失敗しました。ネットワークを確認して、もう一度お試しください。", true);
    console.error("ポケモンデータの取得に失敗しました。", error);
    return false;
  }
}

async function loadAndRevealPokemon(query) {
  if (await fetchPokemon(query)) {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    elements.dexPanel.scrollIntoView({ behavior, block: "start" });
  }
}

function stopPlayback() {
  if (playTimer) window.clearInterval(playTimer);
  playTimer = null;
  const button = document.getElementById("play-scene");
  button.textContent = "▶";
  button.setAttribute("aria-label", "再生");
}

function moveScene(index) {
  sceneIndex = (index + currentStory.scenes.length) % currentStory.scenes.length;
  renderScene();
}

function togglePlayback() {
  if (playTimer) {
    stopPlayback();
    return;
  }
  const button = document.getElementById("play-scene");
  button.textContent = "Ⅱ";
  button.setAttribute("aria-label", "一時停止");
  playTimer = window.setInterval(() => moveScene(sceneIndex + 1), 3500);
}

function updateGameRecord() {
  elements.bestScore.textContent = record.bestScore.toLocaleString("ja-JP");
  elements.gamePlays.textContent = String(record.plays);
}

function readGameRecord() {
  try {
    const saved = JSON.parse(localStorage.getItem("pokemon-star-link-record") || "{}");
    record = {
      bestScore: Number.isSafeInteger(saved.bestScore) && saved.bestScore >= 0 ? saved.bestScore : 0,
      plays: Number.isSafeInteger(saved.plays) && saved.plays >= 0 ? saved.plays : 0
    };
  } catch (error) {
    record = { bestScore: 0, plays: 0 };
    elements.gameStatus.textContent = "このブラウザーではゲーム記録を読み込めません。";
  }
  updateGameRecord();
}

function saveGameRecord() {
  try {
    localStorage.setItem("pokemon-star-link-record", JSON.stringify(record));
    updateGameRecord();
  } catch (error) {
    elements.gameStatus.textContent = "ゲームは終了しましたが、記録を保存できませんでした。";
    updateGameRecord();
  }
}

function renderGamePartner(pokemon) {
  if (!elements.gamePartnerName) return;
  elements.gamePartnerName.textContent = pokemon.japaneseName;
  elements.gamePartnerZoom.setAttribute("aria-label", `${pokemon.japaneseName}の画像を拡大表示`);
  if (pokemon.artwork) {
    elements.gamePartnerImage.src = pokemon.artwork;
    elements.gamePartnerImage.alt = `${pokemon.japaneseName}の公式アートワーク`;
    elements.gamePartnerImage.hidden = false;
    elements.gamePartnerZoom.disabled = false;
    elements.gamePartnerPlaceholder.hidden = true;
    elements.gamePartnerImage.onerror = () => {
      elements.gamePartnerImage.hidden = true;
      elements.gamePartnerZoom.disabled = true;
      elements.gamePartnerPlaceholder.hidden = false;
    };
  } else {
    elements.gamePartnerImage.removeAttribute("src");
    elements.gamePartnerImage.hidden = true;
    elements.gamePartnerZoom.disabled = true;
    elements.gamePartnerPlaceholder.hidden = false;
  }
  if (!gameState || gameState.phase === "ready") {
    elements.gameStatus.textContent = `今の相棒は${pokemon.japaneseName}。図鑑で選んだポケモンと遊べます。`;
  }
}

function openPokemonLightbox(trigger) {
  const image = trigger.querySelector("img");
  const source = image?.currentSrc || image?.src;
  if (!source || image.hidden || elements.lightbox.open) return;

  elements.lightboxImage.src = source;
  elements.lightboxImage.alt = image.alt;
  elements.lightboxCaption.textContent = trigger.getAttribute("aria-label").replace(/の画像を拡大表示$/, "");
  elements.lightbox.showModal();
  elements.lightbox.classList.remove("is-opening");
  void elements.lightbox.offsetWidth;
  elements.lightbox.classList.add("is-opening");
}

function openRootDetail(topic) {
  const detail = ROOT_DETAIL_TOPICS[topic];
  if (!detail || !currentPokemon || !currentStory || elements.rootDetailDialog.open) return;

  elements.rootDetailKicker.textContent = detail.kicker;
  elements.rootDetailIcon.textContent = detail.icon;
  elements.rootDetailTitle.textContent = detail.title;
  elements.rootDetailSubtitle.textContent = `${currentPokemon.japaneseName} · 図鑑番号 #${padNumber(currentPokemon.id)}`;
  elements.rootDetailDescription.textContent = currentStory.roots[topic] || fallbackRoots(currentPokemon)[topic];
  elements.rootDetailGuidance.textContent = detail.guidance;
  elements.rootDetailFocusTitle.textContent = `${currentPokemon.japaneseName}の図鑑情報`;
  elements.rootDetailTypes.textContent = `タイプ：${currentPokemon.types.map(typeLabel).join("・")}`;
  elements.rootDetailPokedex.textContent = currentPokemon.description || "図鑑の説明文はまだ見つかっていません。";

  elements.rootDetailDialog.showModal();
  elements.rootDetailDialog.classList.remove("is-opening");
  window.requestAnimationFrame(() => elements.rootDetailDialog.classList.add("is-opening"));
}

function openWorldMapDialog() {
  if (!currentPokemon || elements.worldMapDialog.open) return;

  const map = document.querySelector(".world-map").cloneNode(true);
  map.setAttribute("aria-labelledby", "world-map-expanded-title world-map-expanded-desc");
  map.querySelector("#world-map-title").id = "world-map-expanded-title";
  map.querySelector("#world-map-desc").id = "world-map-expanded-desc";
  elements.worldMapExpandedStage.classList.toggle("effects-disabled", !effectsEnabled);
  elements.worldMapExpandedStage.replaceChildren(map);

  const worldRegions = regions?.world?.regions || [];
  const distributionById = new Map((currentPokemon.distributionRegions || []).map((entry) => [entry.id, entry]));
  const originRegion = worldRegions.find((region) => region.id === currentPokemon.originRegionId);
  const distributedNames = worldRegions
    .filter((region) => distributionById.has(region.id))
    .map((region) => region.name);

  elements.worldMapSelectedTitle.textContent = `${currentPokemon.japaneseName}の地方データ`;
  if (currentPokemon.distributionStatus === "loading") {
    elements.worldMapSelectionSummary.textContent = `${originRegion?.name || "初登場地方は未確認"}で初登場。現在、ゲーム内の出現記録を確認しています。`;
  } else if (currentPokemon.distributionStatus === "failed") {
    elements.worldMapSelectionSummary.textContent = "出現記録を取得できませんでした。初登場地方のみを地図に表示しています。";
  } else if (currentPokemon.distributionStatus === "unavailable") {
    elements.worldMapSelectionSummary.textContent = "初登場地方を表示しています。図鑑でポケモンを検索すると、ゲーム内の出現記録を確認できます。";
  } else if (distributedNames.length) {
    elements.worldMapSelectionSummary.textContent = `${originRegion?.name || "地方不明"}で初登場。ゲーム内の出現記録は${distributedNames.join("・")}の${distributedNames.length}地方にあります。`;
  } else {
    elements.worldMapSelectionSummary.textContent = `${originRegion?.name || "地方不明"}で初登場。ほかの地方のゲーム内出現記録は見つかりませんでした。`;
  }

  elements.worldRegionDetails.replaceChildren();
  elements.worldRegions.forEach((node) => {
    const regionId = node.dataset.region;
    const region = worldRegions.find((entry) => entry.id === regionId);
    const entry = distributionById.get(regionId);
    const isOrigin = regionId === currentPokemon.originRegionId;
    const card = document.createElement("article");
    card.className = "world-region-detail";
    if (entry) card.classList.add("is-present");
    if (isOrigin) card.classList.add("is-origin");

    const generation = document.createElement("span");
    generation.className = "world-region-generation";
    generation.textContent = region ? `第${region.generationNumber}世代` : `世代 ${node.querySelector(".region-generation").textContent}`;
    const name = document.createElement("h4");
    name.textContent = region?.name || node.querySelector(".region-name").textContent;
    const record = document.createElement("p");
    if (currentPokemon.distributionStatus === "loading") {
      record.textContent = "出現記録を確認中";
    } else if (currentPokemon.distributionStatus === "failed" || currentPokemon.distributionStatus === "unavailable") {
      record.textContent = isOrigin ? "初登場した地方" : "記録未確認";
    } else if (entry) {
      record.textContent = `${entry.gameCount}作品に出現記録あり`;
    } else {
      record.textContent = isOrigin ? "初登場した地方" : "出現記録なし";
    }

    card.append(generation, name, record);
    elements.worldRegionDetails.append(card);
  });

  elements.worldMapDialog.showModal();
  elements.worldMapDialog.classList.remove("is-opening");
  window.requestAnimationFrame(() => elements.worldMapDialog.classList.add("is-opening"));
}

function makeGameBoard() {
  return Array.from({ length: GAME_ROWS }, () => Array(GAME_COLUMNS).fill(null));
}

function randomOrbColor() {
  return ORB_COLORS[Math.floor(Math.random() * ORB_COLORS.length)];
}

function createOrbPair() {
  return {
    x: 2,
    y: 0,
    orientation: 0,
    colors: [randomOrbColor(), randomOrbColor()]
  };
}

function getPairCells(piece, x = piece.x, y = piece.y, orientation = piece.orientation) {
  const offsets = [
    [[0, 0], [0, 1]],
    [[0, 0], [1, 0]],
    [[0, 0], [0, -1]],
    [[0, 0], [-1, 0]]
  ][orientation];
  return offsets.map(([columnOffset, rowOffset], index) => ({
    x: x + columnOffset,
    y: y + rowOffset,
    color: piece.colors[index]
  }));
}

function canPlacePair(piece, x, y, orientation) {
  return getPairCells(piece, x, y, orientation).every((cell) => {
    if (cell.x < 0 || cell.x >= GAME_COLUMNS || cell.y >= GAME_ROWS) return false;
    return cell.y < 0 || !gameState.board[cell.y][cell.x];
  });
}

function updateGameStats() {
  if (!gameState) return;
  elements.gameTime.textContent = String(gameState.seconds);
  elements.gameScore.textContent = String(gameState.score).padStart(4, "0");
  elements.gameChain.textContent = String(gameState.chain);
  elements.abilityPercent.textContent = `${gameState.charge}%`;
  elements.abilityFill.style.width = `${gameState.charge}%`;
  elements.abilityButton.disabled = gameState.phase !== "running" || gameState.charge < 100;
}

function drawOrb(context, column, row, colorName, alpha = 1) {
  const centerX = column * GAME_CELL_SIZE + GAME_CELL_SIZE / 2;
  const centerY = row * GAME_CELL_SIZE + GAME_CELL_SIZE / 2;
  const [light, dark] = ORB_PALETTE[colorName];
  const gradient = context.createRadialGradient(
    centerX - 7, centerY - 9, 2, centerX, centerY, GAME_CELL_SIZE * .43
  );
  gradient.addColorStop(0, "#ffffff");
  gradient.addColorStop(.24, light);
  gradient.addColorStop(1, dark);
  context.save();
  context.globalAlpha = alpha;
  context.shadowColor = dark;
  context.shadowBlur = 7;
  context.beginPath();
  context.arc(centerX, centerY, GAME_CELL_SIZE * .37, 0, Math.PI * 2);
  context.fillStyle = gradient;
  context.fill();
  context.shadowBlur = 0;
  context.lineWidth = 2;
  context.strokeStyle = "rgba(255,255,255,.9)";
  context.stroke();
  context.beginPath();
  context.moveTo(centerX, centerY - 8);
  context.lineTo(centerX + 3, centerY - 2);
  context.lineTo(centerX + 9, centerY);
  context.lineTo(centerX + 3, centerY + 3);
  context.lineTo(centerX, centerY + 9);
  context.lineTo(centerX - 3, centerY + 3);
  context.lineTo(centerX - 9, centerY);
  context.lineTo(centerX - 3, centerY - 2);
  context.closePath();
  context.fillStyle = "rgba(255,255,255,.92)";
  context.fill();
  context.restore();
}

function drawGameBoard() {
  const context = elements.gameBoard.getContext("2d");
  if (!context || !gameState) return;
  const width = GAME_COLUMNS * GAME_CELL_SIZE;
  const height = GAME_ROWS * GAME_CELL_SIZE;
  context.clearRect(0, 0, width, height);
  const background = context.createLinearGradient(0, 0, width, height);
  background.addColorStop(0, "#111215");
  background.addColorStop(.52, "#242529");
  background.addColorStop(1, "#4a1018");
  context.fillStyle = background;
  context.fillRect(0, 0, width, height);

  gameState.board.forEach((row, rowIndex) => {
    row.forEach((orb, columnIndex) => {
      const x = columnIndex * GAME_CELL_SIZE;
      const y = rowIndex * GAME_CELL_SIZE;
      context.fillStyle = GAME_CELL_TINTS[(columnIndex + rowIndex) % GAME_CELL_TINTS.length];
      context.fillRect(x + 2, y + 2, GAME_CELL_SIZE - 4, GAME_CELL_SIZE - 4);
      context.strokeStyle = "rgba(255, 255, 255, .16)";
      context.strokeRect(x, y, GAME_CELL_SIZE, GAME_CELL_SIZE);
      if (orb) drawOrb(context, columnIndex, rowIndex, orb);
    });
  });

  if (gameState.active) {
    getPairCells(gameState.active).forEach((cell) => {
      if (cell.y >= 0) drawOrb(context, cell.x, cell.y, cell.color);
    });
  }
}

function updateGameOverlay(title, description, summary, buttonLabel) {
  elements.gameOverlayTitle.textContent = title;
  elements.gameOverlayDescription.textContent = description;
  elements.gameOverlaySummary.textContent = summary;
  elements.gameStart.textContent = buttonLabel;
  elements.gameOverlay.classList.remove("is-hidden");
}

function renderGameIntro() {
  gameState = {
    board: makeGameBoard(),
    active: null,
    phase: "ready",
    score: 0,
    seconds: GAME_DURATION,
    chain: 0,
    charge: 0
  };
  elements.gamePause.disabled = true;
  updateGameOverlay(
    "星しずくをつなごう",
    "同じ色を4つ以上つなげると消えるよ。連鎖をつくってスコアを伸ばそう！",
    "60秒で何点とれるかな？",
    "ゲームをはじめる"
  );
  updateGameStats();
  drawGameBoard();
}

function startGameTimers() {
  if (gameTimer) window.clearInterval(gameTimer);
  if (gameClock) window.clearInterval(gameClock);
  gameTimer = window.setInterval(dropGamePair, 650);
  gameClock = window.setInterval(() => {
    if (!gameState || gameState.phase !== "running") return;
    gameState.seconds -= 1;
    updateGameStats();
    if (gameState.seconds <= 0) finishGame("時間いっぱい！");
  }, 1000);
}

function startGame() {
  stopPlayback();
  if (gameTimer) window.clearInterval(gameTimer);
  if (gameClock) window.clearInterval(gameClock);
  gameState = {
    board: makeGameBoard(),
    active: null,
    phase: "running",
    score: 0,
    seconds: GAME_DURATION,
    chain: 0,
    charge: 0
  };
  spawnGamePair();
  if (gameState.phase !== "running") return;
  elements.gamePause.disabled = false;
  elements.gamePause.textContent = "一時停止";
  elements.gameOverlay.classList.add("is-hidden");
  elements.gameStatus.textContent = `${currentPokemon.japaneseName}といっしょに、星しずくをつなごう！`;
  updateGameStats();
  drawGameBoard();
  startGameTimers();
  elements.gameBoard.focus({ preventScroll: true });
}

function spawnGamePair() {
  gameState.active = createOrbPair();
  if (!canPlacePair(gameState.active, gameState.active.x, gameState.active.y, gameState.active.orientation)) {
    finishGame("盤面がいっぱいになりました。");
  }
}

function dropGamePair() {
  if (!gameState || gameState.phase !== "running" || !gameState.active) return;
  if (canPlacePair(gameState.active, gameState.active.x, gameState.active.y + 1, gameState.active.orientation)) {
    gameState.active.y += 1;
  } else {
    lockGamePair();
  }
  drawGameBoard();
}

function lockGamePair() {
  const cells = getPairCells(gameState.active);
  if (cells.some((cell) => cell.y < 0)) {
    finishGame("星しずくが上までいっぱい！");
    return;
  }
  cells.forEach((cell) => {
    gameState.board[cell.y][cell.x] = cell.color;
  });
  gameState.active = null;
  resolveGameMatches();
  if (gameState.phase === "running") spawnGamePair();
  updateGameStats();
  drawGameBoard();
}

function findGameMatches() {
  const visited = new Set();
  const groups = [];
  gameState.board.forEach((row, rowIndex) => {
    row.forEach((color, columnIndex) => {
      const originKey = `${rowIndex},${columnIndex}`;
      if (!color || visited.has(originKey)) return;
      const queue = [[rowIndex, columnIndex]];
      const group = [];
      visited.add(originKey);
      while (queue.length) {
        const [currentRow, currentColumn] = queue.pop();
        group.push([currentRow, currentColumn]);
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([rowOffset, columnOffset]) => {
          const nextRow = currentRow + rowOffset;
          const nextColumn = currentColumn + columnOffset;
          const key = `${nextRow},${nextColumn}`;
          if (
            nextRow >= 0 && nextRow < GAME_ROWS
            && nextColumn >= 0 && nextColumn < GAME_COLUMNS
            && !visited.has(key) && gameState.board[nextRow][nextColumn] === color
          ) {
            visited.add(key);
            queue.push([nextRow, nextColumn]);
          }
        });
      }
      if (group.length >= 4) groups.push(group);
    });
  });
  return groups;
}

function settleGameBoard() {
  for (let column = 0; column < GAME_COLUMNS; column += 1) {
    const remaining = [];
    for (let row = GAME_ROWS - 1; row >= 0; row -= 1) {
      if (gameState.board[row][column]) remaining.push(gameState.board[row][column]);
    }
    for (let row = GAME_ROWS - 1; row >= 0; row -= 1) {
      gameState.board[row][column] = remaining[GAME_ROWS - 1 - row] || null;
    }
  }
}

function resolveGameMatches() {
  let chain = 0;
  let cleared = 0;
  while (chain < GAME_ROWS) {
    const groups = findGameMatches();
    if (!groups.length) break;
    const cells = groups.flat();
    cells.forEach(([row, column]) => {
      gameState.board[row][column] = null;
    });
    cleared += cells.length;
    gameState.score += cells.length * 10 * (chain + 1);
    gameState.charge = Math.min(100, gameState.charge + cells.length * 4);
    chain += 1;
    settleGameBoard();
  }
  gameState.chain = chain;
  if (chain > 0) {
    elements.gameStatus.textContent = `${chain}連鎖！ 星しずく${cleared}個を消したよ。`;
  }
  updateGameStats();
}

function moveGamePair(action) {
  if (!gameState || gameState.phase !== "running" || !gameState.active) return;
  const piece = gameState.active;
  if (action === "left" || action === "right") {
    const offset = action === "left" ? -1 : 1;
    if (canPlacePair(piece, piece.x + offset, piece.y, piece.orientation)) piece.x += offset;
  } else if (action === "down") {
    if (canPlacePair(piece, piece.x, piece.y + 1, piece.orientation)) {
      piece.y += 1;
      gameState.score += 1;
    } else {
      lockGamePair();
      return;
    }
  } else if (action === "rotate") {
    const orientation = (piece.orientation + 1) % 4;
    const wallAdjustments = [0, -1, 1];
    const adjustment = wallAdjustments.find((offset) => canPlacePair(piece, piece.x + offset, piece.y, orientation));
    if (adjustment !== undefined) {
      piece.x += adjustment;
      piece.orientation = orientation;
    }
  } else if (action === "drop") {
    while (canPlacePair(piece, piece.x, piece.y + 1, piece.orientation)) {
      piece.y += 1;
      gameState.score += 2;
    }
    lockGamePair();
    return;
  }
  updateGameStats();
  drawGameBoard();
}

function usePartnerAbility() {
  if (!gameState || gameState.phase !== "running" || gameState.charge < 100) return;
  let rowToClear = -1;
  for (let row = GAME_ROWS - 1; row >= 0; row -= 1) {
    if (gameState.board[row].some(Boolean)) {
      rowToClear = row;
      break;
    }
  }
  if (rowToClear < 0) {
    elements.gameStatus.textContent = "盤面に星しずくがないみたい。もう少し積んでみよう。";
    return;
  }
  const removed = gameState.board[rowToClear].filter(Boolean).length;
  gameState.board[rowToClear].fill(null);
  gameState.score += removed * 25;
  gameState.charge = 0;
  settleGameBoard();
  resolveGameMatches();
  elements.gameStatus.textContent = `${currentPokemon.japaneseName}の応援！一列を消したよ。`;
  updateGameStats();
  drawGameBoard();
}

function pauseGame() {
  if (!gameState) return;
  if (gameState.phase === "running") {
    gameState.phase = "paused";
    if (gameTimer) window.clearInterval(gameTimer);
    if (gameClock) window.clearInterval(gameClock);
    gameTimer = null;
    gameClock = null;
    elements.gamePause.textContent = "つづける";
    updateGameOverlay("ちょっと休けい", "盤面はそのまま。準備ができたら続きから遊ぼう。", "", "つづける");
  } else if (gameState.phase === "paused") {
    gameState.phase = "running";
    elements.gameOverlay.classList.add("is-hidden");
    elements.gamePause.textContent = "一時停止";
    startGameTimers();
  }
  updateGameStats();
  drawGameBoard();
}

function finishGame(message) {
  if (!gameState || gameState.phase === "finished") return;
  gameState.phase = "finished";
  if (gameTimer) window.clearInterval(gameTimer);
  if (gameClock) window.clearInterval(gameClock);
  gameTimer = null;
  gameClock = null;
  record.plays += 1;
  record.bestScore = Math.max(record.bestScore, gameState.score);
  saveGameRecord();
  elements.gamePause.disabled = true;
  elements.gameStatus.textContent = message;
  updateGameOverlay(
    "おつかれさま！",
    `${message} 相棒の${currentPokemon.japaneseName}と${gameState.score.toLocaleString("ja-JP")}点を集めたよ。`,
    `ベストスコア ${record.bestScore.toLocaleString("ja-JP")}`,
    "もう一度あそぶ"
  );
  updateGameStats();
  drawGameBoard();
}

function runGameAction(action) {
  if (action === "ability") usePartnerAbility();
  else moveGamePair(action);
}

function switchTab(tabName) {
  if (tabName !== "quest" && gameState?.phase === "running") pauseGame();
  document.querySelectorAll(".tab-button").forEach((button) => {
    const active = button.dataset.tab === tabName;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-current", active ? "page" : "false");
  });
  document.getElementById("dex-view").classList.toggle("is-active", tabName === "dex");
  document.getElementById("quest-view").classList.toggle("is-active", tabName === "quest");
}

async function initialize() {
  const dataResults = await Promise.allSettled([
    fetch("./data/anime-stories.json").then((response) => {
      if (!response.ok) throw new Error(`Stories data returned ${response.status}`);
      return response.json();
    }),
    fetch("./data/regions.json").then((response) => {
      if (!response.ok) throw new Error(`Region data returned ${response.status}`);
      return response.json();
    }),
    fetch("./data/jp-name-map.json").then((response) => {
      if (!response.ok) throw new Error(`Name map returned ${response.status}`);
      return response.json();
    })
  ]);
  if (dataResults[0].status === "fulfilled") stories = dataResults[0].value;
  if (dataResults[1].status === "fulfilled") regions = dataResults[1].value;
  if (dataResults[2].status === "fulfilled") nameMap = dataResults[2].value;
  const dataError = dataResults.find((result) => result.status === "rejected");
  if (dataError) {
    console.error("ローカルの調査データを読み込めませんでした。", dataError.reason);
    setStatus("一部の調査データを読み込めません。ページを再読み込みしてください。", true);
  }

  renderFeaturedPokemon();
  const initialPokemon = getLocalRecord("pikachu");
  initialPokemon.generation = "generation-i";
  initialPokemon.originRegionId = "kanto";
  initialPokemon.distributionStatus = "loading";
  renderPokemon(initialPokemon);
  readGameRecord();
  renderGameIntro();
  const results = await Promise.allSettled([
    dataError ? Promise.resolve(false) : fetchPokemon("pikachu"),
    loadFeaturedImages()
  ]);
  const featuredResult = results[1];
  if (featuredResult.status === "fulfilled" && featuredResult.value > 0) {
    setStatus(`${elements.status.textContent} 人気ポケモンの画像を${featuredResult.value}匹分読み込めませんでした。`, true);
  }
}

elements.form.addEventListener("submit", (event) => {
  event.preventDefault();
  loadAndRevealPokemon(elements.query.value);
});
document.querySelectorAll("[data-pokemon]").forEach((button) => {
  button.addEventListener("click", () => {
    elements.query.value = button.dataset.pokemon;
    loadAndRevealPokemon(button.dataset.pokemon);
  });
});
document.getElementById("featured-prev").addEventListener("click", () => {
  const itemWidth = elements.featuredGrid.querySelector(".featured-item")?.getBoundingClientRect().width || 140;
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  elements.featuredGrid.scrollBy({ left: -(itemWidth + 10) * 3, behavior });
});
document.getElementById("featured-next").addEventListener("click", () => {
  const itemWidth = elements.featuredGrid.querySelector(".featured-item")?.getBoundingClientRect().width || 140;
  const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  elements.featuredGrid.scrollBy({ left: (itemWidth + 10) * 3, behavior });
});
document.addEventListener("click", (event) => {
  const trigger = event.target instanceof Element ? event.target.closest("[data-pokemon-lightbox]") : null;
  if (trigger) openPokemonLightbox(trigger);
  const rootTrigger = event.target instanceof Element ? event.target.closest("[data-root-detail]") : null;
  if (rootTrigger) openRootDetail(rootTrigger.dataset.rootDetail);
});
elements.lightboxClose.addEventListener("click", () => elements.lightbox.close());
elements.lightbox.addEventListener("click", (event) => {
  if (event.target === elements.lightbox) elements.lightbox.close();
});
elements.lightbox.addEventListener("close", () => {
  elements.lightbox.classList.remove("is-opening");
  elements.lightboxImage.removeAttribute("src");
});
elements.rootDetailClose.addEventListener("click", () => elements.rootDetailDialog.close());
elements.rootDetailDialog.addEventListener("click", (event) => {
  if (event.target === elements.rootDetailDialog) elements.rootDetailDialog.close();
});
elements.rootDetailDialog.addEventListener("close", () => {
  elements.rootDetailDialog.classList.remove("is-opening");
});
elements.worldMapExpand.addEventListener("click", openWorldMapDialog);
elements.worldMapDialogClose.addEventListener("click", () => elements.worldMapDialog.close());
elements.worldMapDialog.addEventListener("click", (event) => {
  if (event.target === elements.worldMapDialog) elements.worldMapDialog.close();
});
elements.worldMapDialog.addEventListener("close", () => {
  elements.worldMapDialog.classList.remove("is-opening");
  elements.worldMapExpandedStage.replaceChildren();
});
document.querySelectorAll(".tab-button").forEach((button) => {
  button.addEventListener("click", () => switchTab(button.dataset.tab));
});
document.getElementById("prev-scene").addEventListener("click", () => moveScene(sceneIndex - 1));
document.getElementById("next-scene").addEventListener("click", () => moveScene(sceneIndex + 1));
document.getElementById("play-scene").addEventListener("click", togglePlayback);
document.getElementById("restart-scene").addEventListener("click", () => {
  stopPlayback();
  moveScene(0);
});
document.querySelectorAll(".story-step").forEach((button) => {
  button.addEventListener("click", () => moveScene(Number(button.dataset.scene)));
});
document.getElementById("effects-toggle").addEventListener("change", (event) => {
  effectsEnabled = event.target.checked;
  if (currentPokemon) renderWorldDistribution(currentPokemon);
  renderScene();
});
elements.gameStart.addEventListener("click", () => {
  if (gameState?.phase === "paused") pauseGame();
  else startGame();
});
elements.gamePause.addEventListener("click", pauseGame);
document.getElementById("game-restart").addEventListener("click", startGame);
document.getElementById("choose-partner").addEventListener("click", () => {
  switchTab("dex");
  elements.featuredGrid.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start"
  });
});
elements.abilityButton.addEventListener("click", usePartnerAbility);
document.querySelectorAll("[data-game-action]").forEach((button) => {
  button.addEventListener("click", () => {
    runGameAction(button.dataset.gameAction);
    if (gameState?.phase === "running") elements.gameBoard.focus({ preventScroll: true });
  });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const openDialog = [elements.worldMapDialog, elements.rootDetailDialog, elements.lightbox]
      .find((dialog) => dialog.open);
    if (openDialog) {
      event.preventDefault();
      openDialog.close();
      return;
    }
  }
  if (document.activeElement !== elements.gameBoard || gameState?.phase !== "running") return;
  const actions = {
    ArrowLeft: "left",
    ArrowRight: "right",
    ArrowDown: "down",
    ArrowUp: "rotate",
    " ": "drop"
  };
  const action = actions[event.key];
  if (action) {
    event.preventDefault();
    runGameAction(action);
  }
});
document.getElementById("reset-record").addEventListener("click", () => {
  record = { bestScore: 0, plays: 0 };
  try {
    localStorage.removeItem("pokemon-star-link-record");
    updateGameRecord();
  } catch (error) {
    elements.gameStatus.textContent = "ブラウザーの記録を削除できませんでした。";
  }
});

initialize();
