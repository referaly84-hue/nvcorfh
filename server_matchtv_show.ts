import type { Express, Request, Response } from "express";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

export interface MatchTvExpertProfile {
  id: string;
  name: string;
  shortName: string;
  isHost?: boolean;
  poolKind?: "core" | "veteran_random" | "referee";
  roleTitle: string;
  badge: string;
  specialty: string;
  speechStyle: string;
  bio: string;
  avatarUrl: string;
  accent: string;
  initials: string;
  forecastStyle: string;
}

export interface MatchTvShowLine {
  id: string;
  index: number;
  actIndex: number;
  actTitle: string;
  speakerId: string;
  speakerName: string;
  speakerRole: string;
  speakerBadge: string;
  accent: string;
  text: string;
  topicTag: string;
  focusComp?: string;
  focusTeamId?: string;
  focusTeamName?: string;
  focusPlayerId?: string;
  focusPlayerName?: string;
  focusFixtureId?: string;
  predictionId?: string;
  durationSec: number;
  startSec: number;
  endSec: number;
}

export interface MatchTvShowAct {
  actIndex: number;
  title: string;
  subtitle: string;
  startSec: number;
  endSec: number;
  replicaCount: number;
}

export interface MatchTvExpertPrediction {
  id: string;
  episodeId: string;
  dateStr: string;
  expertId: string;
  expertName: string;
  expertAccent: string;
  fixtureId: string;
  comp: string;
  compLabel: string;
  homeId: string;
  awayId: string;
  homeName: string;
  awayName: string;
  matchDate: string;
  matchTime: string;
  predHomeGoals: number;
  predAwayGoals: number;
  predictedScore: string;
  predictedOutcome: "1" | "X" | "2";
  scenarioTitle: string;
  scenarioText: string;
  status: "pending" | "exact" | "outcome" | "missed" | "void";
  resultScore?: string;
  pointsEarned: number;
  settledAt?: number;
}

export interface MatchTvThemeSpec {
  id: string;
  dedicationTitle: string;
  dedicationSubtitle: string;
  tagline: string;
  bgStart: string;
  bgMid: string;
  bgEnd: string;
  accentPrimary: string;
  accentSecondary: string;
  badgeBg: string;
}

export interface MatchTvPlayedRoundMeta {
  roundKey: string;
  comp: string;
  compLabel: string;
  roundLabel: string;
  displayTitle: string;
  playedCount: number;
  totalInRound: number;
  isComplete: boolean;
  latestDate: string;
  matchPairs: Array<{
    fixtureId: string;
    homeId?: string;
    awayId?: string;
    homeName: string;
    awayName: string;
    compLabel: string;
    round: string;
    derby?: boolean;
  }>;
}

export interface MatchTvScheduleConfig {
  secondSlotMode: "auto_on_round_or_time" | "fixed_time" | "disabled";
  secondSlotTime: string; // HH:MM MSK
  posterLeadMinutes: number;
}

export interface MatchTvEpisode {
  id: string;
  episodeNumber: number;
  dateStr: string;
  dateLabelRu: string;
  season: string;
  slotType?: "midnight" | "daytime";
  showBrand?: string;
  posterTimeLabel?: string;
  plannedAirAt?: number;
  artworkUrl?: string;
  title: string;
  subtitle: string;
  theme: MatchTvThemeSpec;
  posterHeadline: string;
  posterPreviewText: string;
  posterAgenda: string[];
  posterPublishedAt: number;
  scheduledStartLabel: string;
  createdAt: number;
  airStartedAt: number;
  durationSec: number;
  replicaCount: number;
  avgSecPerReplica: number;
  generatedBy: "ai" | "hybrid" | "engine";
  focusedRound?: MatchTvPlayedRoundMeta;
  upcomingRoundTitle?: string;
  hostId: string;
  panelIds: string[];
  cast: MatchTvExpertProfile[];
  acts: MatchTvShowAct[];
  lines: MatchTvShowLine[];
  predictions: MatchTvExpertPrediction[];
  settledPrevSummary: Array<{
    expertName: string;
    matchTitle: string;
    predictedScore: string;
    resultScore: string;
    status: "exact" | "outcome" | "missed" | "void";
    pointsEarned: number;
  }>;
  highlights: string[];
  todayMatchesPreview: Array<{
    id: string;
    compLabel: string;
    pair: string;
    time: string;
    round: string;
  }>;
  playedMomentsPreview: Array<{
    fixtureId: string;
    compLabel?: string;
    round?: string;
    pair: string;
    score: string;
    keyMoments: string[];
    turningPoint?: string;
    motm?: string;
  }>;
  snapshotMeta: {
    doneMatchesCount: number;
    todayMatchesCount: number;
    upcomingMatchesCount: number;
    transfersCount: number;
    rplLeader?: string;
    fnlLeader?: string;
    topScorer?: string;
    focusedRoundTitle?: string;
  };
}

export interface MatchTvShowContext {
  getDb: () => any;
  save: () => void;
  S: () => string;
  admin: any;
  fail: (res: Response, msg: string, code?: number) => void;
  uid: () => string;
  esc: (s: any) => string;
  tn: (id: string) => string;
  team: (id: string) => any;
  pubTeam: (t: any) => any;
  compName: (f: any) => string;
  roundLabel: (f: any) => string;
  seasonFx: () => any[];
  table: (comp: string) => any[];
  getMatch: (id: string) => any;
  player: (id: string) => any;
  rosterOf: (tid: string) => any[];
  getCoachForTeam: (tid: string) => any;
  ensureNationalTeam: (teamType?: "main" | "u21") => any;
  enrichNationalBreak: (brk: any, teamType?: "main" | "u21") => any;
  nowMskParts: () => { dateStr: string; hour: number; minute: number };
  ruDateStr: (dateStr: string) => string;
  hasLlmKeys: () => boolean;
  llmJSON: (sys: string, user: string, opts?: any) => Promise<any>;
  runWithAiCtx: <T>(cap: number, fn: () => Promise<T>) => Promise<T>;
  renderSvgToPngBuffer?: (svg: string, width?: number) => Promise<Buffer>;
  resolveTeamLogoUri?: (teamIdOrName: string) => Promise<string | undefined>;
  getTeamColors?: (teamName: string) => { primary: string; secondary: string };
  deliverShowToTelegram?: (payload: {
    episode: MatchTvEpisode;
    posterBuffer?: Buffer;
    actIndex?: number;
    textHtml: string;
    captionHtml?: string;
    kind: string;
  }) => Promise<boolean>;
  isTelegramNightlyShowEnabled?: () => boolean;
}

export const MATCHTV_EXPERTS: MatchTvExpertProfile[] = [
  {
    id: "cherdantsev",
    name: "Георгий Черданцев",
    shortName: "Черданцев",
    poolKind: "core",
    roleTitle: "Участник студии · драматургия и нерв игры",
    badge: "Студия ТВ",
    accent: "#b91c1c",
    initials: "ГЧ",
    avatarUrl: "/assets/aistudio/Georgiy_Cherdantsev_9f2150de.jpg",
    specialty: "Главные вывески тура, эмоции, переломные минуты и живые споры",
    speechStyle:
      "Говорит живо, образно и с нервом, сразу ловит драму момента и задаёт острые вопросы коллегам; может эмоционально вспыхнуть из-за концовки или спорного гола, но мгновенно подхватывает чужую мысль и перекидывает мостик к следующему матчу.",
    bio: "Открывает дискуссию, задаёт темп разговора в студии и сам активно вступает в споры о тактике, характере команд и исходах матчей.",
    forecastStyle: "Ждёт ярких сценариев, волевых побед и драматичных концовок (2:1, 3:2).",
  },
  {
    id: "shnyakin",
    name: "Дмитрий Шнякин",
    shortName: "Шнякин",
    poolKind: "core",
    roleTitle: "Участник студии · сюжеты, детали и статистика",
    badge: "Студия ТВ",
    accent: "#7c3aed",
    initials: "ДШ",
    avatarUrl: "/assets/aistudio/2e8ebf1efb61bb6b68f0347d1d691dfe65fe9d61c5cb7404726367_7dd85998.jpg",
    specialty: "Детали игроков, психология раздевалки, серии и точная фактура",
    speechStyle:
      "Быстрый, ироничный и наблюдательный: цепляется за язык тела футболистов, скрытые статистические серии, реакции тренеров на бровке и удачные/неудачные замены; органично продолжает тезис собеседника живым примером.",
    bio: "Собирает человеческие истории, тонкие игровые наблюдения и точные факты сезона, связывая цифры таблицы с происходящим на поле.",
    forecastStyle: "Ищет баланс между игровой формой лидеров и скрытой статистикой (2:1, 1:1, 2:2).",
  },
  {
    id: "pisarev",
    name: "Николай Писарев",
    shortName: "Писарев",
    poolKind: "core",
    roleTitle: "Тренерский взгляд · схемы, структура и замены",
    badge: "Тренерский взгляд",
    accent: "#0f766e",
    initials: "НП",
    avatarUrl: "/assets/aistudio/otmazatsya-prosche-pisarev-s_318758e4.jpg",
    specialty: "Построение линий, прессинг, перестроения и работа тренерских штабов",
    speechStyle:
      "Взвешенный, обстоятельный, с интонацией практикующего тренера: раскладывает эпизод через расстояния между линиями, выбор позиции опорников, ширину атаки и своевременность замен. Не кричит, а аргументирует по делу.",
    bio: "Даёт студии спокойный тренерский фундамент: объясняет, почему сломалась структура игры, кто проиграл центр поля и что изменил перерыв.",
    forecastStyle: "Опирается на организацию обороны и класс состава (1:0, 2:0, 1:1).",
  },
  {
    id: "shirokov",
    name: "Роман Широков",
    shortName: "Широков",
    poolKind: "core",
    roleTitle: "Экс-капитан сборной · жёсткая прямота и футбольный ум",
    badge: "Бывший капитан",
    accent: "#2563eb",
    initials: "РШ",
    avatarUrl: "/assets/aistudio/roman-shirokov-ne-skazal-by-_8b98b888.jpg",
    specialty: "Качество решений с мячом, самоотдача звёзд и разбор ошибок без скидок",
    speechStyle:
      "Прямолинейный, колючий, с лёгким сарказмом: не сглаживает углы, сразу называет безалаберность безалаберностью, придирается к плохому первому пасу и потере концентрации в штрафной, часто поддевая более мягких коллег.",
    bio: "Отвечает за честный, нелицеприятный разбор решений на поле — оценивает футбольный интеллект игроков и реальный уровень претензий фаворитов.",
    forecastStyle: "Скептичен к переоценённым фаворитам, ждёт прагматизма и осечек (1:1, 1:2, 2:0).",
  },
  {
    id: "lovchev",
    name: "Евгений Ловчев",
    shortName: "Ловчев",
    poolKind: "veteran_random",
    roleTitle: "Легенда футбола · характер, нерв и совесть на поле",
    badge: "Характер и школа",
    accent: "#d97706",
    initials: "ЕЛ",
    avatarUrl: "/assets/aistudio/22f97f_no_logo_no_text_d0e2cf67.jpg",
    specialty: "Бойцовские качества, единоборства, отношение к болельщикам и игра сердцем",
    speechStyle:
      "Эмоциональный, искренний, живой разговорник старой школы: говорит простым, сочным языком («ну ты посмотри, как он ногу убрал!»), судит по глазам игроков, страсти в стыках и ответственности перед трибунами.",
    bio: "Входит в эфир случайным выбором из пары ветеранов; привносит живой нерв, разговор о характере и бескомпромиссную оценку самоотдачи.",
    forecastStyle: "Верит в характер хозяев, домашние трибуны и боевые победы (2:1, 1:0, 1:1).",
  },
  {
    id: "bubnov",
    name: "Александр Бубнов",
    shortName: "Бубнов",
    poolKind: "veteran_random",
    roleTitle: "Экс-игрок сборной · ТТД, брак и жёсткая дисциплина",
    badge: "Разбор ТТД",
    accent: "#dc2626",
    initials: "АБ",
    avatarUrl: "/assets/aistudio/Alexander_Bubnov_in_Moscow_Feb2015__cropped__31082582.jpg",
    specialty: "Объём ТТД, процент брака, провалы опорной зоны и строгая оценка игроков",
    speechStyle:
      "Громогласный, категоричный, бескомпромиссный: оперирует процентом брака и ТТД, рубит с плеча провалы в обороне и может прямо в студии поставить жёсткую «двойку» за потерю концентрации, горячо споря с оппонентами.",
    bio: "Входит в эфир случайным выбором из пары ветеранов; проверяет каждую команду на брак в передачах, компактность и игровую дисциплину.",
    forecastStyle: "Ставит на дисциплину, минимум брака и строгий счёт (2:0, 1:0, 0:0).",
  },
  {
    id: "lapochkin",
    name: "Сергей Лапочкин",
    shortName: "Лапочкин",
    poolKind: "referee",
    roleTitle: "Судейский эксперт · бывший арбитр ФИФА",
    badge: "Судейство · ФИФА",
    accent: "#0284c7",
    initials: "СЛ",
    avatarUrl: "/assets/aistudio/ef5e1606644a9fdce96a8f656365c661660860af8b29c337858698_a856ad03.jpg",
    specialty: "Спорные пенальти, красные карточки, трактовки игры рукой и протокол VAR",
    speechStyle:
      "Спокойный, точный, с выдержкой бывшего арбитра ФИФА: не уходит в эмоции, а разбирает каждый спорный свисток, положение рук, интенсивность контакта и логику вмешательства VAR, спокойно отвечая на наскоки экспертов.",
    bio: "Подключается к программе для профессионального судейского разбора спорных моментов, карточек, пенальти и решений видеоассистентов.",
    forecastStyle: "Оценивает матчи через риск карточек, стандартов и градус единоборств.",
  },
];

const EXPERT_MAP = new Map(MATCHTV_EXPERTS.map((x) => [x.id, x]));

const MAX_STORED_EPISODES = 3;
const TARGET_REPLICAS_MIN = 325;
const TARGET_REPLICAS_MAX = 350;
const TARGET_REPLICAS_IDEAL = 338;

const ACT_DEFS = [
  { actIndex: 0, title: "Приветствие, обзор тура, таблицы и итоги прогнозов", subtitle: "Знакомство со студией и участниками, краткий обзор результатов и таблицы, дискуссия и прошлые прогнозы" },
  { actIndex: 1, title: "Последовательный подробный разбор матчей тура", subtitle: "Впечатления, тактический анализ, ключевые эпизоды и переломные моменты каждой игры" },
  { actIndex: 2, title: "Судейство и спорные эпизоды с Сергеем Лапочкиным", subtitle: "Разбор пенальти, карточек, работы арбитров, протокола VAR и жаркие споры в студии" },
  { actIndex: 3, title: "Интервью и состояние игроков: до, в перерыве и после матчей", subtitle: "Короткий разбор слов тренеров и футболистов, их ожиданий, эмоций и физического тонуса" },
  { actIndex: 4, title: "Таблицы, расклады команд, бомбардиры и сборная", subtitle: "Турнирные расклады в Кубке России, РПЛ и ФНЛ, шансы претендентов, снайперы, рынок и сборная" },
  { actIndex: 5, title: "Превью следующего тура и прогнозы экспертов", subtitle: "Ожидания от ближайших игр, разбор турнирных сценариев, споры и точные счёта" },
];

const ALLOWED_TV_COMPS = new Set(["rpl", "fnl", "cup", "supercup", "national", "national_u21", "2la_gold", "2la_silver", "media"]);

function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function makeRng(seedStr: string) {
  let s = hashStr(seedStr) || 1234567;
  return () => {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function estimateReplicaSec(text: string): number {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean).length;
  const raw = Math.round(2.0 + words / 2.8);
  return Math.max(4, Math.min(75, raw));
}

function compLabelRu(comp: string): string {
  const map: Record<string, string> = {
    rpl: "РПЛ",
    fnl: "Первая лига (ФНЛ)",
    cup: "Кубок России",
    supercup: "Суперкубок России",
    national: "Сборная России",
    national_u21: "Сборная U21",
    "2la_gold": "Вторая лига А · Золото",
    "2la_silver": "Вторая лига А · Серебро",
    media: "Медиалига",
  };
  return map[comp] || comp.toUpperCase();
}

function compPriority(comp: string): number {
  if (comp === "rpl") return 1;
  if (comp === "cup") return 2;
  if (comp === "supercup") return 3;
  if (comp === "fnl") return 4;
  if (comp === "national" || comp === "national_u21") return 5;
  return 6;
}

function clampText(raw: string, maxLen: number): string {
  const s = String(raw || "").replace(/\s+/g, " ").trim();
  if (s.length <= maxLen) return s;
  return `${s.slice(0, Math.max(1, maxLen - 1)).trimEnd()}…`;
}

/** Гарантирует отсутствие спойлерных счётов (вроде 6:2, 2:1, 0:0) на афише программы */
function stripPosterSpoilers(raw: string): string {
  return String(raw || "")
    .replace(/\(\s*\d+\s*:\s*\d+(?:\s*,?\s*пен\.?\s*\d+\s*:\s*\d+)?\s*\)/gi, "")
    .replace(/(?<!\d)(?<!00:)\b\d{1,2}\s*:\s*\d{1,2}\b(?!\s*МСК)/gi, "")
    .replace(/\s{2,}/g, " ")
    .replace(/\s+([,.;!?])/g, "$1")
    .trim();
}

export function createMatchTvController(ctx: MatchTvShowContext) {
  let activeTelegramTimers: ReturnType<typeof setTimeout>[] = [];
  let generationInflight: Promise<MatchTvEpisode> | null = null;

  function normalizeHHMM(raw: any, fallback = "18:00"): string {
    const m = String(raw || "").trim().match(/^(\d{1,2}):(\d{1,2})$/);
    if (!m) return fallback;
    const h = Math.max(0, Math.min(23, Number(m[1])));
    const min = Math.max(0, Math.min(59, Number(m[2])));
    return `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
  }

  function addMinutesToHHMM(hhmm: string, deltaMin: number): string {
    const clean = normalizeHHMM(hhmm, "00:01");
    const h = Number(clean.slice(0, 2));
    const m = Number(clean.slice(3, 5));
    const total = ((h * 60 + m + deltaMin) % 1440 + 1440) % 1440;
    const nh = Math.floor(total / 60);
    const nm = total % 60;
    return `${String(nh).padStart(2, "0")}:${String(nm).padStart(2, "0")}`;
  }

  function mskTimeToEpoch(dateStr: string, hhmm: string): number {
    const clean = normalizeHHMM(hhmm, "00:05");
    return new Date(`${dateStr}T${clean}:00+03:00`).getTime();
  }

  interface EpisodeSlotMeta {
    slotType: "midnight" | "daytime";
    showBrand: string;
    posterHHMM: string;
    airHHMM: string;
    posterTimeLabel: string;
    scheduledStartLabel: string;
    isNight: boolean;
  }

  function buildSlotMeta(opts?: {
    slotType?: "midnight" | "daytime";
    posterHHMM?: string;
    leadMinutes?: number;
  }): EpisodeSlotMeta {
    const slotType = opts?.slotType === "daytime" ? "daytime" : "midnight";
    const lead = Math.max(1, Math.min(30, Number(opts?.leadMinutes || 4)));
    if (slotType === "daytime") {
      const posterHHMM = normalizeHHMM(opts?.posterHHMM, "18:00");
      const airHHMM = addMinutesToHHMM(posterHHMM, lead);
      const hourNum = Number(airHHMM.slice(0, 2));
      const showBrand = hourNum >= 17 ? "Вечерний разбор" : "Дневной разбор";
      return {
        slotType: "daytime",
        showBrand,
        posterHHMM,
        airHHMM,
        posterTimeLabel: `${posterHHMM} МСК`,
        scheduledStartLabel: `${airHHMM} МСК`,
        isNight: false,
      };
    }
    return {
      slotType: "midnight",
      showBrand: "Ночной разбор",
      posterHHMM: "00:01",
      airHHMM: "00:05",
      posterTimeLabel: "00:01 МСК",
      scheduledStartLabel: "00:05 МСК",
      isNight: true,
    };
  }

  const backdropDataUriCache = new Map<string, string>();
  const BASE_MODULE_DIR = path.dirname(fileURLToPath(import.meta.url));

  function resolvePosterArtworkInfo(themeId?: string, slotType?: "midnight" | "daytime"): { publicUrl: string; fileName: string } {
    let fileName = "poster_night_derby_1796060063361.jpg";
    if (slotType === "daytime" || themeId === "fnl_cup_grit") {
      fileName = "poster_daytime_golden_1796060064270.jpg";
    } else if (themeId === "crown_race") {
      fileName = "poster_emerald_crown_1796060063410.jpg";
    } else if (themeId === "moments_var" || themeId === "scorers_spotlight") {
      fileName = "poster_studio_azure_1796060063270.jpg";
    }
    return {
      publicUrl: `/src/assets/images/${fileName}`,
      fileName,
    };
  }

  function loadPosterArtworkDataUri(themeId?: string, slotType?: "midnight" | "daytime"): string | undefined {
    const info = resolvePosterArtworkInfo(themeId, slotType);
    const cached = backdropDataUriCache.get(info.fileName);
    if (cached) return cached;
    const candidates = [
      path.join(BASE_MODULE_DIR, "src", "assets", "images", info.fileName),
      path.join(process.cwd(), "src", "assets", "images", info.fileName),
      path.join(BASE_MODULE_DIR, "dist", "src", "assets", "images", info.fileName),
      path.join(process.cwd(), "dist", "src", "assets", "images", info.fileName),
    ];
    for (const fp of candidates) {
      try {
        if (fs.existsSync(fp) && fs.statSync(fp).isFile()) {
          const buf = fs.readFileSync(fp);
          if (buf.length > 0) {
            const uri = `data:image/jpeg;base64,${buf.toString("base64")}`;
            backdropDataUriCache.set(info.fileName, uri);
            return uri;
          }
        }
      } catch {
        /* try next path */
      }
    }
    return undefined;
  }

  const PORTRAITS_DIR = path.resolve(process.cwd(), "data", "tv-portraits");

  function ensureStore() {
    const db = ctx.getDb();
    if (!db.matchTvShows || typeof db.matchTvShows !== "object") {
      db.matchTvShows = {
        episodes: [],
        expertStats: {},
        expertOverrides: {},
        lastPosterDate: "",
        lastShowAirDate: "",
        lastDaytimePosterDate: "",
        lastDaytimeShowAirDate: "",
        scheduleConfig: {
          secondSlotMode: "auto_on_round_or_time",
          secondSlotTime: "18:00",
          posterLeadMinutes: 4,
        },
      };
    }
    if (!Array.isArray(db.matchTvShows.episodes)) db.matchTvShows.episodes = [];
    if (db.matchTvShows.episodes.length > MAX_STORED_EPISODES) {
      db.matchTvShows.episodes = db.matchTvShows.episodes.slice(0, MAX_STORED_EPISODES);
    }
    if (!db.matchTvShows.expertStats || typeof db.matchTvShows.expertStats !== "object") {
      db.matchTvShows.expertStats = {};
    }
    if (!db.matchTvShows.expertOverrides || typeof db.matchTvShows.expertOverrides !== "object") {
      db.matchTvShows.expertOverrides = {};
    }
    const sc = db.matchTvShows.scheduleConfig || {};
    db.matchTvShows.scheduleConfig = {
      secondSlotMode: ["auto_on_round_or_time", "fixed_time", "disabled"].includes(sc.secondSlotMode)
        ? sc.secondSlotMode
        : "auto_on_round_or_time",
      secondSlotTime: normalizeHHMM(sc.secondSlotTime, "18:00"),
      posterLeadMinutes: Math.max(1, Math.min(30, Number(sc.posterLeadMinutes || 4))),
    };
    return db.matchTvShows as {
      episodes: MatchTvEpisode[];
      expertStats: Record<
        string,
        {
          expertId: string;
          expertName: string;
          accent: string;
          avatarUrl?: string;
          totalPredictions: number;
          exactHits: number;
          outcomeHits: number;
          missed: number;
          points: number;
          accuracyPct: number;
        }
      >;
      expertOverrides: Record<string, Partial<MatchTvExpertProfile> & { updatedAt?: number }>;
      lastPosterDate?: string;
      lastShowAirDate?: string;
      lastDaytimePosterDate?: string;
      lastDaytimeShowAirDate?: string;
      scheduleConfig: MatchTvScheduleConfig;
    };
  }

  function getExpertProfile(id: string): (MatchTvExpertProfile & { _customized?: boolean }) | undefined {
    const base = EXPERT_MAP.get(id);
    if (!base) return undefined;
    const store = ensureStore();
    const ov = store.expertOverrides?.[id];
    if (!ov || typeof ov !== "object") return { ...base, _customized: false };
    const { updatedAt: _u, ...fields } = ov;
    const hasCustom = Object.keys(fields).length > 0;
    return {
      ...base,
      ...fields,
      id: base.id,
      poolKind: base.poolKind,
      _customized: hasCustom,
    };
  }

  function getAllExpertsCatalog(): Array<MatchTvExpertProfile & { _customized?: boolean }> {
    return MATCHTV_EXPERTS.map((x) => getExpertProfile(x.id) || { ...x, _customized: false });
  }

  function isSafeAvatarUrl(raw: string): boolean {
    const s = String(raw || "").trim();
    if (!s) return true;
    if (/^\/(?!\/)[^\s<>"'`\\]+$/i.test(s) && !s.includes("..")) return true;
    try {
      const u = new URL(s);
      return u.protocol === "http:" || u.protocol === "https:";
    } catch {
      return false;
    }
  }

  function saveUploadedExpertAvatar(expertId: string, dataUrl: string): string | null {
    const m = String(dataUrl || "").trim().match(/^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=\r\n]+)$/i);
    if (!m) return null;
    const rawExt = m[1].toLowerCase();
    const ext = rawExt === "jpeg" ? "jpg" : rawExt;
    const buf = Buffer.from(m[2].replace(/\s+/g, ""), "base64");
    if (!buf.length || buf.length > 2.5 * 1024 * 1024) return null;
    fs.mkdirSync(PORTRAITS_DIR, { recursive: true });
    const safeId = expertId.replace(/[^a-z0-9_-]/gi, "").slice(0, 24) || "expert";
    const fileName = `${safeId}_${Date.now()}_${crypto.randomBytes(4).toString("hex")}.${ext}`;
    const destPath = path.resolve(PORTRAITS_DIR, fileName);
    if (!destPath.startsWith(PORTRAITS_DIR + path.sep)) return null;
    fs.writeFileSync(destPath, buf);
    return `/api/tv/expert-avatar/${fileName}`;
  }

  function stripExpertPortraitForPublic<T extends Record<string, any>>(ex: T): T {
    return {
      ...ex,
      specialty: "",
      speechStyle: "",
      bio: "",
      forecastStyle: "",
      _customized: undefined,
    };
  }

  function rebuildExpertStats() {
    const store = ensureStore();
    const stats: Record<string, any> = {};
    for (const ex of getAllExpertsCatalog()) {
      if (ex.poolKind === "referee") continue;
      stats[ex.id] = {
        expertId: ex.id,
        expertName: ex.name,
        accent: ex.accent,
        avatarUrl: ex.avatarUrl,
        totalPredictions: 0,
        exactHits: 0,
        outcomeHits: 0,
        missed: 0,
        points: 0,
        accuracyPct: 0,
      };
    }
    for (const ep of store.episodes) {
      for (const p of ep.predictions || []) {
        const prof = getExpertProfile(p.expertId);
        if (!prof || prof.poolKind === "referee") continue;
        if (!stats[p.expertId]) {
          stats[p.expertId] = {
            expertId: p.expertId,
            expertName: prof.name,
            accent: prof.accent,
            avatarUrl: prof.avatarUrl,
            totalPredictions: 0,
            exactHits: 0,
            outcomeHits: 0,
            missed: 0,
            points: 0,
            accuracyPct: 0,
          };
        }
        const st = stats[p.expertId];
        if (p.status === "pending" || p.status === "void") continue;
        st.totalPredictions++;
        if (p.status === "exact") {
          st.exactHits++;
          st.points += 3;
        } else if (p.status === "outcome") {
          st.outcomeHits++;
          st.points += 1;
        } else {
          st.missed++;
        }
        st.accuracyPct = st.totalPredictions > 0
          ? Math.round(((st.exactHits + st.outcomeHits) / st.totalPredictions) * 100)
          : 0;
      }
    }
    store.expertStats = stats;
  }

  function evaluatePredictionOutcome(
    pred: MatchTvExpertPrediction,
    fx: any
  ): { status: "exact" | "outcome" | "missed" | "void"; pointsEarned: number; resultScore: string } | null {
    if (!fx || (fx.status !== "done" && fx.status !== "cancelled")) return null;
    if (fx.status === "cancelled") {
      return { status: "void", pointsEarned: 0, resultScore: "Отменён" };
    }
    const hg = Number(fx.hg);
    const ag = Number(fx.ag);
    if (!Number.isFinite(hg) || !Number.isFinite(ag)) return null;
    const score = `${hg}:${ag}${fx.pen ? ` (пен. ${fx.pen.hg}:${fx.pen.ag})` : ""}`;
    const realOutcome: "1" | "X" | "2" = hg > ag ? "1" : ag > hg ? "2" : "X";

    if (hg === pred.predHomeGoals && ag === pred.predAwayGoals) {
      return { status: "exact", pointsEarned: 3, resultScore: score };
    }
    if (realOutcome === pred.predictedOutcome) {
      return { status: "outcome", pointsEarned: 1, resultScore: score };
    }
    return { status: "missed", pointsEarned: 0, resultScore: score };
  }

  function settlePendingPredictions(): MatchTvEpisode["settledPrevSummary"] {
    const store = ensureStore();
    const db = ctx.getDb();
    const allFx = Array.isArray(db.fixtures) ? db.fixtures : [];
    const fxMap = new Map<string, any>();
    for (const f of allFx) fxMap.set(f.id, f);

    for (const ntType of ["main", "u21"] as const) {
      const nt = ctx.ensureNationalTeam(ntType);
      for (const m of nt?.current?.matches || []) {
        const fid = `nt_${ntType}_${m.id}`;
        if (m.done || m.status === "done") {
          fxMap.set(fid, {
            id: fid,
            status: "done",
            hg: Number(m.home ? m.goalsFor : m.goalsAgainst),
            ag: Number(m.home ? m.goalsAgainst : m.goalsFor),
          });
        }
      }
    }

    const newlySettled: MatchTvEpisode["settledPrevSummary"] = [];
    let changed = false;

    for (const ep of store.episodes) {
      for (const p of ep.predictions || []) {
        if (p.status !== "pending") continue;
        const fx = fxMap.get(p.fixtureId);
        const res = evaluatePredictionOutcome(p, fx);
        if (!res) continue;
        p.status = res.status;
        p.pointsEarned = res.pointsEarned;
        p.resultScore = res.resultScore;
        p.settledAt = Date.now();
        changed = true;
        newlySettled.push({
          expertName: p.expertName,
          matchTitle: `${p.homeName} — ${p.awayName}`,
          predictedScore: p.predictedScore,
          resultScore: res.resultScore,
          status: res.status,
          pointsEarned: res.pointsEarned,
        });
      }
    }

    if (changed) {
      rebuildExpertStats();
      ctx.save();
    }
    return newlySettled;
  }

  function extractMatchMoments(f: any, m: any): {
    keyMoments: string[];
    timelineMoments: string[];
    scorers: string[];
    cards: string[];
    varEpisodes: string[];
    substitutions: string[];
    savesCount: number;
    turningPoint: string;
    halftimeScore: string;
    penScore: string;
    statsSummary: string;
    tacticsHome: string;
    tacticsAway: string;
    coachHome: string;
    coachAway: string;
    homeKeyPlayers: string[];
    awayKeyPlayers: string[];
    preCoachHome: string;
    preCoachAway: string;
    preQuoteHome: string;
    preQuoteAway: string;
    htPlayerHome: string;
    htPlayerAway: string;
    halftimeQuoteHome: string;
    halftimeQuoteAway: string;
    postCoachHome: string;
    postCoachAway: string;
    postQuoteHome: string;
    postQuoteAway: string;
    motm: string;
    motmRating: number | null;
    motmMood: string;
    motmQuote: string;
    topPerformers: string[];
    lowPerformers: string[];
    halftimeAdjustments: string;
    chosenScenario: string;
    coachNote: string;
    refereeName: string;
    varReferee: string;
    refereeRating: number | null;
    refereeSummary: string;
    weather: string;
  } {
    const events: any[] = Array.isArray(m?.events) ? m.events : [];
    const homeName = ctx.tn(f.home);
    const awayName = ctx.tn(f.away);
    const keyMoments: string[] = [];
    const timelineMoments: string[] = [];
    const scorers: string[] = [];
    const cards: string[] = [];
    const varEpisodes: string[] = [];
    const substitutions: string[] = [];
    let savesCount = 0;
    let turningPoint = "";
    let htH = 0;
    let htA = 0;
    let passedHt = false;

    const resolveSideTeam = (ev: any): string => {
      if (ev.teamName) return String(ev.teamName);
      if (ev.team === "home") return homeName;
      if (ev.team === "away") return awayName;
      if (ev.teamId) return ctx.tn(ev.teamId);
      return "";
    };

    const resolvePlayerNameById = (pid: any): string => {
      if (!pid) return "";
      const p = ctx.player(String(pid));
      return p?.name ? String(p.name).trim() : "";
    };

    for (const ev of events) {
      const minNum = Number(ev.min ?? ev.minute ?? NaN);
      const min = Number.isFinite(minNum) ? minNum : (ev.min ?? ev.minute ?? "");
      const minTag = min !== "" ? `${min}'` : "";
      const type = String(ev.type || "").toLowerCase();
      const playersArr: string[] = Array.isArray(ev.players) ? ev.players.filter(Boolean).map(String) : [];
      const pidsArr: string[] = Array.isArray(ev.pids) ? ev.pids.filter(Boolean).map(String) : [];
      const player = String(
        playersArr[0] ||
        ev.playerName ||
        ev.player ||
        ev.person ||
        resolvePlayerNameById(pidsArr[0] || ev.playerId || ev.pid) ||
        ""
      ).trim();
      const assist = String(
        playersArr[1] ||
        ev.assistName ||
        resolvePlayerNameById(pidsArr[1] || ev.assistId) ||
        ""
      ).trim();
      const teamName = resolveSideTeam(ev);
      const rawDesc = String(ev.text || ev.desc || "").replace(/\s+/g, " ").trim();
      const descShort = rawDesc ? rawDesc.slice(0, 150) : "";

      if (type === "halftime") {
        passedHt = true;
        timelineMoments.push(`45' Перерыв (${htH}:${htA})`);
        continue;
      }

      if (type === "goal" || type === "pen" || type === "penalty_goal" || type === "owngoal" || type === "own_goal") {
        const isPen = type === "pen" || type === "penalty_goal" || /пенальти/i.test(rawDesc);
        const isOg = type === "owngoal" || type === "own_goal";
        if (!passedHt && (!Number.isFinite(minNum) || minNum <= 45)) {
          if (ev.team === "home") htH++;
          else if (ev.team === "away") htA++;
        }
        const label = `${minTag} ⚽ ${player || "Гол"}${assist ? ` (пас: ${assist})` : ""}${isPen ? " [пен.]" : isOg ? " [автогол]" : ""}${teamName ? ` — ${teamName}` : ""}${descShort ? ` (${descShort})` : ""}`;
        scorers.push(`${player || "Гол"} (${minTag}${assist ? `, пас: ${assist}` : ""}${isPen ? ", пен." : isOg ? ", авт." : ""}${teamName ? `, ${teamName}` : ""})`);
        keyMoments.push(label);
        timelineMoments.push(label);
        if (isPen) varEpisodes.push(`${minTag} Пенальти: ${player || "удар с точки"}${teamName ? ` (${teamName})` : ""}${descShort ? ` — ${descShort}` : ""}`);
        if (Number(minNum) >= 65 || !turningPoint) {
          turningPoint = label;
        }
      } else if (type === "red" || type === "red_card" || type === "second_yellow") {
        const cLabel = `${minTag} 🟥 Удаление: ${player || "игрок"}${teamName ? ` (${teamName})` : ""}${descShort ? ` — ${descShort}` : ""}`;
        cards.push(cLabel);
        varEpisodes.push(cLabel);
        keyMoments.push(cLabel);
        timelineMoments.push(cLabel);
        turningPoint = cLabel;
      } else if (type === "yellow" || type === "yellow_card") {
        const yLabel = `${minTag} 🟨 Предупреждение: ${player || "игрок"}${teamName ? ` (${teamName})` : ""}${descShort ? ` — ${descShort}` : ""}`;
        if (cards.length < 6) cards.push(yLabel);
      } else if (type === "var" || type === "var_cancel" || type === "penalty" || type === "penalty_miss" || type === "missed_pen" || type === "ref_error") {
        const fallbackDesc =
          type.includes("miss")
            ? `Нереализованный пенальти (${player || teamName})`
            : type === "var_cancel"
              ? `Отмена эпизода после просмотра VAR (${teamName || player})`
              : type === "ref_error"
                ? `Спорное судейское решение (${teamName})`
                : `Ключевой эпизод VAR / пенальти (${player || teamName})`;
        const vLabel = `${minTag} 📺 ${descShort || fallbackDesc}`;
        varEpisodes.push(vLabel);
        keyMoments.push(vLabel);
        timelineMoments.push(vLabel);
        turningPoint = vLabel;
      } else if (type === "save" || type === "big_save") {
        savesCount++;
        const sLabel = `${minTag} 🧤 Сейв вратаря ${player || ""}${teamName ? ` (${teamName})` : ""}${descShort ? ` — ${descShort}` : ""}`;
        if (keyMoments.length < 10) keyMoments.push(sLabel);
        if (timelineMoments.length < 16) timelineMoments.push(sLabel);
      } else if (type === "chance" || type === "woodwork" || type === "crossbar" || type === "post" || (type === "shot" && Number(ev.xg || 0) >= 0.18)) {
        const chLabel = `${minTag} 🎯 Опасный момент${player ? ` (${player}` : ""}${teamName ? `${player ? ", " : " ("}${teamName})` : player ? ")" : ""}: ${descShort || "удар в каркас / острый момент"}`;
        if (keyMoments.length < 10) keyMoments.push(chLabel);
        if (timelineMoments.length < 16) timelineMoments.push(chLabel);
      } else if (type === "sub") {
        const subText = `${minTag} 🔄 Замена (${teamName || "команда"}): ${player ? `вышел ${player}` : ""}${assist ? ` вместо ${assist}` : ""}${!player && descShort ? descShort : ""}`;
        if (substitutions.length < 6) substitutions.push(subText);
        if (timelineMoments.length < 16) timelineMoments.push(subText);
      } else if (type === "injury") {
        const injLabel = `${minTag} 🩹 Травма: ${player || "игрок"}${teamName ? ` (${teamName})` : ""}${descShort ? ` — ${descShort}` : ""}`;
        if (timelineMoments.length < 16) timelineMoments.push(injLabel);
      }
    }

    const hg = Number(f.hg || 0);
    const ag = Number(f.ag || 0);
    const halftimeScore = Array.isArray(f.ht) && f.ht.length >= 2
      ? `${Number(f.ht[0])}:${Number(f.ht[1])}`
      : `${htH}:${htA}`;
    const penScore = f.pen ? `${Number(f.pen.hg || 0)}:${Number(f.pen.ag || 0)}` : "";

    if (!keyMoments.length) {
      if (hg + ag === 0) {
        keyMoments.push("Плотная позиционная борьба в середине поля и надёжная игра вратарей на выходах");
        turningPoint = "Финальная десятиминутка с серией стандартов и плотной борьбой в штрафной без взятия ворот";
      } else {
        keyMoments.push(`Счёт ${hg}:${ag} (после 1-го тайма ${halftimeScore}): решающий отрезок во втором тайме и высокий темп на флангах`);
        turningPoint = `Ключевой перелом во втором тайме на отрезке 60'–82', перевернувший ход встречи к итоговым ${hg}:${ag}`;
      }
    }

    const rawStats = m?.stats || f?.st || null;
    const th = rawStats?.teams?.home || rawStats?.home || null;
    const ta = rawStats?.teams?.away || rawStats?.away || null;
    const possArr = Array.isArray(rawStats?.poss) ? rawStats.poss : null;
    let statsSummary = "";
    if (th && ta) {
      const hSh = Number(th.sh ?? th.shots ?? 0);
      const aSh = Number(ta.sh ?? ta.shots ?? 0);
      const hSot = Number(th.sot ?? th.shots_on_target ?? 0);
      const aSot = Number(ta.sot ?? ta.shots_on_target ?? 0);
      const hXg = Number(th.xg ?? 0).toFixed(2);
      const aXg = Number(ta.xg ?? 0).toFixed(2);
      const hPoss = possArr ? Number(possArr[0] ?? 50) : Number(th.possession ?? 50);
      const aPoss = possArr ? Number(possArr[1] ?? (100 - hPoss)) : Number(ta.possession ?? (100 - hPoss));
      const hCo = Number(th.co ?? th.corners ?? 0);
      const aCo = Number(ta.co ?? ta.corners ?? 0);
      const hFo = Number(th.fo ?? th.fouls ?? 0);
      const aFo = Number(ta.fo ?? ta.fouls ?? 0);
      statsSummary = `Владение ${hPoss}%–${aPoss}%, удары ${hSh}(${hSot})–${aSh}(${aSot}), xG ${hXg}–${aXg}, угловые ${hCo}–${aCo}, фолы ${hFo}–${aFo}`;
    }

    const statPlayersRaw: any[] = Array.isArray(rawStats?.players) ? rawStats.players : [];
    const ratingsSource: any[] = Array.isArray(m?.ratings) && m.ratings.length
      ? m.ratings
      : statPlayersRaw.map((ps: any) => ({
          playerId: ps.id || ps.playerId,
          name: ps.n || ps.name || resolvePlayerNameById(ps.id || ps.playerId),
          teamId: ps.teamId || (ps.side === "home" ? f.home : ps.side === "away" ? f.away : undefined),
          teamName: ps.teamName || (ps.side === "home" ? homeName : ps.side === "away" ? awayName : ps.teamId ? ctx.tn(ps.teamId) : ""),
          rating: ps.rating,
          pos: ps.pos,
          g: Number(ps.g || 0),
          a: Number(ps.a || 0),
          sv: Number(ps.sv || 0),
        }));

    const sortedRatings = [...ratingsSource]
      .filter((r) => r && Number.isFinite(Number(r.rating)))
      .sort((a, b) => Number(b.rating) - Number(a.rating));

    const fmtRatingRow = (r: any) => {
      const nm = r.name || r.playerName || resolvePlayerNameById(r.playerId || r.pid) || "Игрок";
      const tm = r.teamName || (r.teamId ? ctx.tn(r.teamId) : "");
      const extras: string[] = [];
      if (Number(r.g || 0) > 0) extras.push(`${r.g}г`);
      if (Number(r.a || 0) > 0) extras.push(`${r.a}п`);
      if (Number(r.sv || 0) >= 3) extras.push(`${r.sv} сейв.`);
      return `${nm}${tm ? ` (${tm})` : ""} — ${Number(r.rating).toFixed(1)}${extras.length ? ` [${extras.join(", ")}]` : ""}`;
    };

    const topPerformers = sortedRatings.slice(0, 4).map(fmtRatingRow);
    const lowPerformers = sortedRatings.length >= 4
      ? sortedRatings.slice(-2).map(fmtRatingRow)
      : [];

    const buildTeamKeyPlayers = (tid: string, sideKey: "home" | "away"): string[] => {
      const sideStats = statPlayersRaw.filter((ps: any) =>
        ps && (ps.teamId === tid || ps.side === sideKey)
      );
      if (sideStats.length) {
        const picked = [...sideStats]
          .sort((a, b) => (Number(b.g || 0) * 3 + Number(b.a || 0) * 2 + Number(b.rating || 6)) - (Number(a.g || 0) * 3 + Number(a.a || 0) * 2 + Number(a.rating || 6)))
          .slice(0, 4);
        const res = picked
          .map((ps: any) => {
            const nm = ps.n || ps.name || resolvePlayerNameById(ps.id || ps.playerId);
            if (!nm) return "";
            const pPos = ps.pos || ctx.player(ps.id || ps.playerId)?.pos || "";
            const rt = Number.isFinite(Number(ps.rating)) ? `, ${Number(ps.rating).toFixed(1)}` : "";
            const ga = Number(ps.g || 0) > 0 || Number(ps.a || 0) > 0 ? `, ${Number(ps.g || 0)}+${Number(ps.a || 0)}` : "";
            return `${nm}${pPos ? ` (${pPos}${rt}${ga})` : ""}`;
          })
          .filter(Boolean);
        if (res.length) return res;
      }
      const roster = ctx.rosterOf(tid) || [];
      if (!roster.length) return [];
      const ssn = ctx.S();
      const sortedRoster = [...roster].sort((a: any, b: any) => {
        const aGa = Number(a?.stats?.[ssn]?.goals || 0) + Number(a?.stats?.[ssn]?.assists || 0);
        const bGa = Number(b?.stats?.[ssn]?.goals || 0) + Number(b?.stats?.[ssn]?.assists || 0);
        return (bGa * 5 + Number(b?.ovr || b?.rating || 60)) - (aGa * 5 + Number(a?.ovr || a?.rating || 60));
      });
      const gk = sortedRoster.find((p: any) => p.pos === "GK" || p.pos === "ВРТ");
      const picks = sortedRoster.filter((p: any) => p !== gk).slice(0, 3);
      if (gk) picks.push(gk);
      return picks
        .map((p: any) => {
          const st = p?.stats?.[ssn] || {};
          const g = Number(st.goals || 0);
          const a = Number(st.assists || 0);
          return `${p.name} (${p.pos || "ИГР"}${g + a > 0 ? `, ${g}+${a}` : ""})`;
        })
        .slice(0, 4);
    };

    const homeKeyPlayers = buildTeamKeyPlayers(f.home, "home");
    const awayKeyPlayers = buildTeamKeyPlayers(f.away, "away");

    const motmId = m?.motm?.id || m?.motm?.playerId || m?.motm?.player?.id || f?.motm?.id || f?.motm?.playerId;
    const motm = String(
      m?.interviews?.motm?.playerName ||
      m?.motm?.player?.name ||
      m?.motm?.name ||
      f?.motm?.name ||
      resolvePlayerNameById(motmId) ||
      ""
    ).trim();
    const motmRating = m?.interviews?.motm?.rating || m?.motm?.player?.rating || m?.motm?.rating || f?.motm?.rating || null;
    const motmMood = String(m?.interviews?.motm?.mood || "").trim();
    const motmQuote = String(m?.interviews?.motm?.quote || m?.aiMotmInterview?.quote || "").replace(/\s+/g, " ").trim().slice(0, 220);

    const coachHome = String(m?.ctx?.coaches?.home?.coach?.name || ctx.getCoachForTeam(f.home)?.name || "").trim();
    const coachAway = String(m?.ctx?.coaches?.away?.coach?.name || ctx.getCoachForTeam(f.away)?.name || "").trim();
    const tacticsHome = String(m?.ctx?.tactics?.home?.formation || m?.ctx?.formation?.home || "").trim();
    const tacticsAway = String(m?.ctx?.tactics?.away?.formation || m?.ctx?.formation?.away || "").trim();

    const preCoachHome = String(m?.interviews?.preMatch?.home?.coachName || coachHome || "").trim();
    const preCoachAway = String(m?.interviews?.preMatch?.away?.coachName || coachAway || "").trim();
    const preQuoteHome = String(m?.interviews?.preMatch?.home?.quote || "").replace(/\s+/g, " ").trim().slice(0, 180);
    const preQuoteAway = String(m?.interviews?.preMatch?.away?.quote || "").replace(/\s+/g, " ").trim().slice(0, 180);

    const htPlayerHome = String(m?.interviews?.halftime?.home?.playerName || resolvePlayerNameById(m?.interviews?.halftime?.home?.playerId) || "").trim();
    const htPlayerAway = String(m?.interviews?.halftime?.away?.playerName || resolvePlayerNameById(m?.interviews?.halftime?.away?.playerId) || "").trim();
    const halftimeQuoteHome = String(m?.interviews?.halftime?.home?.quote || "").replace(/\s+/g, " ").trim().slice(0, 180);
    const halftimeQuoteAway = String(m?.interviews?.halftime?.away?.quote || "").replace(/\s+/g, " ").trim().slice(0, 180);

    const postCoachHome = String(m?.interviews?.postMatch?.home?.coachName || coachHome || "").trim();
    const postCoachAway = String(m?.interviews?.postMatch?.away?.coachName || coachAway || "").trim();
    const postQuoteHome = String(m?.interviews?.postMatch?.home?.quote || "").replace(/\s+/g, " ").trim().slice(0, 220);
    const postQuoteAway = String(m?.interviews?.postMatch?.away?.quote || "").replace(/\s+/g, " ").trim().slice(0, 220);

    const coachNote = postQuoteHome || postQuoteAway || halftimeQuoteHome || preQuoteHome || "";
    const halftimeAdjustments = String(m?.ctx?.halftimeAdjustments || "").replace(/\s+/g, " ").trim().slice(0, 240);
    const chosenScenario = String(m?.ctx?.chosenScenario || "").replace(/\s+/g, " ").trim().slice(0, 200);
    const weather = String(f.weatherShort || f.weather || m?.ctx?.weather?.desc || "").trim();

    const rawRefEval = m?.referee_eval || m?.state_at_end?.referee_eval || m?.refereeEval || null;
    const refereeName = String(f.refereeName || m?.refereeName || "").trim();
    const varReferee = String(f.varReferee || "").trim();
    const refereeRating = rawRefEval?.rating != null ? Number(rawRefEval.rating) : null;
    const refereeSummary = String(rawRefEval?.summary || "").trim().slice(0, 220);

    return {
      keyMoments: keyMoments.slice(0, 10),
      timelineMoments: timelineMoments.slice(0, 16),
      scorers: scorers.slice(0, 8),
      cards: cards.slice(0, 6),
      varEpisodes: varEpisodes.slice(0, 5),
      substitutions: substitutions.slice(0, 6),
      savesCount,
      turningPoint: turningPoint || keyMoments[0],
      halftimeScore,
      penScore,
      statsSummary,
      tacticsHome,
      tacticsAway,
      coachHome,
      coachAway,
      homeKeyPlayers,
      awayKeyPlayers,
      preCoachHome,
      preCoachAway,
      preQuoteHome,
      preQuoteAway,
      htPlayerHome,
      htPlayerAway,
      halftimeQuoteHome,
      halftimeQuoteAway,
      postCoachHome,
      postCoachAway,
      postQuoteHome,
      postQuoteAway,
      motm,
      motmRating,
      motmMood,
      motmQuote,
      topPerformers,
      lowPerformers,
      halftimeAdjustments,
      chosenScenario,
      coachNote: String(coachNote || "").slice(0, 200),
      refereeName,
      varReferee,
      refereeRating,
      refereeSummary,
      weather,
    };
  }

  function prevDayStr(dateStr: string): string {
    try {
      const d = new Date(`${dateStr}T12:00:00Z`);
      d.setUTCDate(d.getUTCDate() - 1);
      return d.toISOString().slice(0, 10);
    } catch {
      return dateStr;
    }
  }

  function buildRoundKey(f: any): string {
    const comp = String(f.comp || "").toLowerCase();
    const cupPath = String(f.cupPath || f.cupStage || "");
    const roundPart = f.round != null ? String(f.round) : String(f.stage || f.label || f.realDate || f.date || "1");
    return `${comp}::${cupPath}::${roundPart}`;
  }

  function listPlayedRounds(): Array<MatchTvPlayedRoundMeta & { rawFixtures: any[] }> {
    const allFx = ctx.seasonFx();
    const totals = new Map<string, number>();
    const doneGroups = new Map<string, any[]>();

    for (const f of allFx) {
      const comp = String(f.comp || "").toLowerCase();
      if (!ALLOWED_TV_COMPS.has(comp)) continue;
      const rk = buildRoundKey(f);
      totals.set(rk, (totals.get(rk) || 0) + 1);
      if (f.status === "done") {
        const arr = doneGroups.get(rk) || [];
        arr.push(f);
        doneGroups.set(rk, arr);
      }
    }

    const out: Array<MatchTvPlayedRoundMeta & { rawFixtures: any[] }> = [];
    for (const [rk, rawList] of doneGroups.entries()) {
      const sorted = [...rawList].sort(
        (a, b) =>
          (b.derby ? 1 : 0) - (a.derby ? 1 : 0) ||
          String(b.realDate || b.date || "").localeCompare(String(a.realDate || a.date || "")) ||
          String(a.realTime || a.time || "").localeCompare(String(b.realTime || b.time || ""))
      );
      const first = sorted[0];
      const comp = String(first.comp || "").toLowerCase();
      const compLabel = compLabelRu(comp);
      const roundLabel = ctx.roundLabel(first);
      const displayTitle = roundLabel.toLowerCase().includes(compLabel.toLowerCase())
        ? roundLabel
        : `${compLabel} · ${roundLabel}`;
      const latestDate = sorted
        .map((x) => String(x.realDate || x.date || ""))
        .filter(Boolean)
        .sort()
        .pop() || "";
      const totalInRound = totals.get(rk) || sorted.length;
      out.push({
        roundKey: rk,
        comp,
        compLabel,
        roundLabel,
        displayTitle,
        playedCount: sorted.length,
        totalInRound,
        isComplete: sorted.length >= totalInRound && totalInRound > 0,
        latestDate,
        matchPairs: sorted.map((f) => ({
          fixtureId: f.id,
          homeId: f.home,
          awayId: f.away,
          homeName: ctx.tn(f.home),
          awayName: ctx.tn(f.away),
          compLabel,
          round: roundLabel,
          derby: !!f.derby,
        })),
        rawFixtures: sorted,
      });
    }

    out.sort((a, b) => {
      const dateCmp = String(b.latestDate || "").localeCompare(String(a.latestDate || ""));
      if (dateCmp !== 0) return dateCmp;
      const compA = a.isComplete && a.playedCount >= 2 ? 1 : 0;
      const compB = b.isComplete && b.playedCount >= 2 ? 1 : 0;
      if (compB !== compA) return compB - compA;
      if (b.playedCount !== a.playedCount) return b.playedCount - a.playedCount;
      return compPriority(a.comp) - compPriority(b.comp);
    });

    return out;
  }

  function getReviewedRoundKeys(): Set<string> {
    const store = ensureStore();
    const out = new Set<string>();
    for (const ep of store.episodes || []) {
      const rk = ep?.focusedRound?.roundKey;
      if (rk) out.add(rk);
    }
    return out;
  }

  function detectDoubleRoundDay(dateStr: string) {
    const allFx = ctx.seasonFx();
    const roundsByCompOnDay = new Map<string, Set<string>>();
    const allRoundsOnDay = new Set<string>();
    const topRoundsOnDay = new Set<string>();
    let hasRemainingToday = false;

    for (const f of allFx) {
      const comp = String(f.comp || "").toLowerCase();
      if (!ALLOWED_TV_COMPS.has(comp)) continue;
      const d = String(f.realDate || f.date || "");
      if (d !== dateStr) continue;
      const rk = buildRoundKey(f);
      allRoundsOnDay.add(rk);
      if (!roundsByCompOnDay.has(comp)) roundsByCompOnDay.set(comp, new Set());
      roundsByCompOnDay.get(comp)!.add(rk);
      if (["rpl", "cup", "supercup", "national"].includes(comp)) {
        topRoundsOnDay.add(rk);
      }
      if (f.status !== "done" && f.status !== "cancelled") {
        hasRemainingToday = true;
      }
    }

    const sameCompDoubleComps: string[] = [];
    for (const [comp, rks] of roundsByCompOnDay.entries()) {
      if (rks.size >= 2) sameCompDoubleComps.push(comp);
    }

    const reviewedKeys = getReviewedRoundKeys();
    const unreviewedCompleteToday = listPlayedRounds().filter(
      (r) => r.latestDate === dateStr && (r.isComplete || r.playedCount >= 2) && !reviewedKeys.has(r.roundKey)
    );

    const isDoubleRoundDay =
      sameCompDoubleComps.length > 0 ||
      topRoundsOnDay.size >= 2 ||
      unreviewedCompleteToday.length >= 2;

    return {
      isDoubleRoundDay,
      sameCompDoubleComps,
      topRoundsCount: topRoundsOnDay.size,
      totalRoundsOnDay: allRoundsOnDay.size,
      unreviewedCompleteTodayCount: unreviewedCompleteToday.length,
      hasRemainingToday,
    };
  }

  function pickTargetPlayedRound(
    rounds: Array<MatchTvPlayedRoundMeta & { rawFixtures: any[] }>,
    preferredRoundKey?: string,
    excludeRoundKeys?: Set<string>
  ) {
    if (!rounds.length) return null;
    if (preferredRoundKey) {
      const exact = rounds.find((r) => r.roundKey === preferredRoundKey);
      if (exact) return exact;
    }
    const unreviewed = excludeRoundKeys && excludeRoundKeys.size
      ? rounds.filter((r) => !excludeRoundKeys.has(r.roundKey))
      : rounds;
    const pool = unreviewed.length ? unreviewed : rounds;
    // Предпочитаем самый свежий неразобранный тур, где сыграно минимум 2 матча
    const multiMatch = pool.find((r) => r.playedCount >= 2);
    return multiMatch || pool[0];
  }

  function computeTournamentScenarios(db: any, allFx: any[], rplTable: any[], fnlTable: any[]) {
    const openFx = allFx.filter((f) => f && f.status !== "done" && f.status !== "cancelled");
    const cupState = db?.cupState2026 || null;

    // 1. Расклады в Кубке России (групповой этап Пути РПЛ 3/2/1/0 очк. + плей-офф)
    const cupGroups: any[] = [];
    if (cupState?.rplGroups && typeof cupState.rplGroups === "object") {
      for (const gid of ["A", "B", "C", "D"]) {
        const g = cupState.rplGroups[gid];
        if (!g || !Array.isArray(g.table) || !g.table.length) continue;
        const rows = [...g.table].sort((a: any, b: any) => Number(a.pos || 99) - Number(b.pos || 99));
        const remGroupFx = openFx
          .filter(
            (f) =>
              f.comp === "cup" &&
              (f.cupPath === "rpl_group" || !f.cupPath) &&
              String(f.groupId || "").toUpperCase() === gid
          )
          .sort((a, b) => Number(a.round || 0) - Number(b.round || 0));

        const maxRounds = 6;
        const maxPlayedInGroup = Math.max(...rows.map((r: any) => Number(r.p || 0)), 0);
        const roundsLeftInGroup = Math.max(0, maxRounds - maxPlayedInGroup);
        const leader = rows[0];
        const second = rows[1] || rows[0];
        const third = rows[2] || rows[rows.length - 1];
        const fourth = rows[3] || rows[rows.length - 1];
        const rivalBestMaxFor1st = Math.max(
          ...rows.slice(1).map((r: any) => Number(r.pts || 0) + Math.max(0, maxRounds - Number(r.p || 0)) * 3),
          0
        );

        const teams = rows.map((r: any, idx: number) => {
          const p = Number(r.p || 0);
          const rem = Math.max(0, maxRounds - p);
          const pts = Number(r.pts || 0);
          const maxPts = pts + rem * 3;
          const teamFx = remGroupFx.filter((f) => f.home === r.id || f.away === r.id);
          const nextOpponents = teamFx.slice(0, 3).map((f) => {
            const oppId = f.home === r.id ? f.away : f.home;
            const isHome = f.home === r.id;
            return `${isHome ? "дома" : "в гостях"} против «${ctx.tn(oppId)}» (${f.round}-й тур)`;
          });

          const gapTo1st = Math.max(0, Number(leader.pts || 0) - pts);
          const gapToTop2 = Math.max(0, Number(second.pts || 0) - pts);
          const gapTo3rd = Math.max(0, Number(third.pts || 0) - pts);
          const canReach1st = maxPts >= Number(leader.pts || 0);
          const canReachTop2 = maxPts >= Number(second.pts || 0);
          const canReach3rd = maxPts >= Number(third.pts || 0);

          let scenario = "";
          if (rem === 0) {
            scenario = `Матчи группы завершены (${pts} очк., ${idx + 1}-е место · ${r.zoneLabel || ""}).`;
          } else if (idx === 0) {
            const clinchPts = Math.max(0, (rivalBestMaxFor1st + 1) - pts);
            if (clinchPts === 0) {
              scenario = `Уже гарантировала 1-е место в группе (${pts} очк.) за ${rem} тур(а) до конца.`;
            } else if (clinchPts <= rem * 3) {
              scenario = `Лидирует с ${pts} очк. За оставшиеся ${rem} тур(а) достаточно набрать ${clinchPts} очк. (с учётом 3 очк. за победу в основное время и 2 очк. по пенальти), чтобы гарантировать 1-е место вне зависимости от конкурентов.`;
            } else {
              const directWith2nd = teamFx.some((f) => f.home === second.id || f.away === second.id);
              scenario = `Идёт 1-й (${pts} очк., осталось ${rem} тур(а), макс. ${maxPts} очк.). Конкурент «${second.name}» (${second.pts} очк., макс. ${Number(second.pts || 0) + Math.max(0, maxRounds - Number(second.p || 0)) * 3} очк.) дышит в спину${directWith2nd ? " — многое решит очная встреча" : ""}; нужна серия побед без потерь.`;
            }
          } else {
            const directWithLeader = teamFx.some((f) => f.home === leader.id || f.away === leader.id);
            if (canReach1st) {
              scenario = `Отставание от 1-го места («${leader.name}», ${leader.pts} очк.) — ${gapTo1st} очк. При ${rem} оставшихся турах максимум — ${maxPts} очк. Чтобы занять 1-е место, нужно брать максимум очков${directWithLeader ? `, обязательно забирать очный матч с «${leader.name}»` : ""} и ждать потери очков от лидера${!canReachTop2 ? "" : idx >= 2 ? ` (и параллельно обходить «${second.name}» ради топ-2 Пути РПЛ)` : ""}.`;
            } else if (canReachTop2) {
              scenario = `До 1-го места уже не дотянуться (отставание от «${leader.name}» больше максимума), но за 2-е место («${second.name}», ${second.pts} очк.) и выход в 1/8 Пути РПЛ борьба жива — отставание ${gapToTop2} очк. при ${rem} турах.`;
            } else if (canReach3rd) {
              scenario = `Шансы на топ-2 потеряны, главная задача на ${rem} тур(а) — обойти «${third.name}» (${third.pts} очк., разрыв ${gapTo3rd} очк.) и занять 3-е место для перехода в Путь регионов вместо вылета.`;
            } else {
              scenario = `Математических шансов подняться выше 4-го места уже нет — остаётся доиграть ${rem} тур(а) ради престижа и очков в рейтинг.`;
            }
          }

          return {
            pos: idx + 1,
            id: r.id,
            name: r.name,
            p,
            pts,
            rem,
            maxPts,
            zoneLabel: r.zoneLabel || (idx < 2 ? "1/8 Пути РПЛ" : idx === 2 ? "В Путь регионов" : "Вылет"),
            canReach1st,
            canReachTop2,
            nextOpponents,
            scenario,
          };
        });

        cupGroups.push({
          groupId: gid,
          groupName: g.name || `Группа ${gid}`,
          roundsPlayed: maxPlayedInGroup,
          roundsLeft: roundsLeftInGroup,
          criticalFinish: roundsLeftInGroup > 0 && roundsLeftInGroup <= 2,
          isFinished: roundsLeftInGroup === 0,
          teams,
          summaryLine: `Группа ${gid} (${roundsLeftInGroup > 0 ? `осталось ${roundsLeftInGroup} тур(а)` : "завершена"}): ` +
            teams.map((t: any) => `${t.pos}. ${t.name} — ${t.pts} очк.`).join(", "),
        });
      }
    }

    const cupKnockoutUpcoming = openFx
      .filter((f) => f.comp === "cup" && f.cupPath !== "rpl_group")
      .slice(0, 8)
      .map((f) => ({
        fixtureId: f.id,
        stageLabel: f.label || ctx.roundLabel(f),
        pair: `${ctx.tn(f.home)} — ${ctx.tn(f.away)}`,
        date: f.realDate || f.date || "",
      }));

    // 2. Расклады РПЛ (30 туров: чемпионство, топ-3, стыки 13-14, прямой вылет 15-16)
    const RPL_TOTAL = 30;
    const rplMaxP = Math.max(...rplTable.map((r: any) => Number(r.p || 0)), 0);
    const rplRoundsLeft = Math.max(0, RPL_TOTAL - rplMaxP);
    const rplLeader = rplTable[0];
    const rplSecond = rplTable[1];
    const rplOpenFx = openFx.filter((f) => f.comp === "rpl");
    const rplTitleContenders: any[] = [];
    if (rplLeader) {
      const leaderPts = Number(rplLeader.pts || 0);
      const bestRivalMax = Math.max(
        ...rplTable.slice(1).map((r: any) => Number(r.pts || 0) + Math.max(0, RPL_TOTAL - Number(r.p || 0)) * 3),
        0
      );
      for (const r of rplTable) {
        const p = Number(r.p || 0);
        const rem = Math.max(0, RPL_TOTAL - p);
        const pts = Number(r.pts || 0);
        const maxPts = pts + rem * 3;
        if (maxPts < leaderPts) continue;
        const teamOpenFx = rplOpenFx.filter((f) => f.home === r.id || f.away === r.id);
        const rivalIds = new Set(rplTable.slice(0, 5).map((x: any) => x.id).filter((id: string) => id !== r.id));
        const directClashes = teamOpenFx
          .filter((f) => rivalIds.has(f.home === r.id ? f.away : f.home))
          .slice(0, 3)
          .map((f) => {
            const oppId = f.home === r.id ? f.away : f.home;
            return `${f.round}-й тур: ${f.home === r.id ? "дома" : "в гостях"} против «${ctx.tn(oppId)}»`;
          });
        const gap = Math.max(0, leaderPts - pts);
        let scenario = "";
        if (rem === 0) {
          scenario = Number(r.pos) === 1 ? `Финишировала 1-й с ${pts} очками — чемпионский итог!` : `Завершила сезон с ${pts} очк. (${r.pos}-е место).`;
        } else if (r.id === rplLeader.id) {
          const clinch = Math.max(0, (bestRivalMax + 1) - pts);
          scenario = clinch === 0
            ? `Досрочный чемпион РПЛ (${pts} очк.)!`
            : clinch <= rem * 3
              ? `Лидер (${pts} очк., осталось ${rem} тур(а)). Для гарантированного золота нужно набрать ${clinch} очк. из ${rem * 3} возможных${rplSecond ? ` (при «${rplSecond.name}» с ${rplSecond.pts} очк.)` : ""}.`
              : `Лидер (${pts} очк., осталось ${rem} тур(а), макс. ${maxPts} очк.), но преследователи математически рядом — нельзя терять очки в ключевых турах.`;
        } else {
          scenario = `Претендент №${r.pos} (${pts} очк., отставание ${gap} очк., осталось ${rem} матчей, потолок ${maxPts} очк.). Чтобы занять 1-е место, нужно отыграть ${gap} очк.${directClashes.length ? `, ключевые очные стыки: ${directClashes.join("; ")}` : " и ждать осечки лидера"}.`;
        }
        rplTitleContenders.push({
          pos: r.pos,
          name: r.name,
          p,
          pts,
          rem,
          maxPts,
          gapToFirst: gap,
          directClashes,
          scenario,
        });
      }
    }

    const rplSafe12 = rplTable[11];
    const rplPlayoff14 = rplTable[13];
    const rplRelegationBattle = rplTable.slice(10).map((r: any) => {
      const p = Number(r.p || 0);
      const rem = Math.max(0, RPL_TOTAL - p);
      const pts = Number(r.pts || 0);
      const maxPts = pts + rem * 3;
      const gapTo12 = rplSafe12 ? Math.max(0, Number(rplSafe12.pts || 0) - pts) : 0;
      const gapTo14 = rplPlayoff14 ? Math.max(0, Number(rplPlayoff14.pts || 0) - pts) : 0;
      return {
        pos: r.pos,
        name: r.name,
        pts,
        rem,
        maxPts,
        zone: Number(r.pos) >= 15 ? "прямой вылет" : Number(r.pos) >= 13 ? "стыковые матчи (13–14)" : "пограничная зона у стыков",
        gapToSafe12: gapTo12,
        gapToPlayoff14: gapTo14,
      };
    });

    // 3. Расклады ФНЛ (34 тура: 1–2 прямой выход в РПЛ, 3–4 стыки, 16–18 вылет)
    const FNL_TOTAL = 34;
    const fnlMaxP = Math.max(...fnlTable.map((r: any) => Number(r.p || 0)), 0);
    const fnlRoundsLeft = Math.max(0, FNL_TOTAL - fnlMaxP);
    const fnl2 = fnlTable[1];
    const fnl4 = fnlTable[3];
    const fnlPromotionRace = fnlTable.slice(0, 7).map((r: any) => {
      const p = Number(r.p || 0);
      const rem = Math.max(0, FNL_TOTAL - p);
      const pts = Number(r.pts || 0);
      const maxPts = pts + rem * 3;
      return {
        pos: r.pos,
        name: r.name,
        pts,
        rem,
        maxPts,
        canReachDirectTop2: fnl2 ? maxPts >= Number(fnl2.pts || 0) : true,
        canReachPlayoffTop4: fnl4 ? maxPts >= Number(fnl4.pts || 0) : true,
        gapToTop2: fnl2 ? Math.max(0, Number(fnl2.pts || 0) - pts) : 0,
        gapToTop4: fnl4 ? Math.max(0, Number(fnl4.pts || 0) - pts) : 0,
      };
    });

    return {
      isCupGroupCriticalStage: cupGroups.some((g) => g.criticalFinish),
      cupScoringRule: "В групповом этапе Кубка России: победа в основное время = 3 очка, победа по пенальти = 2 очка, поражение по пенальти = 1 очко, поражение в основное время = 0 очков. 1–2 места выходят в 1/8 Пути РПЛ, 3-е — в Путь регионов, 4-е — вылетает.",
      cupGroups,
      cupKnockoutUpcoming,
      rplRoundsTotal: RPL_TOTAL,
      rplRoundsLeft,
      rplIsEndOfSeason: rplRoundsLeft > 0 && rplRoundsLeft <= 6,
      rplTitleContenders: rplTitleContenders.slice(0, 8),
      rplRelegationBattle,
      fnlRoundsTotal: FNL_TOTAL,
      fnlRoundsLeft,
      fnlIsEndOfSeason: fnlRoundsLeft > 0 && fnlRoundsLeft <= 6,
      fnlPromotionRace,
    };
  }

  function collectStudioSnapshot(dateStr: string, preferredRoundKey?: string, excludeRoundKeys?: Set<string>) {
    const db = ctx.getDb();
    const ssn = ctx.S();
    const allFx = ctx.seasonFx();
    const rplTable = ctx.table("rpl") || [];
    const fnlTable = ctx.table("fnl") || [];
    const tournamentScenarios = computeTournamentScenarios(db, allFx, rplTable, fnlTable);
    const yestStr = prevDayStr(dateStr);

    const mapDone = (f: any) => {
      const m = ctx.getMatch(f.id);
      const mom = extractMatchMoments(f, m);
      return {
        id: f.id,
        comp: f.comp,
        compLabel: compLabelRu(f.comp),
        round: ctx.roundLabel(f),
        homeId: f.home,
        awayId: f.away,
        homeName: ctx.tn(f.home),
        awayName: ctx.tn(f.away),
        hg: Number(f.hg || 0),
        ag: Number(f.ag || 0),
        date: f.realDate || f.date || yestStr,
        derby: !!f.derby,
        ...mom,
      };
    };

    const playedRounds = listPlayedRounds();
    const targetRound = pickTargetPlayedRound(playedRounds, preferredRoundKey, excludeRoundKeys);
    const focusedRound: MatchTvPlayedRoundMeta | undefined = targetRound
      ? {
          roundKey: targetRound.roundKey,
          comp: targetRound.comp,
          compLabel: targetRound.compLabel,
          roundLabel: targetRound.roundLabel,
          displayTitle: targetRound.displayTitle,
          playedCount: targetRound.playedCount,
          totalInRound: targetRound.totalInRound,
          isComplete: targetRound.isComplete,
          latestDate: targetRound.latestDate,
          matchPairs: targetRound.matchPairs,
        }
      : undefined;

    const allDoneFallback = allFx
      .filter((f) => f.status === "done" && ALLOWED_TV_COMPS.has(String(f.comp || "").toLowerCase()))
      .sort((a, b) => String(b.realDate || b.date || "").localeCompare(String(a.realDate || a.date || "")))
      .slice(0, 10);

    const doneMatches = (targetRound ? targetRound.rawFixtures : allDoneFallback).map(mapDone);
    const focusedComp = String(targetRound?.comp || doneMatches[0]?.comp || "rpl").toLowerCase();
    const focusedCompLabel = compLabelRu(focusedComp);

    const otherRecentMatches = targetRound
      ? allFx
          .filter(
            (f) =>
              f.status === "done" &&
              ALLOWED_TV_COMPS.has(String(f.comp || "").toLowerCase()) &&
              buildRoundKey(f) !== targetRound.roundKey
          )
          .sort((a, b) => String(b.realDate || b.date || "").localeCompare(String(a.realDate || a.date || "")))
          .slice(0, 4)
          .map(mapDone)
      : [];

    const getTeamKeyStars = (tid: string, limit = 3): string[] => {
      const roster = ctx.rosterOf(tid) || [];
      if (!roster.length) return [];
      const sorted = [...roster].sort((a: any, b: any) => {
        const aGa = Number(a?.stats?.[ssn]?.goals || 0) + Number(a?.stats?.[ssn]?.assists || 0);
        const bGa = Number(b?.stats?.[ssn]?.goals || 0) + Number(b?.stats?.[ssn]?.assists || 0);
        return (bGa * 5 + Number(b?.ovr || b?.rating || 60)) - (aGa * 5 + Number(a?.ovr || a?.rating || 60));
      });
      return sorted.slice(0, limit).map((p: any) => {
        const st = p?.stats?.[ssn] || {};
        const g = Number(st.goals || 0);
        const a = Number(st.assists || 0);
        return `${p.name} (${p.pos || "ИГР"}${g + a > 0 ? `, ${g}+${a}` : ""})`;
      });
    };

    const mapUpcoming = (f: any) => {
      const tHome = ctx.team(f.home);
      const tAway = ctx.team(f.away);
      return {
        id: f.id,
        comp: f.comp,
        compLabel: compLabelRu(f.comp),
        round: ctx.roundLabel(f),
        homeId: f.home,
        awayId: f.away,
        homeName: ctx.tn(f.home),
        awayName: ctx.tn(f.away),
        homeCoach: String(ctx.getCoachForTeam(f.home)?.name || "").trim(),
        awayCoach: String(ctx.getCoachForTeam(f.away)?.name || "").trim(),
        homeKeyPlayers: getTeamKeyStars(f.home, 3),
        awayKeyPlayers: getTeamKeyStars(f.away, 3),
        homeStr: Number(tHome?.strength || 70),
        awayStr: Number(tAway?.strength || 70),
        matchDate: f.realDate || f.date || dateStr,
        matchTime: String(f.realTime || f.time || "19:00").slice(0, 5),
        derby: !!f.derby,
        weather: f.weatherShort || f.weather || "",
      };
    };

    const upcomingAll = allFx
      .filter((f) => (f.status === "scheduled" || f.status === "queued") && ALLOWED_TV_COMPS.has(String(f.comp || "").toLowerCase()))
      .sort((a, b) =>
        String(a.realDate || a.date || "").localeCompare(String(b.realDate || b.date || "")) ||
        ((String(a.comp || "").toLowerCase() === focusedComp ? 0 : 1) - (String(b.comp || "").toLowerCase() === focusedComp ? 0 : 1)) ||
        String(a.realTime || "").localeCompare(String(b.realTime || ""))
      );

    const todayExactRaw = upcomingAll.filter((f) => String(f.realDate || f.date || "") === dateStr);
    const todayExact = [...todayExactRaw]
      .sort((a, b) =>
        ((String(a.comp || "").toLowerCase() === focusedComp ? 0 : 1) - (String(b.comp || "").toLowerCase() === focusedComp ? 0 : 1)) ||
        String(a.realTime || "").localeCompare(String(b.realTime || ""))
      )
      .map(mapUpcoming);
    const upcomingSameCompFirst = [...upcomingAll].sort((a, b) =>
      ((String(a.comp || "").toLowerCase() === focusedComp ? 0 : 1) - (String(b.comp || "").toLowerCase() === focusedComp ? 0 : 1)) ||
      String(a.realDate || a.date || "").localeCompare(String(b.realDate || b.date || "")) ||
      String(a.realTime || "").localeCompare(String(b.realTime || ""))
    );
    const upcomingMatches = todayExact.length ? todayExact : upcomingSameCompFirst.slice(0, 10).map(mapUpcoming);
    const firstUp = upcomingMatches[0];
    const upcomingRoundTitle = firstUp
      ? (firstUp.round.toLowerCase().includes(firstUp.compLabel.toLowerCase())
          ? firstUp.round
          : `${firstUp.compLabel} · ${firstUp.round}`)
      : "Ближайший тур";

    const teamCompMap = new Map<string, string>();
    for (const t of db.teams || []) teamCompMap.set(t.id, String(t.comp || ""));

    const playersList = Array.isArray(db.players) ? db.players : [];
    const playerRows = playersList
      .filter((p: any) => ["rpl", "fnl"].includes(teamCompMap.get(p.teamId) || ""))
      .map((p: any) => {
        const st = p.stats?.[ssn] || p.stats || {};
        const goals = Number(st.goals ?? p.goals ?? 0);
        const assists = Number(st.assists ?? p.assists ?? 0);
        const games = Number(st.games ?? st.matches ?? p.games ?? 0);
        const rating = Number(st.avgRating ?? st.rating ?? p.rating ?? 0);
        return {
          id: p.id,
          name: p.name,
          pos: p.pos,
          age: Number(p.age || 24),
          teamId: p.teamId,
          teamName: ctx.tn(p.teamId),
          comp: teamCompMap.get(p.teamId) || "rpl",
          goals,
          assists,
          games,
          rating: Number(rating.toFixed ? rating.toFixed(2) : rating),
          ga: goals + assists,
        };
      });

    const topScorers = [...playerRows].sort((a, b) => b.goals - a.goals || b.ga - a.ga || b.rating - a.rating).slice(0, 8);
    const topFnlStars = [...playerRows].filter((p) => p.comp === "fnl").sort((a, b) => b.ga - a.ga || b.rating - a.rating).slice(0, 5);

    const transfers = (Array.isArray(db.transfers) ? db.transfers : [])
      .slice(-8)
      .reverse()
      .map((tr: any) => ({
        playerName: ctx.player(tr.pid || tr.playerId)?.name || tr.playerName || "Игрок",
        fromName: ctx.tn(tr.from || tr.fromTeamId) || tr.fromName || "Клуб",
        toName: ctx.tn(tr.to || tr.toTeamId) || tr.toName || "Зарубежный клуб",
        typeLabel: tr.type === "loan" ? "Аренда" : "Полноценный трансфер",
      }));

    const foreignOffers = (Array.isArray(db.foreignOffers) ? db.foreignOffers : [])
      .slice(-6)
      .reverse()
      .map((o: any) => ({
        playerName: o.playerName || ctx.player(o.playerId)?.name || "Футболист",
        fromTeamName: o.fromTeamName || ctx.tn(o.fromTeamId),
        fromComp: teamCompMap.get(o.fromTeamId) || "rpl",
        foreignClub: o.foreignClubName || "Зарубежный клуб",
        foreignCountry: o.foreignCountry || "",
      }));

    const ntMain = ctx.enrichNationalBreak(ctx.ensureNationalTeam("main").current, "main");
    const ntU21 = ctx.enrichNationalBreak(ctx.ensureNationalTeam("u21").current, "u21");

    const focusDirective =
      focusedComp === "cup"
        ? "ГЛАВНЫЙ ТУРНИРНЫЙ АКЦЕНТ ВЫПУСКА — КУБОК РОССИИ (~80–85% внимания программы): только что завершился кубковый раунд, поэтому в обзоре, тактике, раскладах и интригах в центре внимания именно Кубок России (группы A–D, очки 3/2/1/0, серии пенальти, Путь РПЛ vs Путь регионов, ротация, шансы на 1-е место и плей-офф). РПЛ и ФНЛ упоминай лишь коротким фоном!"
        : focusedComp === "rpl"
          ? "ГЛАВНЫЙ ТУРНИРНЫЙ АКЦЕНТ ВЫПУСКА — РПЛ (~80–85% внимания программы): только что завершился тур Премьер-лиги, поэтому главный фокус — на таблице и раскладах РПЛ (чемпионская гонка, топ-3, зона стыков 13–14 и вылета 15–16, очные стыки, бомбардиры РПЛ). Кубок России и ФНЛ упоминай лишь кратко, без перетягивания акцента!"
          : focusedComp === "fnl"
            ? "ГЛАВНЫЙ ТУРНИРНЫЙ АКЦЕНТ ВЫПУСКА — ПЕРВАЯ ЛИГА (ФНЛ) (~80% внимания программы): фокус на борьбе за топ-2 прямой путёвки в РПЛ, зону стыков (3–4 места) и звёздах ФНЛ, с коротким фоном про РПЛ."
            : `ГЛАВНЫЙ ТУРНИРНЫЙ АКЦЕНТ ВЫПУСКА — ${focusedCompLabel.toUpperCase()}: удерживай основной фокус программы на этом турнире и его участниках.`;

    return {
      dateStr,
      yestStr,
      season: ssn,
      focusedRound,
      focusedComp,
      focusedCompLabel,
      focusDirective,
      upcomingRoundTitle,
      rplLeaders: rplTable.slice(0, 6).map((r: any) => ({
        id: r.id,
        pos: r.pos,
        name: r.name,
        p: r.p || 0,
        pts: r.pts || 0,
        gf: r.gf || 0,
        ga: r.ga || 0,
        coach: String(ctx.getCoachForTeam(r.id)?.name || "").trim(),
        keyPlayers: getTeamKeyStars(r.id, 2),
      })),
      rplStandingsBrief: rplTable.map((r: any) => ({ pos: r.pos, name: r.name, p: r.p || 0, pts: r.pts || 0, gd: (r.gf || 0) - (r.ga || 0), leader: getTeamKeyStars(r.id, 1)[0] || "" })),
      rplBottom: rplTable.slice(-4).map((r: any) => ({
        id: r.id,
        pos: r.pos,
        name: r.name,
        p: r.p || 0,
        pts: r.pts || 0,
        coach: String(ctx.getCoachForTeam(r.id)?.name || "").trim(),
        keyPlayers: getTeamKeyStars(r.id, 2),
      })),
      fnlLeaders: fnlTable.slice(0, 6).map((r: any) => ({
        id: r.id,
        pos: r.pos,
        name: r.name,
        p: r.p || 0,
        pts: r.pts || 0,
        gf: r.gf || 0,
        ga: r.ga || 0,
        coach: String(ctx.getCoachForTeam(r.id)?.name || "").trim(),
        keyPlayers: getTeamKeyStars(r.id, 2),
      })),
      tournamentScenarios,
      doneMatches,
      otherRecentMatches,
      todayMatches: todayExact,
      upcomingMatches,
      topScorers,
      topFnlStars,
      transfers,
      foreignOffers,
      nationalMainTitle: ntMain?.title || "Сборная России",
      nationalMainNext: (ntMain?.matches || []).filter((m: any) => !m.done).slice(0, 2),
      nationalU21Next: (ntU21?.matches || []).filter((m: any) => !m.done).slice(0, 2),
      nationalMainCount: ntMain?.finalPlayers?.length || ntMain?.extendedPlayers?.length || 0,
      nationalU21Count: ntU21?.finalPlayers?.length || ntU21?.extendedPlayers?.length || 0,
    };
  }

  function pickPaletteAndFallbackTheme(
    dateStr: string,
    episodeNumber: number,
    snap: ReturnType<typeof collectStudioSnapshot>,
    slotMeta: EpisodeSlotMeta
  ): { theme: MatchTvThemeSpec; posterHeadline: string; posterPreviewText: string; posterAgenda: string[] } {
    const derbyToday = snap.focusedRound?.matchPairs?.some((m) => m.derby) || snap.todayMatches.find((m) => m.derby);
    const hasCup = snap.focusedRound?.comp === "cup";
    const hasFnl = snap.focusedRound?.comp === "fnl";
    const roundTitle = snap.focusedRound?.displayTitle || "минувшего тура";
    const matchCount = snap.focusedRound?.playedCount || snap.doneMatches.length;

    const THEMES: MatchTvThemeSpec[] = [
      {
        id: "derby_fire",
        dedicationTitle: `Большой разбор тура: ${roundTitle}`,
        dedicationSubtitle: "Тактика всех матчей тура, ключевые эпизоды, судейство и расклады на следующую игру",
        tagline: `АФИША ПРОГРАММЫ · РАЗБОР ${roundTitle.toUpperCase()}`,
        bgStart: "#12060a",
        bgMid: "#290c16",
        bgEnd: "#0c1426",
        accentPrimary: "#ef4444",
        accentSecondary: "#f59e0b",
        badgeBg: "#dc2626",
      },
      {
        id: "crown_race",
        dedicationTitle: `Итоги и нерв тура: ${roundTitle}`,
        dedicationSubtitle: "Как сыгранный тур перекроил верхнюю часть таблицы, кто добавил в темпе и что ждёт впереди",
        tagline: `АФИША ПРОГРАММЫ · ГОНКА ЗА ЛИДЕРСТВО`,
        bgStart: "#051912",
        bgMid: "#0b2e21",
        bgEnd: "#0c1526",
        accentPrimary: "#10b981",
        accentSecondary: "#fbbf24",
        badgeBg: "#059669",
      },
      {
        id: "moments_var",
        dedicationTitle: `${slotMeta.showBrand}: все сюжеты ${roundTitle}`,
        dedicationSubtitle: "Покадровая анатомия голов, сейвы вратарей, решения VAR и превью следующего тура",
        tagline: `АФИША ПРОГРАММЫ · АНАТОМИЯ ТУРА`,
        bgStart: "#071124",
        bgMid: "#0f2242",
        bgEnd: "#17142e",
        accentPrimary: "#38bdf8",
        accentSecondary: "#f472b6",
        badgeBg: "#0284c7",
      },
      {
        id: "scorers_spotlight",
        dedicationTitle: `В центре внимания: ${roundTitle} и гонка лидеров`,
        dedicationSubtitle: "Герои сыгранного тура, тренерские перестановки и прогнозы экспертов без спойлеров",
        tagline: `АФИША ПРОГРАММЫ · СТУДИЯ ТВ`,
        bgStart: "#180d29",
        bgMid: "#2b1647",
        bgEnd: "#0e1726",
        accentPrimary: "#a855f7",
        accentSecondary: "#34d399",
        badgeBg: "#7c3aed",
      },
      {
        id: "fnl_cup_grit",
        dedicationTitle: `Кубок и характер лиги: разбор ${roundTitle}`,
        dedicationSubtitle: "Полная картина тура, глубина составов, выездная логистика и сценарии следующего дня",
        tagline: `АФИША ПРОГРАММЫ · ТУР В ДЕТАЛЯХ`,
        bgStart: "#1a1106",
        bgMid: "#2d1d0a",
        bgEnd: "#0d1726",
        accentPrimary: "#f59e0b",
        accentSecondary: "#60a5fa",
        badgeBg: "#d97706",
      },
    ];

    let chosenIdx = (hashStr(dateStr + roundTitle + slotMeta.slotType) + episodeNumber) % THEMES.length;
    if (derbyToday && episodeNumber % 2 === 1) chosenIdx = 0;
    else if (hasCup || hasFnl) chosenIdx = 4;

    const theme = THEMES[chosenIdx];
    const posterHeadline = `${slotMeta.showBrand.toUpperCase()} №${episodeNumber}: ${roundTitle.toUpperCase()}`;
    const focusScopeText = hasCup
      ? "Главный акцент выпуска — Кубок России, расклады групп и плей-офф"
      : hasFnl
        ? "Главный акцент выпуска — Первая лига (ФНЛ) и борьба за повышение"
        : "Главный акцент выпуска — РПЛ, чемпионская гонка и расклады таблицы";
    const posterPreviewText = `В программе подробно разберём все ${matchCount} матч(а) ${roundTitle}. ${focusScopeText}, спорные эпизоды, интервью и прогнозы экспертов — без предварительных спойлеров.`;
    const tableAgendaLine = hasCup
      ? `03. Расклады Кубка России (группы, плей-офф) и бомбардиры`
      : hasFnl
        ? `03. Таблица и расклады ФНЛ, лидеры и бомбардиры`
        : `03. Таблица и расклады РПЛ (золото, топ-3, стыки) и бомбардиры`;
    const posterAgenda = [
      `01. Полный разбор тура: ${roundTitle} (${matchCount} матчей)`,
      `02. Ключевые моменты, судейство (VAR) и интервью`,
      tableAgendaLine,
      `04. Трансферы и кандидаты в Сборную России`,
      `05. Превью ${snap.upcomingRoundTitle} и прогнозы экспертов`,
    ];

    return { theme, posterHeadline, posterPreviewText, posterAgenda };
  }

  function buildDailyPanelCast(): {
    host: MatchTvExpertProfile;
    experts: MatchTvExpertProfile[];
    refereeExpert: MatchTvExpertProfile;
    cast: MatchTvExpertProfile[];
  } {
    const core = ["cherdantsev", "shnyakin", "pisarev", "shirokov"]
      .map((id) => getExpertProfile(id)!)
      .filter(Boolean);
    const lovchev = getExpertProfile("lovchev")!;
    const bubnov = getExpertProfile("bubnov")!;
    // Случайный выбор ветерана без принудительного чередования (возможны серии подряд)
    const veteran = Math.random() < 0.5 ? lovchev : bubnov;
    const refereeExpert = getExpertProfile("lapochkin")!;
    const experts = [...core, veteran];
    return {
      host: core[0],
      experts,
      refereeExpert,
      cast: [...experts, refereeExpert],
    };
  }

  function createSingleDeterministicPrediction(
    episodeId: string,
    dateStr: string,
    ex: MatchTvExpertProfile,
    fx: any,
    rng: () => number
  ): MatchTvExpertPrediction {
    const baseDiff = (Number(fx.homeStr || 70) + 3) - Number(fx.awayStr || 70);
    const jitter = Math.round((rng() - 0.5) * 4);
    const diff = baseDiff + jitter;

    const homeStar = Array.isArray(fx.homeKeyPlayers) && fx.homeKeyPlayers[0] ? String(fx.homeKeyPlayers[0]).replace(/\s*\(.*?\)/g, "").trim() : "";
    const awayStar = Array.isArray(fx.awayKeyPlayers) && fx.awayKeyPlayers[0] ? String(fx.awayKeyPlayers[0]).replace(/\s*\(.*?\)/g, "").trim() : "";
    const homeStarTag = homeStar ? ` во главе с ${homeStar}` : "";
    const awayStarTag = awayStar ? ` с активным ${awayStar}` : "";

    let hg = 1;
    let ag = 1;
    let scenarioTitle = "Вязкая борьба до концовки";
    let scenarioText = "";

    if (ex.id === "pisarev" || ex.id === "bubnov") {
      if (diff >= 5) {
        hg = 2; ag = 0;
        scenarioTitle = ex.id === "bubnov" ? "Дисциплина и порядок без брака" : "Контроль структуры и победа";
        scenarioText = `«${fx.homeName}»${homeStarTag} выдержит компактность между линиями, не допустит срывов в опорной зоне и доведёт встречу до сухой победы.`;
      } else if (diff <= -5) {
        hg = 0; ag = 1;
        scenarioTitle = "Строгая выездная модель";
        scenarioText = `«${fx.awayName}»${awayStarTag} перекроет фланги, минимизирует ошибки при первом пасе и поймает хозяев на переходе.`;
      } else {
        hg = diff >= 2 ? 1 : 1;
        ag = diff <= -2 ? 2 : 1;
        scenarioTitle = ag > hg ? "Плотный блок гостей" : "Равный тактический баланс";
        scenarioText = `Команды${homeStar && awayStar ? ` (дуэль ${homeStar} и ${awayStar})` : ""} сыграют осторожно, минимизируют свободные зоны и решат судьбу встречи на стандартах.`;
      }
    } else if (ex.id === "cherdantsev" || ex.id === "lovchev") {
      if (diff >= 3) {
        hg = rng() > 0.6 ? 3 : 2; ag = 1;
        scenarioTitle = ex.id === "lovchev" ? "Волевая победа на характере" : "Драма до финального свистка";
        scenarioText = `«${fx.homeName}»${homeStarTag} понесётся вперёд при поддержке трибун, пропустит острую контратаку, но дожмёт соперника во втором тайме.`;
      } else if (diff <= -3) {
        hg = 1; ag = rng() > 0.6 ? 3 : 2;
        scenarioTitle = "Горячий выездной сценарий";
        scenarioText = `Матч пойдёт на встречных курсах, и «${fx.awayName}»${awayStarTag} за счёт самоотдачи вырвет победу в концовке.`;
      } else {
        hg = 2; ag = 2;
        scenarioTitle = "Эмоциональная перестрелка";
        scenarioText = `Быстрый первый мяч разожжёт игру, и ${homeStar || "лидеры хозяев"} с ${awayStar || "атакой гостей"} подарят открытый футбол с голами в обе стороны.`;
      }
    } else if (ex.id === "shirokov") {
      const upset = rng() > 0.42;
      if (upset && diff >= 0) {
        hg = 1; ag = 1;
        scenarioTitle = "Осечка фаворита из-за самоуверенности";
        scenarioText = `«${fx.homeName}»${homeStarTag} создаст достаточно моментов, но пижонство в завершении оставит хозяевам только ничью.`;
      } else if (diff <= -3) {
        hg = 0; ag = 2;
        scenarioTitle = "Холодный расчёт гостей";
        scenarioText = `«${fx.awayName}»${awayStarTag} накажет соперника за каждую ошибку при выходе из обороны и заберёт три очка.`;
      } else {
        hg = 1; ag = 0;
        scenarioTitle = "Разница в качестве решений";
        scenarioText = `В нервной игре без лишнего блеска всё решит один точный розыгрыш — ${homeStar || "ключевой лидер хозяев"} найдёт свой момент.`;
      }
    } else {
      if (diff >= 4) {
        hg = 2; ag = 0;
        scenarioTitle = "Преимущество по темпу и xG";
        scenarioText = `«${fx.homeName}»${homeStarTag} реализует своё преимущество в движении после перерыва и заберёт рабочий матч.`;
      } else if (diff <= -4) {
        hg = 1; ag = 2;
        scenarioTitle = "Скорость на флангах гостей";
        scenarioText = `«${fx.awayName}»${awayStarTag} острее сыграет на пространстве и сумеет увезти победу.`;
      } else {
        hg = 1; ag = 1;
        scenarioTitle = "Спор до последней минуты";
        scenarioText = `Обе команды (${homeStar || fx.homeName} против ${awayStar || fx.awayName}) найдут свой шанс у чужой штрафной и разойдутся ничьей.`;
      }
    }

    const outcome: "1" | "X" | "2" = hg > ag ? "1" : ag > hg ? "2" : "X";
    return {
      id: `prd_${ctx.uid()}`,
      episodeId,
      dateStr,
      expertId: ex.id,
      expertName: ex.shortName,
      expertAccent: ex.accent,
      fixtureId: fx.id,
      comp: fx.comp,
      compLabel: fx.compLabel,
      homeId: fx.homeId,
      awayId: fx.awayId,
      homeName: fx.homeName,
      awayName: fx.awayName,
      matchDate: fx.matchDate,
      matchTime: fx.matchTime,
      predHomeGoals: hg,
      predAwayGoals: ag,
      predictedScore: `${hg}:${ag}`,
      predictedOutcome: outcome,
      scenarioTitle,
      scenarioText,
      status: "pending",
      pointsEarned: 0,
    };
  }

  function buildDeterministicPredictions(
    episodeId: string,
    dateStr: string,
    experts: MatchTvExpertProfile[],
    snap: ReturnType<typeof collectStudioSnapshot>
  ): MatchTvExpertPrediction[] {
    const rng = makeRng(`preds::${episodeId}::${dateStr}`);
    const poolFx = (snap.todayMatches.length ? snap.todayMatches : snap.upcomingMatches).slice(0, 8);
    if (!poolFx.length) return [];

    const preds: MatchTvExpertPrediction[] = [];
    const mainExperts = experts.filter((e) => e.poolKind !== "referee");

    for (const fx of poolFx) {
      for (const ex of mainExperts) {
        preds.push(createSingleDeterministicPrediction(episodeId, dateStr, ex, fx, rng));
      }
    }

    return preds;
  }

  async function generateShowBlueprintWithAi(
    episodeId: string,
    episodeNumber: number,
    dateStr: string,
    host: MatchTvExpertProfile,
    experts: MatchTvExpertProfile[],
    snap: ReturnType<typeof collectStudioSnapshot>,
    baseThemeSpec: { theme: MatchTvThemeSpec; posterHeadline: string; posterPreviewText: string; posterAgenda: string[] },
    slotMeta: EpisodeSlotMeta
  ): Promise<{
    themeSpec: { theme: MatchTvThemeSpec; posterHeadline: string; posterPreviewText: string; posterAgenda: string[] };
    predictions: MatchTvExpertPrediction[];
  }> {
    const poolFx = (snap.todayMatches.length ? snap.todayMatches : snap.upcomingMatches).slice(0, 8);
    const mainExperts = experts.filter((e) => e.poolKind !== "referee");
    const expectedPredCount = poolFx.length * mainExperts.length;
    const roundTitle = snap.focusedRound?.displayTitle || "Сыгранный тур";

    const sys = `Ты — главный редактор аналитической программы «${slotMeta.showBrand}» на телеканале «ТВ».
Твоя задача — подготовить две части выпуска в одном JSON:
1) АФИШУ ПРОГРАММЫ (строго БЕЗ СПОЙЛЕРОВ!):
   - Афиша — это анонс телепередачи для читателя/зрителя без спойлеров счёта сыгранных матчей, авторов голов и предсказанных экспертами счётов.
   - Афиша называет конкретный разбираемый тур («${roundTitle}») и главные интриги разговора.
2) ПОЛНУЮ МАТРИЦУ ПРОГНОЗОВ ЭКСПЕРТОВ (для финального блока выпуска):
   - НЕ «1 эксперт = 1 матч», а НА КАЖДЫЙ предстоящий матч КАЖДЫЙ из ${mainExperts.length} основных экспертов студии (${mainExperts.map((e) => e.shortName).join(", ")}) делает свой отдельный прогноз!
   - У экспертов в одной паре могут и должны отличаться взгляды на сценарий и точный счёт в соответствии с их характером и манерой (без букмекерских коэффициентов и денег).`;

    const prompt = `Выпуск №${episodeNumber} (${dateStr}, формат: ${slotMeta.showBrand}).
Участники студии, делающие прогнозы (КАЖДЫЙ делает прогноз на КАЖДЫЙ матч ниже):
${mainExperts.map((e) => `- ${e.id} (${e.name}): ${e.specialty}. Манера прогнозов: ${e.forecastStyle}`).join("\n")}

Конкретный сыгранный тур в центре программы: ${roundTitle} (турнир: ${snap.focusedCompLabel}, матчей: ${snap.doneMatches.length}).
${snap.focusDirective}
Матчи этого тура (для выбора темы, НЕ спойли счёт в афише):
${snap.doneMatches.map((m) => `- ${m.homeName} — ${m.awayName} (счёт ${m.hg}:${m.ag}, голы: ${m.scorers.slice(0, 3).join(", ") || "без голов"}, перелом: ${m.turningPoint})`).join("\n")}

Следующий тур / ближайшие матчи для прогнозов экспертов (их ${poolFx.length}; для КАЖДОГО fixtureId сгенерируй ${mainExperts.length} прогнозов — по одному от каждого expertId, итого ${expectedPredCount} объектов в predictions):
${poolFx.map((f) => `- fixtureId: "${f.id}", пара: "${f.homeName} — ${f.awayName}", турнир: "${f.compLabel}", раунд: "${f.round}", время: "${f.matchDate} ${f.matchTime}", тренеры: ${f.homeCoach || "штаб хозяев"} vs ${f.awayCoach || "штаб гостей"}, лидеры хозяев: ${(f.homeKeyPlayers || []).join(", ")}, лидеры гостей: ${(f.awayKeyPlayers || []).join(", ")}, сила хозяев/гостей: ${f.homeStr}/${f.awayStr}${f.derby ? ", ДЕРБИ" : ""}`).join("\n")}

Верни строго JSON-объект вида:
{
  "tagline": "короткая строка рубрики афиши заглавными, без счёта",
  "dedicationTitle": "выразительный заголовок темы выпуска о ${roundTitle}, без счёта",
  "dedicationSubtitle": "1 предложение — о чём спорят в студии по итогам тура, без спойлеров",
  "posterHeadline": "яркий заголовок афиши программы про ${roundTitle}, без счёта",
  "posterPreviewText": "2 живых предложения анонса выпуска для читателей, без счётов и спойлеров",
  "posterAgenda": [
    "01. ...",
    "02. ...",
    "03. ...",
    "04. ...",
    "05. ..."
  ],
  "predictions": [
    {
      "expertId": "id каждого эксперта",
      "fixtureId": "id каждого матча",
      "predHomeGoals": 2,
      "predAwayGoals": 1,
      "scenarioTitle": "короткое уникальное название сценария (3-6 слов)",
      "scenarioText": "1-2 предложения тактического обоснования счёта в стиле этого эксперта"
    }
  ]
}`;

    const parsed = await callMatchTvAi(sys, prompt, {
      json: true,
      task: "matchtv_show_blueprint",
      max: 12000,
      timeoutMs: 120000,
    });

    const cleanHeadline = stripPosterSpoilers(parsed?.posterHeadline || "") || baseThemeSpec.posterHeadline;
    const cleanDedication = stripPosterSpoilers(parsed?.dedicationTitle || "") || baseThemeSpec.theme.dedicationTitle;
    const cleanSubtitle = stripPosterSpoilers(parsed?.dedicationSubtitle || "") || baseThemeSpec.theme.dedicationSubtitle;
    const cleanTagline = stripPosterSpoilers(parsed?.tagline || "") || baseThemeSpec.theme.tagline;
    const cleanPreview = stripPosterSpoilers(parsed?.posterPreviewText || "") || baseThemeSpec.posterPreviewText;

    const rawAgenda = Array.isArray(parsed?.posterAgenda)
      ? parsed.posterAgenda.map((x: any) => stripPosterSpoilers(String(x || ""))).filter((x: string) => x.length >= 6).slice(0, 5)
      : [];
    const posterAgenda = rawAgenda.length >= 3 ? rawAgenda : baseThemeSpec.posterAgenda;

    const themeSpec = {
      theme: {
        ...baseThemeSpec.theme,
        tagline: clampText(cleanTagline, 68),
        dedicationTitle: clampText(cleanDedication, 110),
        dedicationSubtitle: clampText(cleanSubtitle, 140),
      },
      posterHeadline: clampText(cleanHeadline, 100),
      posterPreviewText: clampText(cleanPreview, 320),
      posterAgenda,
    };

    const fxMap = new Map(poolFx.map((f) => [f.id, f]));
    const expertSet = new Map(mainExperts.map((e) => [e.id, e]));
    const rawPreds = Array.isArray(parsed?.predictions) ? parsed.predictions : [];
    const predictions: MatchTvExpertPrediction[] = [];
    const usedPairs = new Set<string>();

    for (let i = 0; i < rawPreds.length; i++) {
      const rp = rawPreds[i];
      if (!rp) continue;
      const ex = expertSet.get(String(rp.expertId));
      const fx = fxMap.get(String(rp.fixtureId));
      if (!ex || !fx) continue;
      const pairKey = `${ex.id}::${fx.id}`;
      if (usedPairs.has(pairKey)) continue;
      usedPairs.add(pairKey);

      const hg = Math.max(0, Math.min(6, Math.round(Number(rp.predHomeGoals ?? 1))));
      const ag = Math.max(0, Math.min(6, Math.round(Number(rp.predAwayGoals ?? 1))));
      const outcome: "1" | "X" | "2" = hg > ag ? "1" : ag > hg ? "2" : "X";

      predictions.push({
        id: `prd_${ctx.uid()}`,
        episodeId,
        dateStr,
        expertId: ex.id,
        expertName: ex.shortName,
        expertAccent: ex.accent,
        fixtureId: fx.id,
        comp: fx.comp,
        compLabel: fx.compLabel,
        homeId: fx.homeId,
        awayId: fx.awayId,
        homeName: fx.homeName,
        awayName: fx.awayName,
        matchDate: fx.matchDate,
        matchTime: fx.matchTime,
        predHomeGoals: hg,
        predAwayGoals: ag,
        predictedScore: `${hg}:${ag}`,
        predictedOutcome: outcome,
        scenarioTitle: clampText(String(rp.scenarioTitle || "Тактический сценарий"), 70),
        scenarioText: clampText(String(rp.scenarioText || `«${fx.homeName}» и «${fx.awayName}» проведут напряжённую встречу с борьбой за инициативу.`), 240),
        status: "pending",
        pointsEarned: 0,
      });
    }

    // Дозаполняем любые недостающие пары (матч x эксперт), чтобы НА КАЖДЫЙ матч был прогноз от КАЖДОГО эксперта
    if (poolFx.length > 0 && predictions.length < expectedPredCount) {
      const fallbackAll = buildDeterministicPredictions(episodeId, dateStr, mainExperts, snap);
      for (const fp of fallbackAll) {
        const pairKey = `${fp.expertId}::${fp.fixtureId}`;
        if (!usedPairs.has(pairKey)) {
          usedPairs.add(pairKey);
          predictions.push(fp);
        }
      }
    }

    // Упорядочиваем по порядку матчей из poolFx и экспертов из mainExperts
    const fxOrder = new Map(poolFx.map((f, idx) => [f.id, idx]));
    const exOrder = new Map(mainExperts.map((e, idx) => [e.id, idx]));
    predictions.sort(
      (a, b) =>
        ((fxOrder.get(a.fixtureId) ?? 99) - (fxOrder.get(b.fixtureId) ?? 99)) ||
        ((exOrder.get(a.expertId) ?? 99) - (exOrder.get(b.expertId) ?? 99))
    );

    return { themeSpec, predictions };
  }

  function computeActTargetQuotas(doneMatchesCount: number): number[] {
    // 6 разделов: actIndex 3 («Интервью и состояние игроков») короткий на 50–70 слов (4 реплики), суммарный ориентир ~338
    if (doneMatchesCount <= 0) {
      return [54, 70, 60, 4, 75, 75]; // = 338
    }
    if (doneMatchesCount === 1) {
      return [48, 106, 54, 4, 63, 63]; // = 338
    }
    if (doneMatchesCount === 2) {
      return [40, 134, 50, 4, 55, 55]; // = 338
    }
    if (doneMatchesCount <= 4) {
      return [36, 158, 44, 4, 48, 48]; // = 338
    }
    return [32, 174, 42, 4, 43, 43]; // = 338
  }

  function buildDeterministicActLines(
    actIndex: number,
    experts: MatchTvExpertProfile[],
    refereeExpert: MatchTvExpertProfile,
    snap: ReturnType<typeof collectStudioSnapshot>,
    predictions: MatchTvExpertPrediction[],
    settledPrev: MatchTvEpisode["settledPrevSummary"],
    _theme: MatchTvThemeSpec,
    slotMeta: EpisodeSlotMeta
  ): Array<{
    speakerId: string;
    text: string;
    topicTag: string;
    focusComp?: string;
    focusTeamId?: string;
    focusTeamName?: string;
    focusPlayerId?: string;
    focusPlayerName?: string;
    focusFixtureId?: string;
    predictionId?: string;
  }> {
    const out: any[] = [];
    const [cherd, shnyak, pisar, shirok, vet] = experts;
    const isBubnov = vet.id === "bubnov";
    const quotas = computeActTargetQuotas(snap.doneMatches.length);
    const targetForAct = quotas[actIndex] || 42;
    const rng = makeRng(`det_act_${actIndex}_${snap.dateStr}_${snap.focusedRound?.roundKey || "all"}_${vet.id}`);
    const pick = <T,>(arr: T[]): T => arr[Math.floor(rng() * arr.length) % arr.length];

    const push = (prof: MatchTvExpertProfile, text: string, topicTag: string, extra?: any) => {
      const clean = String(text || "").replace(/\s+/g, " ").trim();
      if (clean) out.push({ speakerId: prof.id, text: clean, topicTag, ...(extra || {}) });
    };

    const roundTitle = snap.focusedRound?.displayTitle || "минувшего тура";
    const doneAll = snap.doneMatches;
    const top1 = snap.rplLeaders[0];
    const top2 = snap.rplLeaders[1];
    const top3 = snap.rplLeaders[2];
    const top4 = snap.rplLeaders[3];
    const bot0 = snap.rplBottom[0];
    const bot1 = snap.rplBottom[snap.rplBottom.length - 1];
    const fnl0 = snap.fnlLeaders[0];
    const fnl1 = snap.fnlLeaders[1];
    const fnl2 = snap.fnlLeaders[2];
    const s0 = snap.topScorers[0];
    const s1 = snap.topScorers[1];
    const s2 = snap.topScorers[2];
    const todayList = snap.todayMatches.length ? snap.todayMatches : snap.upcomingMatches;

    if (actIndex === 0) {
      const firstMatch = doneAll[0];
      const derbyMatch = doneAll.find((m) => m.derby) || firstMatch;
      const highScoreMatch = [...doneAll].sort((a, b) => (b.hg + b.ag) - (a.hg + a.ag))[0] || firstMatch;
      const greetingLine = slotMeta.isNight
        ? "Доброй ночи, дорогие друзья и все, кто не спит вместе с российским футболом!"
        : slotMeta.showBrand === "Вечерний разбор"
          ? "Добрый вечер, дорогие зрители и любители футбола!"
          : "Добрый день, уважаемые зрители и болельщики!";

      push(
        cherd,
        `${greetingLine} Вы смотрите прямой эфир программы «${slotMeta.showBrand}» — мы находимся в нашей главной футбольной студии на канале «ТВ», где прямо сейчас после финальных свистков собираем воедино всю картину ${roundTitle}.`,
        "Приветствие и студия"
      );
      push(
        cherd,
        `С вами в эфире Георгий Черданцев, и со мной за этим студийным столом сегодня мощнейший состав: наш мастер деталей и статистики Дмитрий Шнякин, тренерский взгляд в лице Николая Писарева, бескомпромиссный Роман Широков и наш сегодняшний ветеран эфира — ${vet.name}! А чуть позже к нам в студию обязательно подключится бывший арбитр ФИФА ${refereeExpert.name}, чтобы без скидок разобрать все спорные свистки и решения VAR.`,
        "Представление участников"
      );
      push(
        shnyak,
        `Всем ${slotMeta.isNight ? "доброй ночи" : "привет"}, друзья! Я, признаться, пока ехал сюда в студию «ТВ», уже пересмотрел всю цифру по ${roundTitle} — поверьте, за этим столом сегодня будет о чём поспорить до самого утра.`,
        "Представление участников"
      );
      push(
        pisar,
        `Приветствую зрителей «${slotMeta.showBrand}»! Тур выдался по-настоящему тренерским, так что сегодня по косточкам разберём не только голы, но и то, кто угадал с заменами, а кто ошибся со стартовым планом.`,
        "Представление участников"
      );
      push(
        shirok,
        `Рад всех видеть в эфире, хотя сразу предупреждаю зрителей: комплиментов ради комплиментов от меня сегодня не ждите — ошибок в этом туре привезли на три выпуска вперёд.`,
        "Представление участников"
      );
      push(
        vet,
        isBubnov
          ? `Здравствуйте, уважаемые болельщики! В студии «Ночного разбора» пощады не будет: я уже подготовил расклад по браку в передачах и ТТД — и некоторым игрокам после такого тура в пору на тренировку в шесть утра выходить!`
          : `Привет всем, кто у экранов! Приятно снова оказаться в нашей студии — люблю такие живые туры, где есть и характер, и нерв, и есть о чём честно поговорить с болельщиками.`,
        "Представление участников"
      );
      const scoreLineSummary = doneAll.length
        ? doneAll.map((m) => {
            const topNote = m.scorers.length
              ? ` [забили: ${m.scorers.slice(0, 2).map((s: string) => s.replace(/\s*\(.*?\)/g, "")).join(", ")}]`
              : m.motm
                ? ` [лучший: ${m.motm}]`
                : "";
            return `«${m.homeName}» — «${m.awayName}» (${m.hg}:${m.ag})${topNote}`;
          }).join(", ")
        : "свежие матчи игрового дня";
      const tableSummaryText = snap.focusedRound?.comp === "cup" && snap.tournamentScenarios.cupGroups.length
        ? snap.tournamentScenarios.cupGroups.slice(0, 2).map((g: any) => g.summaryLine).join("; ")
        : snap.focusedRound?.comp === "fnl" && snap.fnlLeaders.length
          ? `в ФНЛ сейчас лидируют: ${snap.fnlLeaders.slice(0, 4).map((r: any) => `${r.pos}. «${r.name}» (${r.pts} очк.)`).join(", ")}`
          : snap.rplLeaders.length
            ? `после этого тура таблица РПЛ выглядит так: ${snap.rplLeaders.slice(0, 5).map((r: any) => `${r.pos}. «${r.name}» — ${r.pts} очк.`).join(", ")}`
            : "";

      push(
        cherd,
        `Итак, друзья, короткая вводная перед большой дискуссией: вот и завершился ${roundTitle}, и результаты матчей получились очень разными — где-то фавориты дожали на классе, а где-то всё перевернулось в концовке. Быстро напомню табло тура: ${scoreLineSummary}.`,
        "Обзор тура и таблицы"
      );
      if (tableSummaryText) {
        push(
          shnyak,
          `И сразу зафиксируем картину в таблице, от которой будем сегодня отталкиваться: ${tableSummaryText}.${snap.rplBottom.length >= 2 ? ` В нижней части таблицы тоже тесно — от «${snap.rplBottom[0].name}» (${snap.rplBottom[0].pts} очк.) до «${snap.rplBottom[snap.rplBottom.length - 1].name}» (${snap.rplBottom[snap.rplBottom.length - 1].pts} очк.) всё решается в пределах одной-двух побед.` : ""}`,
          "Обзор тура и таблицы"
        );
      }
      push(
        cherd,
        `Теперь, когда результаты и таблица перед глазами, можно переходить к главной дискуссии!${highScoreMatch ? ` Мне до сих пор не даёт покоя размах игры «${highScoreMatch.homeName}» — «${highScoreMatch.awayName}» (${highScoreMatch.hg}:${highScoreMatch.ag}) — давно не видел столько нерва за один тур!` : ""}`,
        "Открытие студии"
      );
      push(
        shirok,
        `Жор, ну ты как всегда начинаешь с восторгов, а я бы сразу остудил пыл. Там, где ты видишь «характер и драму», половину голов просто привезли сами себе — детские обрезы при выходе из обороны и полная потеря концентрации в своей штрафной.`,
        "Открытие студии"
      );
      push(
        shnyak,
        `Причём по статистике это прямо бросилось в глаза, Ром: команды во вторых таймах стали в разы чаще ломаться физически после 65-й минуты, и тренеры на бровке буквально живут на эмоциях.`,
        "Открытие студии"
      );
      push(
        vet,
        isBubnov
          ? `Дим, да какая там физика! Когда у полузащиты под тридцать процентов брака в простых передачах поперёк поля, они сами себя загоняют бегать без мяча! А потом на семидесятой минуте ноги сводит, и начинается цирк в опорной зоне.`
          : `Вот тут я поддержу и Диму, и Жору, но по-своему скажу. Физика физикой, а посмотрите на глаза футболистов в этом туре — кто-то выходит биться за каждый метр перед своими трибунами, а кто-то будто на прогулку приехал.`,
        "Открытие студии"
      );
      push(
        pisar,
        `Если смотреть с тренерской скамейки, тур получился очень показательным именно в плане управляемости команд. Почти везде стартовый план на первые тридцать минут работал, а потом начиналась реальная проверка: кто умеет перестроиться в перерыве и попасть заменами, а кто просто плывёт по течению.`,
        "Открытие студии"
      );
      push(
        cherd,
        `Коль, вот про перестройки мы сегодня отдельно в каждом матче покопаемся!${derbyMatch ? ` И в «${derbyMatch.homeName}» — «${derbyMatch.awayName}», и в остальных играх там столько деталей, что на всю ночь с лихвой хватит.` : ""} Но прежде чем пойти по играм, давайте посмотрим, кто как попал в прошлые прогнозы — Ром, ты там вроде обещал нам мастер-класс?`,
        "Открытие студии"
      );

      if (settledPrev.length) {
        settledPrev.forEach((sp, i) => {
          const speaker = [shnyak, shirok, pisar, vet, cherd][i % 5];
          const reactor = [cherd, vet, shnyak, pisar, shirok][(i + 2) % 5];
          if (sp.status === "exact") {
            push(
              speaker,
              `Смотрите на «${sp.matchTitle}»! ${sp.expertName} перед туром назвал ровно ${sp.predictedScore} — и на табло так и загорелось ${sp.resultScore}. Это не случайность, тут человек прямо рисунок игры прочитал заранее.`,
              "Прошлые прогнозы"
            );
            push(
              reactor,
              `Ну да, попал в десятку, снимаю шляпу. Хотя по ходу второго тайма там всё висело на волоске — ещё один угловой, и вся красота прогноза полетела бы в трубу.`,
              "Прошлые прогнозы"
            );
          } else if (sp.status === "outcome") {
            push(
              speaker,
              `В паре «${sp.matchTitle}» ${sp.expertName} ставил на ${sp.predictedScore}, а сыграли ${sp.resultScore} — точный счёт ушёл, но сам исход и логику матча поймал верно.`,
              "Прошлые прогнозы"
            );
          } else {
            push(
              speaker,
              `А вот с матчем «${sp.matchTitle}» вышел классический конфуз: ${sp.expertName} ждал ${sp.predictedScore}, а команды выдали ${sp.resultScore}. Вот почему в нашем чемпионате нельзя верить громким вывескам до первого стыка.`,
              "Прошлые прогнозы"
            );
            push(
              reactor,
              `И ведь сценарий там сломал буквально один эпизод — до него всё шло ровно так, как ${sp.expertName} и раскладывал.`,
              "Прошлые прогнозы"
            );
          }
        });
      } else {
        push(
          shirok,
          `По прошлым прогнозам пока чистый лист — как раз сегодня вечером выставим первые точные счёта на ${snap.upcomingRoundTitle}, и в следующем эфире уже никто не спрячется за общими словами.`,
          "Прошлые прогнозы"
        );
        push(
          shnyak,
          `Зато у нас уже есть живая таблица и свежий тур, где лидеры — ${top1 ? `«${top1.name}»` : "фавориты"} и ${top2 ? `«${top2.name}»` : "преследователи"} — задали такую планку нерва, что спокойных минут не жди.`,
          "Прошлые прогнозы"
        );
      }

      // Однократный разогрев без зацикливания повторов
      const warmupPool = [
        () => {
          push(shnyak, `Кстати, обратили внимание, сколько в этом туре ${snap.focusedCompLabel} решили стандарты и вторые темпы? Это не мода — команды реально научились выжимать максимум из каждого углового и штрафного.`, "Повестка тура");
          push(pisar, `Да, Дим, потому что времени на длинный розыгрыш против плотного блока почти не оставляют: либо вскрывать индивидуальным обыгрышем, либо грузить на стандарт.`, "Повестка тура");
        },
        () => {
          push(vet, isBubnov ? `Я вам скажу больше: у нас вратари в этом туре половину тренеров спасли! Выручали один в один, пока защитники теряли позиции при подачах.` : `И вратари какие матчи выдали! Когда голкипер достаёт мёртвый мяч из девятки, вся команда за спиной сразу вырастает.`, "Повестка тура");
          push(cherd, `И сразу меняется психология у бьющих: не забил в створ с пяти метров — через пять минут уже торопится.`, "Повестка тура");
        },
        () => {
          push(shirok, `Мне ещё не нравится, как у нас любят списывать поражения на судей или погоду. Проиграл подбор, проспал рывок за спину — признай честно и разбери.`, "Повестка тура");
          push(cherd, `Не торопись, Ром, до судей мы ещё дойдём — Сергей Лапочкин сегодня с нами на связи, ему в глаза и скажешь.`, "Повестка тура");
        },
      ];
      for (let wIdx = 0; wIdx < warmupPool.length && out.length < targetForAct - 2; wIdx++) {
        warmupPool[wIdx]();
      }
      if (firstMatch) {
        push(
          pisar,
          `Давайте не затягивать с разбором — впереди у нас плотный разговор по каждой игре ${roundTitle}. Логичнее всего начать с матча «${firstMatch.homeName}» — «${firstMatch.awayName}», потому что именно там проявились все главные тенденции тура.`,
          "Переход к матчам",
          { focusFixtureId: firstMatch.id }
        );
      }
      return out;
    }

    if (actIndex === 1) {
      if (!doneAll.length) {
        for (let k = 0; out.length < targetForAct; k++) {
          const sp = experts[k % experts.length];
          push(
            sp,
            `Пока свежих протоколов сыгранного тура не так много, самое время оценить общий баланс сил в чемпионате, физическую готовность лидеров и то, как тренерские штабы подходят к ближайшему отрезку сезона.`,
            "Общий анализ тура"
          );
        }
        return out;
      }

      const perMatchTarget = Math.max(14, Math.round(targetForAct / doneAll.length));
      doneAll.forEach((dm, idx) => {
        const pairTag = `${dm.homeName} — ${dm.awayName}`;
        const nextDm = doneAll[idx + 1];
        const sLead = [cherd, shnyak, pisar, shirok, vet][idx % 5];
        const sTac = [pisar, shirok, shnyak, vet, cherd][(idx + 1) % 5];
        const sMom = [shnyak, vet, cherd, pisar, shirok][(idx + 2) % 5];
        const sCrit = [shirok, vet, pisar, cherd, shnyak][(idx + 3) % 5];
        const sEnd = [cherd, pisar, shirok, shnyak, vet][(idx + 4) % 5];

        const winner = dm.hg > dm.ag ? dm.homeName : dm.ag > dm.hg ? dm.awayName : "";
        const loser = dm.hg > dm.ag ? dm.awayName : dm.ag > dm.hg ? dm.homeName : "";
        const isDraw = dm.hg === dm.ag;
        const matchStartCount = out.length;

        // 1. ЭТАП 1: ВПЕЧАТЛЕНИЯ О МАТЧЕ (4–5 реплик)
        push(
          sLead,
          pick([
            `Смотрел «${dm.homeName}» — «${dm.awayName}» от стартового свистка до последней секунды и, честно говоря, до сих пор под впечатлением. ${dm.derby ? "Настоящее дерби по градусу — ни одной проходной минуты, трибуны кипели с самого начала!" : `Матч получился с настоящим нервом — даже при итоговых ${dm.hg}:${dm.ag} по ощущениям там было событий на две игры вперёд.`}`,
            `Давайте честно про игру «${dm.homeName}» — «${dm.awayName}»: ещё до матча казалось, что команды закроются и будут катать аккуратный футбол, но реальность быстро всё перевернула. ${isDraw ? `Эти ${dm.hg}:${dm.ag} на табло — это не скучная ничья, а качели, где каждая сторона могла дожать.` : `Победа «${winner}» (${dm.hg}:${dm.ag}) оставила очень яркое послевкусие именно по качеству борьбы.`}`,
          ]),
          pairTag,
          { focusComp: dm.comp, focusFixtureId: dm.id }
        );
        push(
          sTac,
          `Первое, что бросилось в глаза в этом матче — контраст между первым и вторым таймами.${dm.halftimeScore ? ` На перерыв ушли при ${dm.halftimeScore}, и по темпу чувствовалось, что главная развязка впереди.` : ""} Было видно, что никто не собирался отбывать номер.${dm.weather ? ` Причём условия (${dm.weather}) тоже накладывали отпечаток на скорость мяча и качество приёма.` : ""}`,
          pairTag,
          { focusFixtureId: dm.id }
        );
        // 2-я реплика подряд от того же спикера для живого ритма!
        if (idx % 2 === 0) {
          push(
            sTac,
            `И знаешь, что мне ещё понравилось? Энергия скамеек. Оба штаба буквально жили у бровки, подсказывали после каждого аута, и игроки на поле этот нерв чувствовали кожей.`,
            pairTag,
            { focusFixtureId: dm.id }
          );
        }
        push(
          sCrit,
          sCrit.id === "bubnov"
            ? `Да погодите вы про энергию! В первом тайме там брака хватало у обоих — мяч скакал, как горячая картошка, а в середине поля вообще никто не хотел брать ответственность за первый пас!`
            : sCrit.id === "shirokov"
              ? `Впечатления впечатлениями, но первые минут двадцать команды присматривались друг к другу так осторожно, будто боялись лишний раз за центральный круг шагнуть. Хорошо хоть потом раскрепостились.`
              : `А мне сразу понравился настрой хозяев на первых минутах — «${dm.homeName}» вышел без мандража, сразу пошёл в высокий стык и показал трибунам, что готов диктовать условия.`,
          pairTag,
          { focusFixtureId: dm.id }
        );

        // 2. ЭТАП 2: ТАКТИЧЕСКИЙ И ИГРОВОЙ АНАЛИЗ (5–7 реплик)
        push(
          pisar,
          `Если разложить игру «${dm.homeName}» — «${dm.awayName}» тактически, ключ был в том, как работали полуфланги и зона перед штрафной.${dm.tacticsHome || dm.tacticsAway ? ` По расстановкам (${dm.tacticsHome || "базовая структура"} у хозяев против ${dm.tacticsAway || "симметричного блока"} гостей) было заметно желание перегружать центр.` : ""} ${dm.coachHome || dm.coachAway ? `Штабы (${dm.coachHome || "хозяев"} и ${dm.coachAway || "гостей"}) построили встречу как шахматную партию с постепенным наращиванием давления.` : ""}`,
          pairTag,
          { focusFixtureId: dm.id }
        );
        if (dm.statsSummary) {
          push(
            shnyak,
            `Вот цифры, которые всё объясняют: ${dm.statsSummary}. Когда смотришь на удары и ожидаемые голы, сразу становится понятно, кто реально создавал остроту с игры, а кто просто отбивался и надеялся на редкий контрвыпад.`,
            pairTag,
            { focusFixtureId: dm.id }
          );
        } else {
          push(
            shnyak,
            `По игровому рисунку бросалось в глаза, насколько по-разному команды выходили из-под прессинга: у одной стороны мяч доходил до тройки атаки за два-три касания, а у другой постоянно вяз на фланге под давлением.`,
            pairTag,
            { focusFixtureId: dm.id }
          );
        }
        push(
          sCrit,
          isDraw
            ? `При этом ни одна из команд не смогла удержать компактность на все девяносто минут. Как только линия обороны садилась на пять метров глубже, между защитниками и опорниками открывался коридор — заходи и бей!`
            : `Да и «${loser}» сам себе усложнил жизнь именно в организации игры без мяча. Когда ты не успеваешь накрывать подачу на фланге и даёшь принимать в опорной зоне с разворотом, противник тебя рано или поздно дожмёт.`,
          pairTag,
          { focusFixtureId: dm.id }
        );
        if (dm.substitutions.length) {
          push(
            pisar,
            `Огромную роль сыграли замены во втором тайме — посмотрите на ход: ${dm.substitutions.slice(0, 2).join("; ")}. Свежие ноги сразу подняли скорость перехода в атаку, и уставшие крайние защитники просто перестали успевать за рывками.`,
            pairTag,
            { focusFixtureId: dm.id }
          );
        }
        if (dm.halftimeAdjustments || dm.coachNote) {
          push(
            sMom,
            dm.halftimeAdjustments
              ? `И в перерыве штабы не отмалчивались: ${dm.halftimeAdjustments}. Вот это прямо чувствовалось с первых минут второго тайма — рисунок сдвинулся, пошли другие открывания за спину.`
              : `Не случайно после финального свистка в раздевалке прозвучало прямое объяснение: «${dm.coachNote}». По интонации было ясно, насколько тяжёлым получился этот тактический размен.`,
            pairTag,
            { focusFixtureId: dm.id }
          );
        }
        if (dm.topPerformers.length || dm.lowPerformers.length || dm.homeKeyPlayers.length || dm.awayKeyPlayers.length) {
          const fallbackStars = [...dm.homeKeyPlayers.slice(0, 2), ...dm.awayKeyPlayers.slice(0, 2)].join(", ");
          push(
            shnyak,
            `Если говорить персоналиями по оценкам матча: ${dm.topPerformers.length ? `ярче всех выглядели ${dm.topPerformers.join(", ")}` : `на ведущих ролях были ${fallbackStars || "лидеры обеих команд"}`}.${dm.lowPerformers.length ? ` А вот у ${dm.lowPerformers.join(", ")} игра откровенно не пошла — слишком много проигранной борьбы в ключевых зонах.` : fallbackStars && dm.topPerformers.length ? ` Отдельно отмечу вклад ключевых игроков в составе — ${fallbackStars}.` : ""}`,
            pairTag,
            { focusFixtureId: dm.id }
          );
        }

        // 3. ЭТАП 3: ПОКАДРОВЫЙ РАЗБОР МОМЕНТОВ И ПЕРЕЛОМНОГО ЭПИЗОДА (6–8 реплик)
        const momentsPool = dm.timelineMoments.length ? dm.timelineMoments : dm.keyMoments;
        if (dm.scorers.length) {
          push(
            cherd,
            `Теперь давайте по самым сочным моментам пройдёмся! По голам там вообще отдельная история: ${dm.scorers.slice(0, 4).join(", ")}. Каждый мяч вытекал из конкретной ситуации, но больше всего цепляет, как менялась психология команд сразу после взятия ворот.`,
            pairTag,
            { focusFixtureId: dm.id }
          );
        }
        if (momentsPool.length >= 2) {
          push(
            sMom,
            `Посмотрите на последовательность эпизодов: ${momentsPool.slice(0, 3).join(" → ")}. Вот по этой цепочке видно, как постепенно нарастало напряжение у штрафной и почему оборона начала трещать по швам.`,
            pairTag,
            { focusFixtureId: dm.id }
          );
          if (momentsPool.length >= 4) {
            push(
              sMom,
              `А дальше пошла вторая волна моментов: ${momentsPool.slice(3, 6).join(" → ")}. Вратарям и защитникам приходилось работать уже на пределе реакции — один шаг не туда, и мяч в сетке.`,
              pairTag,
              { focusFixtureId: dm.id }
            );
          }
        }
        push(
          sLead,
          `Но главный вопрос по матчу «${dm.homeName}» — «${dm.awayName}» — какой именно момент стал переломным и сломал игру? На мой взгляд, всё перевернул эпизод: ${dm.turningPoint}. До него сценарий ещё можно было развернуть в любую сторону, а сразу после — всё пошло по новым рельсам.`,
          pairTag,
          { focusFixtureId: dm.id }
        );
        push(
          vet,
          isBubnov
            ? `А почему этот эпизод случился?! Потому что в переломной точке «${dm.turningPoint}» люди просто выключились из эпизода на две секунды! На таком уровне две секунды потери концентрации — это сразу гол или катастрофа, и я бы за такую расслабленность жёстко спрашивал на разборе!`
            : `Согласен с тобой, именно «${dm.turningPoint}» всё перевернул! Видно было по лицам футболистов: одни сразу поймали кураж и полетели вперёд, а у вторых плечи опустились. В футболе психология после такого удара решает больше любой схемы.`,
          pairTag,
          { focusFixtureId: dm.id }
        );
        if (dm.motm || dm.savesCount > 0) {
          push(
            sTac,
            `${dm.motm ? `Неудивительно, что лучшим игроком встречи признали ${dm.motm}${dm.motmRating ? ` (оценка ${dm.motmRating})` : ""}` : "И отметить стоит тех, кто тащил в критические минуты"}. ${dm.motmQuote ? `Даже сам он после матча точно подметил: «${dm.motmQuote}».` : dm.savesCount > 0 ? `Плюс вратарь выручил в ${dm.savesCount} острых эпизодах — без этих сейвов счёт мог стать совсем другим.` : "Именно индивидуальное хладнокровие в решающей фазе отделило успех от разочарования."}`,
            pairTag,
            { focusFixtureId: dm.id }
          );
        }

        // 4. ЭТАП 4: СПОР, ИТОГ И ПЛАВНЫЙ МОСТИК (2–4 реплики)
        push(
          shirok,
          isDraw
            ? `Короче говоря, по «${dm.homeName}» — «${dm.awayName}» ничья ${dm.hg}:${dm.ag} абсолютно справедливая: обе стороны и создали, и напривозили достаточно, чтобы не уйти с нулём.`
            : `В сухом остатке «${winner}» забрал своё не случайно — в решающей трети поля решения были качественнее, а «${loser}» сам отдал инициативу, когда нужно было терпеть.`,
          pairTag,
          { focusFixtureId: dm.id }
        );

        // Однократная дополнительная дискуссия по конкретной паре (без зацикливания повторов)
        if (idx % 2 === 0 && dm.scorers.length) {
          push(sEnd, `В концовке «${dm.homeName}» — «${dm.awayName}» цена последнего паса у штрафной оказалась решающей: ${dm.homeKeyPlayers[0] || "лидеры"} и ${dm.awayKeyPlayers[0] || "оборона гостей"} играли уже на пределе.`, pairTag, { focusFixtureId: dm.id });
        } else if (dm.substitutions.length) {
          push(pisar, `Для тренерских штабов «${dm.homeName}» — «${dm.awayName}» этот матч наглядно показал цену своевременного выхода свежих игроков со скамейки.`, pairTag, { focusFixtureId: dm.id });
        }

        if (nextDm) {
          push(
            sEnd,
            `И вот интересная параллель: ровно та же проблема с контролем темпа после перерыва, что мы только что видели у «${dm.homeName}» и «${dm.awayName}», в полный рост всплыла в игре «${nextDm.homeName}» — «${nextDm.awayName}» — только там сюжет закрутился ещё круче.`,
            pairTag,
            { focusFixtureId: nextDm.id }
          );
        } else {
          push(
            cherd,
            `Вот такой получился разбор по всем играм ${roundTitle} — и заметили, сколько в каждом матче было пограничных свистков, жёстких стыков и спорных падений? Самое время подключать Сергея Лапочкина и смотреть на эти эпизоды глазами арбитра!`,
            "Переход к судейству",
            { focusFixtureId: dm.id }
          );
        }
      });

      return out;
    }

    if (actIndex === 2) {
      const refMatches = doneAll.filter((m) => m.varEpisodes.length || m.cards.length || m.refereeName);
      const sample = (refMatches.length ? refMatches : doneAll).slice(0, 6);
      const firstM = sample[0];

      push(
        cherd,
        `Сергей, мы тебя специально держали на самый горячий блок! В ${roundTitle} эмоций на поле и вокруг судейских решений было выше крыши${firstM ? ` — особенно много споров сразу после свистка вызвал матч «${firstM.homeName}» — «${firstM.awayName}»` : ""}. У нас тут Рома Широков с ${isBubnov ? "Александром Викторовичем" : "Евгением Серафимовичем"} уже готовы спорить по каждому контакту.`,
        "Включение арбитра",
        firstM ? { focusFixtureId: firstM.id } : undefined
      );
      push(
        refereeExpert,
        `Добрый вечер, коллеги! Споры после тура — это нормально, футбол без эмоций скучен. Но давайте сразу договоримся: я буду разбирать не «кому хотелось бы поставить пенальти», а конкретную трактовку правил игры, механику контакта и то, в какой момент по протоколу вообще имеет право включаться VAR.`,
        "Судейский разбор",
        firstM ? { focusFixtureId: firstM.id } : undefined
      );

      sample.forEach((dm, i) => {
        const incident = dm.varEpisodes[0] || dm.cards[0] || dm.turningPoint;
        const secondIncident = dm.varEpisodes[1] || dm.cards[1] || "";
        const challenger = [shirok, vet, cherd, shnyak, pisar][i % 5];
        const ally = [pisar, shnyak, cherd, vet, shirok][(i + 1) % 5];

        push(
          challenger,
          `Серёж, тогда сразу по «${dm.homeName}» — «${dm.awayName}» (${dm.hg}:${dm.ag})${dm.refereeName ? `, где судил ${dm.refereeName}` : ""}. Там в эпизоде «${incident}» пол-стадиона за голову схватились! По ощущениям со стороны кажется, что в одной ситуации судья даёт бороться, а через пять минут за то же самое свистит.`,
          `Судейство: ${dm.homeName} — ${dm.awayName}`,
          { focusFixtureId: dm.id }
        );
        push(
          refereeExpert,
          `Давай разберём спокойно по кадрам «${dm.homeName}» — «${dm.awayName}»${dm.refereeName ? ` (главный арбитр — ${dm.refereeName}${dm.varReferee ? `, на VAR — ${dm.varReferee}` : ""})` : ""}. ${dm.refereeSummary ? `Ключевая методическая оценка по игре: ${dm.refereeSummary}. ` : ""}В моменте «${incident}» арбитр в поле видел направление движения обоих игроков и оценивал интенсивность контакта. Важно не само касание, а повлияло ли оно на возможность соперника продолжить движение и была ли рука или нога в естественном положении.`,
          `Судейство: ${dm.homeName} — ${dm.awayName}`,
          { focusFixtureId: dm.id }
        );
        // Две подряд от Лапочкина для детального разбора
        if (secondIncident || dm.refereeRating != null) {
          push(
            refereeExpert,
            `${secondIncident ? `И вдогонку по второму эпизоду в той же встрече — «${secondIncident}»: здесь уже работала бригада на мониторе. ` : ""}${dm.refereeRating != null ? `Общая оценка бригады за этот матч вышла на уровне ${dm.refereeRating.toFixed ? dm.refereeRating.toFixed(1) : dm.refereeRating}, и с точки зрения единой планки единоборств линия выдержана ровно.` : "VAR по протоколу не вмешивается в пограничные игровые стыки, если у судьи в поле был хороший угол обзора и нет явной очевидной ошибки."}`,
            `Судейство: ${dm.homeName} — ${dm.awayName}`,
            { focusFixtureId: dm.id }
          );
        }
        push(
          ally,
          ally.id === "shirokov"
            ? `Слушай, Сергей, красиво по учебнику звучит — «интенсивность контакта, естественное положение»! Только футболист на скорости тридцать километров в час от лёгкого толчка в спину уже теряет шаг, а судья стоит в пятнадцати метрах и машет «играем».`
            : ally.id === "bubnov"
              ? `А я тебе так скажу, Сергей: половины этих скандалов не было бы, если б арбитры с десятой минуты жёстко пресекали мелкий фол в центре! Один раз промолчал, второй раз пожалел карточку — и к семидесятой минуте они друг другу ноги отрывают!`
              : ally.id === "lovchev"
                ? `Знаешь, Сергей, мне нравится, когда судья не прячется за монитор. Ошибиться живой человек может, но когда арбитр сам чувствует нерв игры и не превращает мужской футбол в балет — ему и игроки верят.`
                : `И по статистике жёлтых карточек видно, что арбитр пытался держать нить игры: где нужно — гасил градус разговорами, где перегибали — сразу доставал предупреждение.`,
          "Спор с арбитром",
          { focusFixtureId: dm.id }
        );
        push(
          refereeExpert,
          `Понимаю претензию, но как раз здесь и проходит граница между жёсткой контактной борьбой и фолом. Если свистеть каждое касание корпуса на скорости, мы получим по сорок пять фолов за матч и двадцать минут чистого игрового времени. Современные рекомендации требуют единого порога — и если арбитр держит его для обеих штрафных с первой до девяностой минуты, претензии быстро стихают.`,
          "Ответ арбитра",
          { focusFixtureId: dm.id }
        );
      });

      // Однократные дополнительные реплики о психологии судейства и VAR (без повторов)
      if (out.length < targetForAct - 3) {
        push(shnyak, `Сергей, а расскажи про психологию судейства в концовках, когда счёт скользкий и на скамейке все вскакивают после каждого аута. Насколько давление стадиона реально влияет на трактовку?`, "Психология арбитража");
        push(refereeExpert, `Опытный арбитр на шум трибун почти не реагирует — ты больше слушаешь звук самого стыка и смотришь на реакцию игроков рядом с мячом.`, "Психология арбитража");
      }
      if (out.length < targetForAct - 1) {
        push(cherd, `А с офсайдами и фазами атаки (APP) перед голами? Болельщики ведь до сих пор бесятся, когда команду возвращают на сорок секунд назад и отменяют гол!`, "Протокол VAR");
        push(refereeExpert, `Это самый непопулярный для эмоций пункт протокола, но он справедлив по букве закона: если атакующая фаза не прерывалась, нарушение в её начале проверяется.`, "Протокол VAR");
      }
      push(
        shnyak,
        `Сергей, спасибо за честный разбор без уходов от неудобных вопросов! А перед тем как перейти к таблице, давайте буквально в паре фраз оценим слова тренеров и футболистов до, в перерыве и после матчей — и их реальное состояние.`,
        "Переход к интервью"
      );
      return out;
    }

    if (actIndex === 3) {
      // Строго компактный блок на 50–70 слов: разбор интервью тренеров и футболистов ДО, ВО ВРЕМЯ (перерыв) и ПОСЛЕ матчей
      const m0 = doneAll[0];
      const m1 = doneAll[1] || doneAll[0];
      const cleanName = (nm?: string) => String(nm || "").replace(/\s*\(.*?\)/g, "").trim();
      const cHome = m0?.preCoachHome || m0?.coachHome || (m0 ? `штаб «${m0.homeName}»` : "тренеры команд");
      const cAway = m1?.postCoachAway || m1?.coachAway || (m1 ? `наставник «${m1.awayName}»` : "тренеры соперников");
      const htPl = m0?.htPlayerHome || m0?.htPlayerAway || cleanName(m0?.homeKeyPlayers?.[0]) || cleanName(m0?.awayKeyPlayers?.[0]) || "игроки основы";
      const postStar = m0?.motm || m1?.motm || cleanName(m1?.homeKeyPlayers?.[0]) || "лидеры атак";
      const htQ = m0?.halftimeQuoteHome || m0?.halftimeQuoteAway;
      const preQ = m0?.preQuoteHome || m0?.preQuoteAway;
      const postQ = m0?.postQuoteHome || m0?.postQuoteAway || m0?.motmQuote;

      const rawInterviewLines = [
        {
          prof: shnyak,
          text: preQ
            ? `${cHome} ещё до стартового свистка говорил про прессинг — и эти ожидания полностью подтвердились на поле.`
            : `${cHome} перед матчем требовал от «${m0?.homeName || "команды"}» плотного прессинга и скорости с первых минут.`,
          tag: "Интервью: до матча",
          fxId: m0?.id,
        },
        {
          prof: pisar,
          text: htQ
            ? `В перерыве ${htPl} точно передал настрой раздевалки, хотя по рывкам уже чувствовалась накопившаяся усталость.`
            : `В перерыве ${htPl} честно признал проблемы с подбором — по движению было видно, что ноги уже подсели.`,
          tag: "Интервью: перерыв и тонус",
          fxId: m0?.id,
        },
        {
          prof: vet,
          text: postQ
            ? `После свистка ${postStar} и ${cAway} выдали честные эмоции — по тону видно, кто отдал всё без остатка.`
            : `А после игры слова ${postStar} и ${cAway} показали главное: физически команды на пределе, но характер держат.`,
          tag: "Интервью: после матча",
          fxId: m1?.id,
        },
      ];
      rawInterviewLines.forEach((ln) => push(ln.prof, ln.text, ln.tag, ln.fxId ? { focusFixtureId: ln.fxId } : undefined));
      return enforceWordRangeOnLines(out, 70);
    }

    if (actIndex === 4) {
      const scen = snap.tournamentScenarios;
      const isCupFocus = snap.focusedComp === "cup";
      const isFnlFocus = snap.focusedComp === "fnl";

      if (isCupFocus && scen.cupGroups.length) {
        push(
          shnyak,
          `Поскольку только что завершился кубковый раунд, главный акцент сегодня — на таблице и раскладах Кубка России (правило 3/2/1/0 очк.: 3 за победу в основное время, 2 по пенальти, 1 за поражение в серии).`,
          "Расклады: Кубок России"
        );
        scen.cupGroups.slice(0, 4).forEach((grp: any, gIdx: number) => {
          const t0 = grp.teams[0];
          const t1 = grp.teams[1];
          const t2 = grp.teams[2];
          const sp = [cherd, pisar, shirok, shnyak][gIdx % 4];
          push(
            sp,
            `${grp.groupName} (${grp.roundsLeft > 0 ? `осталось ${grp.roundsLeft} тур(а)` : "группа завершена"}): ${t0 ? `лидер «${t0.name}» (${t0.pts} очк.) — ${t0.scenario}` : ""} ${t1 ? `«${t1.name}» (${t1.pts} очк.) — ${t1.scenario}` : ""}${t2 ? ` А «${t2.name}» с 3-й строчки: ${t2.scenario}` : ""}`,
            `Кубок: ${grp.groupName}`
          );
        });
        if (scen.cupKnockoutUpcoming.length) {
          push(
            pisar,
            `А в плей-офф Кубка уже вырисовываются пары: ${scen.cupKnockoutUpcoming.slice(0, 3).map((k: any) => `${k.pair} (${k.stageLabel})`).join(", ")} — там любая ошибка с ротацией стоит вылета.`,
            "Расклады: плей-офф Кубка"
          );
        }
        if (top1 && top2) {
          push(
            vet,
            `Короткой строкой про фон в РПЛ: там «${top1.name}» (${top1.pts} очк.) и «${top2.name}» (${top2.pts} очк.) продолжают гнаться друг за другом, и кубковая нагрузка напрямую влияет на их свежесть к чемпионату.`,
            "Контекст РПЛ"
          );
        }
      } else if (isFnlFocus && fnl0) {
        push(
          shnyak,
          `Главный акцент выпуска — Первая лига (ФНЛ, осталось ${scen.fnlRoundsLeft} туров): «${fnl0.name}» держит ${fnl0.pts} очк.${fnl0.keyPlayers?.[0] ? ` (выделяется ${fnl0.keyPlayers[0]})` : ""}${fnl1 ? `, «${fnl1.name}» (${fnl1.pts} очк.) идёт на второй прямой путёвке в РПЛ` : ""}${fnl2 ? `, а «${fnl2.name}» (${fnl2.pts} очк.) цепляется за зону стыков (3–4 места)` : ""}.`,
          "Таблицы и расклады ФНЛ"
        );
        push(
          pisar,
          `В верхней части таблицы ФНЛ цена каждой выездной ничьей огромна — длинные перелёты и плотный календарь проверяют глубину состава.`,
          "Первая лига (ФНЛ)"
        );
        if (top1 && top2) {
          push(cherd, `В РПЛ же фоново лидирует «${top1.name}» (${top1.pts} очк.) при «${top2.name}» (${top2.pts} очк.).`, "Контекст РПЛ");
        }
      } else {
        // Главный фокус — РПЛ!
        push(
          shnyak,
          `Главный фокус по итогам этого тура — конечно, на РПЛ и математических раскладах команд сезона ${snap.season}.${top1 ? ` При ${scen.rplRoundsLeft} оставшихся турах лидирует «${top1.name}» (${top1.pts} очк.${top1.keyPlayers?.[0] ? `, ведущий игрок — ${top1.keyPlayers[0]}` : ""})` : ""}${top2 ? `, «${top2.name}» (${top2.pts} очк.${top2.keyPlayers?.[0] ? `, выделяется ${top2.keyPlayers[0]}` : ""}) идёт следом` : ""}${top3 ? `, «${top3.name}» (${top3.pts} очк.) держится рядом.` : ""}`,
          "Таблицы и расклады РПЛ"
        );
        if (scen.rplTitleContenders.length) {
          scen.rplTitleContenders.slice(0, 4).forEach((c: any, idx: number) => {
            const sp = [pisar, shirok, cherd, vet][idx % 4];
            push(
              sp,
              `Расклад РПЛ для «${c.name}» (${c.pos}-е место, ${c.pts} очк.): ${c.scenario}`,
              "Чемпионские расклады РПЛ"
            );
          });
        } else if (top1 && top2) {
          push(
            pisar,
            `У «${top1.name}» разница мячей ${top1.gf}:${top1.ga}, у «${top2.name}» ${top2.gf}:${top2.ga}${top4 ? `, да и «${top4.name}» (${top4.pts} очк.) совсем рядом` : ""}. Сейчас выигрывает тот, кто стабильно забирает тяжёлые выезды.`,
            "Гонка лидеров РПЛ"
          );
        }
        if (bot0 && bot1) {
          push(
            vet,
            isBubnov
              ? `А вы в подвал таблицы РПЛ посмотрите! Между «${bot0.name}» (${bot0.pts} очк.${bot0.keyPlayers?.[0] ? `, вся надежда на ${bot0.keyPlayers[0]}` : ""}) и «${bot1.name}» (${bot1.pts} очк.) — настоящая рубка за то, чтобы не улететь в стыки 13–14 мест или прямой вылет 15–16!`
              : `И внизу таблицы РПЛ жарко не меньше: «${bot0.name}» (${bot0.pts} очк.) и «${bot1.name}» (${bot1.pts} очк.) считают каждое очко до зоны спасения и 13–14 стыков.`,
            "РПЛ: борьба за выживание"
          );
        }
        if (scen.cupGroups.length) {
          const g0 = scen.cupGroups[0];
          if (g0) {
            push(cherd, `Короткой строкой по Кубку России: в ${g0.groupName} лидирует «${g0.teams[0]?.name || "лидер"}» (${g0.teams[0]?.pts || 0} очк.), но главный нерв недели сейчас всё же в РПЛ.`, "Фон: Кубок России");
          }
        } else if (fnl0) {
          push(shnyak, `Фоново в ФНЛ лидируют «${fnl0.name}» (${fnl0.pts} очк.)${fnl1 ? ` и «${fnl1.name}» (${fnl1.pts} очк.)` : ""}.`, "Фон: ФНЛ");
        }
      }

      if (s0) {
        push(
          cherd,
          `По персоналиям в списке бомбардиров ориентир держит ${s0.name} из «${s0.teamName}» (${s0.goals} голов и ${s0.assists} передач, рейтинг ${s0.rating}).${s1 ? ` Следом — ${s1.name} («${s1.teamName}», ${s1.goals}+${s1.assists})` : ""}${s2 ? ` и ${s2.name} («${s2.teamName}», ${s2.goals}+${s2.assists})` : ""}.`,
          "Гонка бомбардиров"
        );
      }
      if (snap.transfers.length || snap.foreignOffers.length) {
        snap.transfers.slice(0, 2).forEach((tr: any) => {
          push(
            shnyak,
            `На трансферном рынке отметим переход ${tr.playerName} («${tr.fromName}» → «${tr.toName}», ${tr.typeLabel}) — посмотрим, как быстро он впишется в состав.`,
            "Трансферы"
          );
        });
        snap.foreignOffers.slice(0, 1).forEach((fo: any) => {
          push(
            shirok,
            `И вокруг ${fo.playerName} из «${fo.fromTeamName}» уже пишут про «${fo.foreignClub}»${fo.foreignCountry ? ` (${fo.foreignCountry})` : ""} — главное не потерять концентрацию на своих матчах.`,
            "Зарубежный интерес"
          );
        });
      }
      const ntNext = snap.nationalMainNext[0];
      const u21Next = snap.nationalU21Next[0];
      push(
        pisar,
        ntNext
          ? `Всё это напрямую ложится на стол штабу сборной России перед игрой с «${ntNext.opponent}» (${ntNext.date}): ${s0 ? `${s0.name} из «${s0.teamName}»` : "лидеры тура"} подтверждают свой уровень.`
          : `Штаб сборной России и молодёжки U21 внимательно фиксирует форму лидеров${u21Next ? ` перед матчем с «${u21Next.opponent}»` : ""}.`,
        "Сборная России"
      );
      push(
        cherd,
        `Расклады выверили — но самое интересное впереди: буквально на носу ${snap.upcomingRoundTitle}, и нашим экспертам пора отвечать за свои слова конкретными счётами!`,
        "Переход к прогнозам"
      );
      return out;
    }

    // actIndex === 5: Превью следующего тура и прогнозы экспертов
    push(
      cherd,
      `Итак, заглядываем вперёд — в ${snap.upcomingRoundTitle}.${todayList[0] ? ` Сразу же на афише горит пара «${todayList[0].homeName}» — «${todayList[0].awayName}»${todayList[0].derby ? " (горячее дерби!)" : ""}${todayList[0].homeKeyPlayers?.[0] ? `, где ждём перформанса от ${todayList[0].homeKeyPlayers[0]}` : ""}, да и в остальных встречах интриги хоть отбавляй.` : " Календарь плотный, времени на долгую передышку ни у кого нет."}`,
      "Превью тура"
    );
    if (todayList.length >= 2) {
      push(
        shnyak,
        `Я уже прикинул календарь ближайших дней: кроме «${todayList[0].homeName}» — «${todayList[0].awayName}», очень коварной выглядит игра «${todayList[1].homeName}» — «${todayList[1].awayName}»${todayList[2] ? ` и встреча «${todayList[2].homeName}» — «${todayList[2].awayName}»` : ""}. Тут важнее всего даже не громкое имя, а то, в какой форме подойдут лидеры вроде ${todayList[1].homeKeyPlayers?.[0] || "ключевых форвардов"} и как команды перенесут переезд.`,
        "Превью тура"
      );
      push(
        pisar,
        `И фактор первого гола в следующем туре будет колоссальным. Тренеры сейчас внимательно следят за свежестью игроков после плотного графика — первые полчаса могут быть очень осторожными.`,
        "Превью тура"
      );
    }

    const predsByFixture = new Map<string, MatchTvExpertPrediction[]>();
    for (const pr of predictions) {
      if (!predsByFixture.has(pr.fixtureId)) predsByFixture.set(pr.fixtureId, []);
      predsByFixture.get(pr.fixtureId)!.push(pr);
    }

    Array.from(predsByFixture.values()).forEach((fxPreds, mIdx) => {
      const firstP = fxPreds[0];
      if (!firstP) return;
      const fxMeta = todayList.find((t: any) => t.id === firstP.fixtureId);
      const playersMention = [fxMeta?.homeKeyPlayers?.[0], fxMeta?.awayKeyPlayers?.[0]].filter(Boolean).join(" против ");
      const opener = [cherd, shnyak, pisar, shirok, vet][mIdx % 5];
      push(
        opener,
        `Теперь к паре «${firstP.homeName}» — «${firstP.awayName}» (${firstP.compLabel})${playersMention ? ` — ждём дуэли ${playersMention}` : ""} — здесь каждый из нас зафиксирует свой прогноз и сценарий.`,
        `${firstP.homeName} — ${firstP.awayName}`,
        { focusFixtureId: firstP.fixtureId }
      );
      fxPreds.forEach((pr, eIdx) => {
        const prof = getExpertProfile(pr.expertId) || experts[eIdx % experts.length];
        const reactionPrefix = eIdx === 0
          ? `Открою прогнозы по матчу «${pr.homeName}» — «${pr.awayName}»:`
          : prof.id === "shirokov"
            ? `А я не согласен с оптимистами по «${pr.homeName}» — «${pr.awayName}»:`
            : prof.id === "bubnov"
              ? `У меня свой строгий расчёт по дисциплине и браку в «${pr.homeName}» — «${pr.awayName}»:`
              : `Мой взгляд на игру «${pr.homeName}» — «${pr.awayName}»:`;
        push(
          prof,
          `${reactionPrefix} сценарий «${pr.scenarioTitle}». ${pr.scenarioText} Ставлю на ${pr.predictedScore}.`,
          `${pr.homeName} — ${pr.awayName}`,
          { focusFixtureId: pr.fixtureId, predictionId: pr.id }
        );
      });
    });

    if (out.length < targetForAct - 2) {
      push(cherd, `На доске прогнозов сегодня ни одного дежурного счёта — каждый гнёт свою линию и отвечает за свой взгляд на футбол.`, "Обсуждение прогнозов");
      push(shnyak, `Тем интереснее будет открывать этот лист в следующем выпуске и смотреть, кто реально угадал нерв ${snap.focusedCompLabel}.`, "Обсуждение прогнозов");
    }

    push(
      cherd,
      `Прогнозы записаны, споры зафиксированы — никто назад уже не открутит! Ждём стартовых свистков ${snap.upcomingRoundTitle}, а сразу после развязки снова соберёмся здесь в студии «ТВ».`,
      "Финал выпуска"
    );
    push(
      shnyak,
      `Всем яркого футбола в ближайшие дни — увидимся в следующем разборе!`,
      "Финал выпуска"
    );

    return out;
  }

  function buildSupplementalContextualLine(
    actIdx: number,
    slotIdx: number,
    experts: MatchTvExpertProfile[],
    refereeExpert: MatchTvExpertProfile,
    snap: ReturnType<typeof collectStudioSnapshot>,
    predictions: MatchTvExpertPrediction[]
  ) {
    const [cherd, shnyak, pisar, shirok, vet] = experts;
    const isBubnov = vet.id === "bubnov";
    const doneAll = snap.doneMatches;
    const dm = doneAll.length ? doneAll[slotIdx % doneAll.length] : null;
    const pr = predictions.length ? predictions[slotIdx % predictions.length] : null;
    const top1 = snap.rplLeaders[0];
    const top2 = snap.rplLeaders[1];
    const sp = actIdx === 2 && slotIdx % 2 === 1
      ? refereeExpert
      : experts[(slotIdx + actIdx) % experts.length];

    if (actIdx === 1 && dm) {
      const starHint = dm.topPerformers[0] || dm.homeKeyPlayers[0] || dm.awayKeyPlayers[0] || "";
      const variants = [
        `Если ещё раз вернуться к деталям «${dm.homeName}» — «${dm.awayName}», посмотрите, насколько изменилась плотность линий после перерыва: ${dm.halftimeScore ? `после ${dm.halftimeScore} в первом тайме` : "во второй половине"} цена любой ошибки на подборе взлетела вдвое.`,
        `И в этом же матче «${dm.homeName}» — «${dm.awayName}» обращает на себя внимание психология после эпизода «${dm.turningPoint}»: одна команда сразу поверила в свой план, а другая зажалась в собственной штрафной.`,
        `Причём при итоговых ${dm.hg}:${dm.ag} ${dm.statsSummary ? `статистика (${dm.statsSummary}) подтверждает, что дело не в одном шальном отскоке, а в том, кто дольше держал структуру.` : "всё решили мелкие детали в единоборствах и своевременные перестроения."}`,
        `Да, и по индивидуальным действиям в «${dm.homeName}» — «${dm.awayName}»${dm.motm ? ` игра ${dm.motm} стала ориентиром для партнёров` : starHint ? ` выделялся ${starHint}` : " лидеры взяли на себя игру в самый тяжёлый момент"} — вот из таких отрезков и складывается результат тура.`,
      ];
      return {
        speakerId: sp.id,
        text: variants[slotIdx % variants.length],
        topicTag: `${dm.homeName} — ${dm.awayName}`,
        focusFixtureId: dm.id,
      };
    }

    if (actIdx === 2 && dm) {
      const inc = dm.varEpisodes[0] || dm.cards[0] || dm.turningPoint;
      const text = sp.id === refereeExpert.id
        ? `Добавлю по методике к «${dm.homeName}» — «${dm.awayName}»: в эпизоде «${inc}» главный арбитр ориентировался прежде всего на естественность движения защитника и наличие контроля над телом, поэтому решение полностью укладывается в современные трактовки.`
        : `Но согласись, Сергей, в эпизоде «${inc}» по «${dm.homeName}» — «${dm.awayName}» болельщику на трибуне в динамике кажется, что контакт куда жёстче, чем на стоп-кадре!`;
      return {
        speakerId: sp.id,
        text,
        topicTag: `Судейство: ${dm.homeName} — ${dm.awayName}`,
        focusFixtureId: dm.id,
      };
    }

    if (actIdx === 4) {
      const text = top1 && top2
        ? `И возвращаясь к гонке между «${top1.name}» (${top1.pts} очк.) и «${top2.name}» (${top2.pts} очк.) — на таком плотном графике глубина скамейки, решения тренеров и форма лидеров вроде ${top1.keyPlayers?.[0] || "ведущих бомбардиров"} весят больше любой красивой схемы на доске.`
        : `Плотный календарь сейчас безжалостно проверяет ширину состава каждой команды: кто не выдерживает ритм, моментально теряет позиции в таблице.`;
      return {
        speakerId: sp.id,
        text,
        topicTag: "Таблицы и глубина состава",
      };
    }

    if (actIdx === 5 && pr) {
      const text = `Ещё один штрих к паре «${pr.homeName}» — «${pr.awayName}» (прогноз ${pr.predictedScore}): важно, кто именно забьёт первым — если игра вскроется до перерыва, концовка там превратится в настоящие качели.`;
      return {
        speakerId: sp.id,
        text,
        topicTag: `${pr.homeName} — ${pr.awayName}`,
        focusFixtureId: pr.fixtureId,
        predictionId: pr.id,
      };
    }

    const genPool = [
      `Кстати, ${isBubnov ? "по проценту брака в переходных фазах" : "по настрою на первые пятнадцать минут"} этот тур вообще стал одним из самых нервных за последнее время — и в следующем уикенде градус точно не упадёт.`,
      `И посмотрите, как быстро меняются оценки: ещё вчера казалось, что одна команда поймала спад, а один удачный отрезок после перерыва полностью возвращает уверенность.`,
      `Вот за эту непредсказуемость мы такой футбол и разбираем до глубокой ночи — каждый тур подкидывает новую загадку для тренеров и игроков.`,
    ];
    return {
      speakerId: [cherd, shnyak, pisar, shirok, vet][slotIdx % 5].id,
      text: genPool[slotIdx % genPool.length],
      topicTag: ACT_DEFS[actIdx]?.title || "Студийное обсуждение",
    };
  }

  function calibrateAndAssembleShow(
    rawActsLines: any[][],
    host: MatchTvExpertProfile,
    experts: MatchTvExpertProfile[],
    cast: MatchTvExpertProfile[],
    snap: ReturnType<typeof collectStudioSnapshot>,
    predictions: MatchTvExpertPrediction[],
    settledPrev: MatchTvEpisode["settledPrevSummary"],
    themeSpec: { theme: MatchTvThemeSpec; posterHeadline: string; posterPreviewText: string; posterAgenda: string[] },
    generatedBy: "ai" | "hybrid" | "engine",
    episodeId: string,
    episodeNumber: number,
    dateStr: string,
    airStartedAt: number,
    posterPublishedAt: number,
    slotMeta: EpisodeSlotMeta,
    plannedAirAt?: number
  ): MatchTvEpisode {
    const actsCopy = rawActsLines.map((arr) => [...(arr || [])]);
    const refereeExpert = cast.find((c) => c.poolKind === "referee") || getExpertProfile("lapochkin") || host;
    const validCastIds = new Set(cast.map((c) => c.id));
    const roundTitle = snap.focusedRound?.displayTitle || "сыгранного тура";

    // Жёсткая межактовая очистка от дублей и повторяющихся фраз перед сборкой выпуска
    const seenAcrossEpisode: any[] = [];
    for (let a = 0; a < actsCopy.length; a++) {
      actsCopy[a] = dedupeDialogueLines(actsCopy[a], seenAcrossEpisode);
      seenAcrossEpisode.push(...actsCopy[a]);
    }

    const totalCount = () => actsCopy.reduce((sum, arr) => sum + arr.length, 0);
    const quotas = computeActTargetQuotas(snap.doneMatches.length);

    // 1. Для AI никогда не подмешиваем заготовленные реплики; для engine/hybrid добавляем ТОЛЬКО строго уникальные (без повторов!)
    if (generatedBy !== "ai") {
      const minGuard = Math.min(TARGET_REPLICAS_MIN, 110 + snap.doneMatches.length * 22 + predictions.length);
      let padGuard = 0;
      let consecutiveSkips = 0;
      while (totalCount() < minGuard && padGuard < 180 && consecutiveSkips < 12) {
        let bestAct = 1;
        let bestDeficit = -999;
        for (let a = 0; a < ACT_DEFS.length; a++) {
          if (a === 3) continue;
          const deficit = (quotas[a] || 40) - actsCopy[a].length;
          if (deficit > bestDeficit) {
            bestDeficit = deficit;
            bestAct = a;
          }
        }
        const extraLine = buildSupplementalContextualLine(bestAct, padGuard, experts, refereeExpert, snap, predictions);
        const allCurrent = actsCopy.flat();
        const uniqueCheck = dedupeDialogueLines([extraLine], allCurrent);
        if (uniqueCheck.length) {
          const arr = actsCopy[bestAct];
          const insertPos = arr.length > 2 ? arr.length - 1 : arr.length;
          arr.splice(insertPos, 0, uniqueCheck[0]);
          consecutiveSkips = 0;
        } else {
          consecutiveSkips++;
        }
        padGuard++;
      }
    }

    // 2. Если реплик больше лимита — сначала аккуратно объединяем соседние короткие реплики ОДНОГО спикера (сохраняя смысл!),
    //    а при необходимости мягко ужимаем самый перегруженный раздел.
    const effectiveMax = Math.max(TARGET_REPLICAS_MAX, 315 + predictions.length);
    let trimGuard = 0;
    while (totalCount() > effectiveMax && trimGuard < 400) {
      // Находим раздел с наибольшим перебором относительно квоты (акт 3 интервью на 50–70 слов не трогаем)
      let overAct = 1;
      let maxOver = -999;
      for (let a = 0; a < ACT_DEFS.length; a++) {
        if (a === 3) continue;
        const over = actsCopy[a].length - (quotas[a] || 40);
        if (over > maxOver && actsCopy[a].length > 10) {
          maxOver = over;
          overAct = a;
        }
      }
      const arr = actsCopy[overAct];
      let merged = false;
      for (let i = 0; i < arr.length - 1; i++) {
        const cur = arr[i];
        const nxt = arr[i + 1];
        if (
          cur.speakerId === nxt.speakerId &&
          !nxt.predictionId &&
          (!cur.focusFixtureId || !nxt.focusFixtureId || cur.focusFixtureId === nxt.focusFixtureId) &&
          (String(cur.text || "").length + String(nxt.text || "").length <= 900)
        ) {
          cur.text = `${String(cur.text || "").trim()} ${String(nxt.text || "").trim()}`.trim();
          arr.splice(i + 1, 1);
          merged = true;
          break;
        }
      }
      if (!merged) {
        // Объединяем несмежные некритичные короткие вставки или удаляем самую короткую без привязки к прогнозу
        let dropIdx = -1;
        let shortestLen = Infinity;
        for (let i = 1; i < arr.length - 1; i++) {
          const ln = arr[i];
          if (ln.predictionId) continue;
          const len = String(ln.text || "").length;
          if (len < shortestLen) {
            shortestLen = len;
            dropIdx = i;
          }
        }
        if (dropIdx >= 0) arr.splice(dropIdx, 1);
        else if (arr.length > 1) arr.pop();
        else break;
      }
      trimGuard++;
    }

    // Финальная сквозная очистка от любых дублей после сжатия/слияний
    const finalSeen: any[] = [];
    for (let a = 0; a < ACT_DEFS.length; a++) {
      actsCopy[a] = dedupeDialogueLines(actsCopy[a] || [], finalSeen);
      finalSeen.push(...actsCopy[a]);
    }

    const flatLines: MatchTvShowLine[] = [];
    const actsMeta: MatchTvShowAct[] = [];
    let cursorSec = 0;
    let lineIdx = 0;

    for (let aIdx = 0; aIdx < ACT_DEFS.length; aIdx++) {
      const aDef = ACT_DEFS[aIdx];
      const actStart = cursorSec;
      const arr = actsCopy[aIdx] || [];
      for (const raw of arr) {
        const spId = validCastIds.has(raw.speakerId) ? raw.speakerId : cast[lineIdx % cast.length].id;
        const prof = getExpertProfile(spId) || host;
        const dur = estimateReplicaSec(raw.text);
        flatLines.push({
          id: `tvl_${episodeId}_${lineIdx}`,
          index: lineIdx,
          actIndex: aIdx,
          actTitle: aDef.title,
          speakerId: prof.id,
          speakerName: prof.name,
          speakerRole: prof.roleTitle,
          speakerBadge: prof.badge,
          accent: prof.accent,
          text: String(raw.text || "").trim(),
          topicTag: String(raw.topicTag || aDef.title),
          focusComp: raw.focusComp,
          focusTeamId: raw.focusTeamId,
          focusTeamName: raw.focusTeamName,
          focusPlayerId: raw.focusPlayerId,
          focusPlayerName: raw.focusPlayerName,
          focusFixtureId: raw.focusFixtureId,
          predictionId: raw.predictionId,
          durationSec: dur,
          startSec: cursorSec,
          endSec: cursorSec + dur,
        });
        cursorSec += dur;
        lineIdx++;
      }
      actsMeta.push({
        actIndex: aIdx,
        title: aDef.title,
        subtitle: aDef.subtitle,
        startSec: actStart,
        endSec: cursorSec,
        replicaCount: arr.length,
      });
    }

    const predMatchesCount = new Set(predictions.map((p) => p.fixtureId)).size;
    // Хайлайты для афиши — строго БЕЗ спойлеров счёта!
    const highlights: string[] = [
      `Тур в разборе: ${roundTitle} (${snap.doneMatches.length} матчей)`,
      `Анализ моментов, голов, сейвов вратарей и решений VAR`,
      `Следующий тур: ${snap.upcomingRoundTitle}`,
      `Прогнозы всех экспертов: ${predMatchesCount} матч(ей), ${predictions.length} прогнозов в программе`,
    ];

    const todayMatchesPreview = (snap.todayMatches.length ? snap.todayMatches : snap.upcomingMatches)
      .slice(0, 8)
      .map((m) => ({
        id: m.id,
        compLabel: m.compLabel,
        pair: `${m.homeName} — ${m.awayName}`,
        time: `${m.matchDate} ${m.matchTime}`,
        round: m.round,
      }));

    // В разборе тура сохраняем ВСЕ матчи конкретного выбранного тура
    const playedMomentsPreview = snap.doneMatches.map((m) => ({
      fixtureId: m.id,
      compLabel: m.compLabel,
      round: m.round,
      pair: `${m.homeName} — ${m.awayName}`,
      score: `${m.hg}:${m.ag}`,
      keyMoments: m.keyMoments.slice(0, 6),
      turningPoint: m.turningPoint,
      motm: m.motm ? `${m.motm}${m.motmRating ? ` (${m.motmRating})` : ""}` : undefined,
    }));

    return {
      id: episodeId,
      episodeNumber,
      dateStr,
      dateLabelRu: ctx.ruDateStr(dateStr),
      season: snap.season,
      slotType: slotMeta.slotType,
      showBrand: slotMeta.showBrand,
      posterTimeLabel: slotMeta.posterTimeLabel,
      plannedAirAt: plannedAirAt || 0,
      title: `«${slotMeta.showBrand}» · ${roundTitle} (Выпуск №${episodeNumber})`,
      subtitle: themeSpec.theme.dedicationTitle,
      theme: themeSpec.theme,
      posterHeadline: themeSpec.posterHeadline,
      posterPreviewText: themeSpec.posterPreviewText,
      posterAgenda: themeSpec.posterAgenda,
      posterPublishedAt,
      scheduledStartLabel: slotMeta.scheduledStartLabel,
      createdAt: Date.now(),
      airStartedAt,
      durationSec: cursorSec,
      replicaCount: flatLines.length,
      avgSecPerReplica: Math.round((cursorSec / Math.max(1, flatLines.length)) * 10) / 10,
      generatedBy,
      focusedRound: snap.focusedRound,
      upcomingRoundTitle: snap.upcomingRoundTitle,
      hostId: host.id,
      panelIds: experts.map((x) => x.id),
      cast,
      acts: actsMeta,
      lines: flatLines,
      predictions,
      settledPrevSummary: settledPrev,
      highlights,
      todayMatchesPreview,
      playedMomentsPreview,
      snapshotMeta: {
        doneMatchesCount: snap.doneMatches.length,
        todayMatchesCount: snap.todayMatches.length,
        upcomingMatchesCount: snap.upcomingMatches.length,
        transfersCount: snap.transfers.length,
        rplLeader: snap.rplLeaders[0]?.name,
        fnlLeader: snap.fnlLeaders[0]?.name,
        topScorer: snap.topScorers[0]?.name,
        focusedRoundTitle: snap.focusedRound?.displayTitle,
      },
    };
  }

  function isTransientAiError(err: any): boolean {
    if (!err || err.authInvalid || err.leaked || err.daily || err.quotaExhausted || err.noLLM || err.capped) return false;
    const status = Number(err.status || 0);
    if (status === 401 || status === 403 || status === 404) return false;
    const msg = String(err.message || err || "").toLowerCase();
    return (
      status === 503 ||
      status >= 500 ||
      err.networkError === true ||
      err.name === "AbortError" ||
      msg.includes("high demand") ||
      msg.includes("unavailable") ||
      msg.includes("503") ||
      msg.includes("overloaded") ||
      msg.includes("timeout")
    );
  }

  async function callMatchTvAi(sys: string, prompt: string, opts: any): Promise<any> {
    let lastErr: any;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        return await ctx.llmJSON(sys, prompt, opts);
      } catch (err: any) {
        lastErr = err;
        if (!isTransientAiError(err) || attempt >= 2) throw err;
        await new Promise((r) => setTimeout(r, 1400 * (attempt + 1)));
      }
    }
    throw lastErr;
  }

  function buildStudioSysPrompt(experts: MatchTvExpertProfile[], refereeExpert: MatchTvExpertProfile, slotMeta: EpisodeSlotMeta): string {
    const names = experts.map((e) => e.shortName).join(", ");
    const hostName = experts[0]?.name || "Георгий Черданцев";
    return `Ты — главный сценарист популярной футбольной телепрограммы «${slotMeta.showBrand}» на канале «ТВ».
В студии работают эксперты (${names}), а судейский эксперт ${refereeExpert.name} (бывший арбитр ФИФА) подключается по спорным свисткам, карточкам и работе VAR. В самом начале программы ${hostName} открывает эфир для зрителей, объясняет, где все находятся (студия канала «ТВ», программа «${slotMeta.showBrand}»), и представляет всех участников выпуска — после чего участники студии общаются абсолютно на равных без скучных «выступлений по очереди».

КРИТИЧЕСКИЕ ПРАВИЛА ЖИВОГО ОБЩЕНИЯ И КАЧЕСТВА ТЕКСТА:
1) ОБЯЗАТЕЛЬНОЕ ОТКРЫТИЕ ЭФИРА (в 1-м разделе): программа НЕ начинается с середины спора! Сначала нужно:
   - поприветствовать зрителей (${slotMeta.isNight ? "доброй ночи, прямой ночной эфир" : "живое приветствие по времени эфира"});
   - рассказать зрителям, где они находятся (в футбольной студии канала «ТВ» на программе «${slotMeta.showBrand}», какая атмосфера и зачем собрались сегодня);
   - представить КАЖДОГО участника сегодняшней программы по имени и роли (всех присутствующих за столом экспертов + судейского эксперта ${refereeExpert.name}, который присоединится на судейский разбор), дав каждому представленному в студии короткую живую реплику-приветствие.
2) ПОЛНОСТЬЮ УБЕЙ КАНЦЕЛЯРИТ И ШАБЛОНЫ! Запрещены фразы вроде «Переходим к матчу...», «Соглашусь с вами обоими, но зафиксируем главное...», «Спасибо Сергею за чёткий судейский разбор», «Теперь перенесём внимание...», «Зато жизнь поправила наш прогноз». Переходы между мыслями и матчами обязаны рождаться естественно из реплик — через спор, сравнение, иронию, параллель с другим эпизодом или подкол коллеги!
3) РЕПЛИКИ МОГУТ ИДТИ НЕ ПО ОЧЕРЕДИ — ОДИН СПИКЕР МОЖЕТ ГОВОРИТЬ 2 (И ДАЖЕ 3) РЕПЛИКИ ПОДРЯД! Например: сначала короткая эмоциональная реакция («Да подожди ты, Коль, ты серьёзно?!»), а следующей репликой — подробный тактический разбор эпизода; или закончил мысль по одной игре и следующей репликой сам перебросил мостик дальше. Никакого механического чередования по кругу!
4) РАЗНАЯ И СВОБОДНАЯ ДЛИНА РЕПЛИК: одна реплика — это не обязательно 1 предложение! Чередуй острые короткие выкрики/перебивки (1 предложение), живой обмен мнениями (2–3 предложения) и глубокие развёрнутые монологи-разборы на 4–8 предложений, когда эксперт по полочкам разбирает тактику, расстановку, ошибку защитника или переломный момент.
5) ЖИВАЯ РАЗГОВОРНАЯ РЕЧЬ И ХАРАКТЕР КАЖДОГО:
   - Обращения по именам и по-свойски («Жор», «Дим», «Коль», «Ром», «Серёж», «Александр Викторович» / «Евгений Серафимович»), перебивания, несогласие, ирония, риторические вопросы, настоящий футбольный язык (подбор, обрез, привоз, полуфланг, низкий блок, второй темп, стандарт, разрыв между линиями, навал, контрпрессинг, сушить игру).
   - У каждого свой темперамент: Черданцев заводится от драмы и концовок, Шнякин бьёт цифрами, микродеталями и реакциями бровки, Писарев раскладывает тренерские схемы и замены, Широков язвит и рубит правду без скидок на имена, Ловчев болеет сердцем и требует характера, Бубнов громит за процент брака, ТТД и провалы опорной зоны, Лапочкин держит ледяное спокойствие и разбирает трактовки правил.
6) НИКОГДА не упоминай количество реплик, хронометраж, «Матч ТВ», ставки, коэффициенты и деньги. Отвечай строго валидным JSON.
7) ЗАПРЕТ НА ПОВТОРЫ И ДУБЛИ: категорически нельзя повторять одни и те же фразы, вводные штампы, пересказывать уже озвученный счёт по второму кругу или дублировать чужую мысль другими словами! Никакого «договорить то же самое другими словами» — каждая реплика обязана нести абсолютно новую мысль, деталь или расклад.
8) КОНКРЕТНЫЕ ФАМИЛИИ ИГРОКОВ, ТРЕНЕРОВ И КЛУБОВ: обязательно называй в разборе реальные имена и фамилии футболистов (бомбардиров, распасовщиков, защитников, вратарей, лучших и провалившихся игроков матча), главных тренеров и названия клубов из переданных фактов (scorers, topPerformers, lowPerformers, homeKeyPlayers, awayKeyPlayers, coaches, motm, keyPlayers). Категорически избегай обезличенных фраз вроде «нападающий хозяев» или «вратарь гостей», когда фамилия игрока есть в данных!
9) ТУРНИРНЫЙ АКЦЕНТ ВЫПУСКА: главный приоритет программы всегда принадлежит тому турниру, чей тур только что завершился! Если завершился тур РПЛ — 80–85% аналитики, таблицы и раскладов про РПЛ; если завершился тур Кубка России — 80–85% внимания про Кубок России (группы, очки 3/2/1/0, серии пенальти, Путь РПЛ / Путь регионов, плей-офф), без увода эфира в чужие таблицы.`;
  }

  function normalizeLineForDedupe(text: string): string {
    return String(text || "")
      .toLowerCase()
      .replace(/ё/g, "е")
      .replace(/[«»"'`.,!?;:()—–\-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function tokenizeForSimilarity(normText: string): string[] {
    return normText
      .split(" ")
      .filter((w) => w.length >= 4 || /^\d+$/.test(w));
  }

  function extractBigrams(toks: string[]): Set<string> {
    const out = new Set<string>();
    for (let i = 0; i < toks.length - 1; i++) {
      out.add(`${toks[i]}_${toks[i + 1]}`);
    }
    return out;
  }

  function isTooSimilarLine(
    normA: string,
    toksA: string[],
    normB: string,
    toksB: string[],
    bigramsA?: Set<string>,
    bigramsB?: Set<string>
  ): boolean {
    if (!normA || !normB) return false;
    if (normA === normB) return true;
    const minLen = Math.min(normA.length, normB.length);
    if (minLen >= 24) {
      if (normA.includes(normB) || normB.includes(normA)) return true;
      if (minLen >= 28 && normA.slice(0, 28) === normB.slice(0, 28)) return true;
    }
    if (toksA.length >= 5 && toksB.length >= 5) {
      const setB = new Set(toksB);
      let common = 0;
      for (const w of toksA) {
        if (setB.has(w)) common++;
      }
      const overlap = common / Math.min(toksA.length, toksB.length);
      if (overlap >= 0.50) return true;
    }
    const bgA = bigramsA || extractBigrams(toksA);
    const bgB = bigramsB || extractBigrams(toksB);
    if (bgA.size >= 4 && bgB.size >= 4) {
      let commonBg = 0;
      for (const g of bgA) {
        if (bgB.has(g)) commonBg++;
      }
      if (commonBg / Math.min(bgA.size, bgB.size) >= 0.38) return true;
    }
    return false;
  }

  function splitIntoSentencesForDedupe(text: string): string[] {
    return String(text || "")
      .split(/(?<=[.!?])\s+(?=[А-ЯЁA-Z«"0-9])/u)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function dedupeSentencesWithinLine(
    text: string,
    seenSentences: Array<{ norm: string; toks: string[]; bg: Set<string> }>,
    allowSharedLead = false
  ): string {
    const sents = splitIntoSentencesForDedupe(text);
    if (sents.length <= 1) return text;
    const keptSents: string[] = [];
    for (const s of sents) {
      const n = normalizeLineForDedupe(s);
      if (!n) continue;
      const t = tokenizeForSimilarity(n);
      const b = extractBigrams(t);
      let dupSent = false;
      for (const prev of seenSentences) {
        if (allowSharedLead) {
          if (n === prev.norm) {
            dupSent = true;
            break;
          }
        } else if (isTooSimilarLine(n, t, prev.norm, prev.toks, b, prev.bg)) {
          dupSent = true;
          break;
        }
      }
      if (!dupSent) {
        keptSents.push(s);
        if (t.length >= 4) seenSentences.push({ norm: n, toks: t, bg: b });
      }
    }
    return keptSents.length ? keptSents.join(" ").trim() : "";
  }

  function dedupeDialogueLines(lines: any[], priorLines: any[] = []): any[] {
    const history: Array<{ norm: string; toks: string[]; bg: Set<string>; predId?: string }> = [];
    const seenSentences: Array<{ norm: string; toks: string[]; bg: Set<string> }> = [];
    const seenPredIds = new Set<string>();

    const recordSentenceEntries = (rawText: string) => {
      for (const s of splitIntoSentencesForDedupe(rawText)) {
        const sn = normalizeLineForDedupe(s);
        const st = tokenizeForSimilarity(sn);
        if (st.length >= 4) {
          seenSentences.push({ norm: sn, toks: st, bg: extractBigrams(st) });
        }
      }
    };

    for (const p of priorLines || []) {
      const norm = normalizeLineForDedupe(p?.text || "");
      if (!norm) continue;
      if (p?.predictionId) seenPredIds.add(String(p.predictionId));
      const toks = tokenizeForSimilarity(norm);
      history.push({ norm, toks, bg: extractBigrams(toks), predId: p?.predictionId ? String(p.predictionId) : undefined });
      recordSentenceEntries(p?.text || "");
    }

    const kept: any[] = [];
    for (const item of lines || []) {
      const rawTxt = String(item?.text || "").replace(/\s+/g, " ").trim();
      if (!rawTxt) continue;
      const predId = item?.predictionId ? String(item.predictionId) : undefined;
      const isUniquePredAnchor = !!(predId && !seenPredIds.has(predId));

      const txt = isUniquePredAnchor ? rawTxt : dedupeSentencesWithinLine(rawTxt, seenSentences, false);
      if (!txt || txt.length < 8) continue;

      const norm = normalizeLineForDedupe(txt);
      const toks = tokenizeForSimilarity(norm);
      const bg = extractBigrams(toks);
      let dup = false;
      for (const prev of history) {
        if (isUniquePredAnchor) {
          if (norm === prev.norm) {
            dup = true;
            break;
          }
          if (toks.length >= 8 && prev.toks.length >= 8) {
            const setB = new Set(prev.toks);
            let common = 0;
            for (const w of toks) if (setB.has(w)) common++;
            if (common / Math.min(toks.length, prev.toks.length) >= 0.78) {
              dup = true;
              break;
            }
          }
        } else if (isTooSimilarLine(norm, toks, prev.norm, prev.toks, bg, prev.bg)) {
          dup = true;
          break;
        }
      }
      if (dup) continue;
      if (predId) seenPredIds.add(predId);
      history.push({ norm, toks, bg, predId });
      recordSentenceEntries(txt);
      kept.push({ ...item, text: txt });
    }
    return kept;
  }

  function mapAiLines(
    rawLines: any[],
    allCast: MatchTvExpertProfile[],
    fallbackPool: MatchTvExpertProfile[],
    defaultTag: string
  ) {
    const validIds = new Set(allCast.map((e) => e.id));
    const mapped = (Array.isArray(rawLines) ? rawLines : [])
      .filter((l: any) => l && typeof l.text === "string" && l.text.trim().length > 6)
      .map((l: any, idx: number) => ({
        speakerId: validIds.has(String(l.speakerId)) ? String(l.speakerId) : fallbackPool[idx % fallbackPool.length].id,
        text: String(l.text).trim(),
        topicTag: String(l.topicTag || defaultTag).slice(0, 65),
        focusFixtureId: l.focusFixtureId ? String(l.focusFixtureId) : undefined,
        predictionId: l.predictionId ? String(l.predictionId) : undefined,
      }));
    return dedupeDialogueLines(mapped);
  }

  function serializeDoneMatchForPrompt(m: any) {
    return {
      fixtureId: m.id,
      pair: `${m.homeName} — ${m.awayName}`,
      finalScore: `${m.hg}:${m.ag}${m.penScore ? ` (пен. ${m.penScore})` : ""}`,
      halftimeScore: m.halftimeScore || "",
      comp: m.compLabel,
      round: m.round,
      derby: m.derby,
      coaches: [m.coachHome ? `${m.homeName}: ${m.coachHome}` : "", m.coachAway ? `${m.awayName}: ${m.coachAway}` : ""].filter(Boolean).join("; "),
      homeKeyPlayers: m.homeKeyPlayers,
      awayKeyPlayers: m.awayKeyPlayers,
      tactics: [m.tacticsHome ? `${m.homeName}: ${m.tacticsHome}` : "", m.tacticsAway ? `${m.awayName}: ${m.tacticsAway}` : ""].filter(Boolean).join("; "),
      weather: m.weather || "",
      statsSummary: m.statsSummary || "",
      scorers: m.scorers,
      substitutions: m.substitutions,
      timelineMoments: m.timelineMoments,
      turningPoint: m.turningPoint,
      cards: m.cards,
      varEpisodes: m.varEpisodes,
      savesCount: m.savesCount,
      motm: m.motm ? `${m.motm}${m.motmRating ? ` (${m.motmRating})` : ""}` : "",
      motmQuote: m.motmQuote || "",
      topPerformers: m.topPerformers,
      lowPerformers: m.lowPerformers,
      halftimeAdjustments: m.halftimeAdjustments || "",
      postQuotes: [m.postQuoteHome ? `${m.homeName}: «${m.postQuoteHome}»` : "", m.postQuoteAway ? `${m.awayName}: «${m.postQuoteAway}»` : ""].filter(Boolean).join(" | "),
    };
  }

  function enforceWordRangeOnLines(lines: any[], maxWords = 70): any[] {
    const countWords = (txt: string) => String(txt || "").trim().split(/\s+/).filter(Boolean).length;
    const totalWords = () => lines.reduce((s, l) => s + countWords(l.text), 0);
    if (totalWords() <= maxWords + 2) return lines;
    const out = lines.map((l) => ({ ...l }));
    while (out.length > 3 && totalWords() > maxWords) {
      out.pop();
    }
    if (totalWords() > maxWords + 2) {
      const perCap = Math.max(12, Math.floor(maxWords / Math.max(1, out.length)));
      for (const item of out) {
        const words = String(item.text || "").trim().split(/\s+/).filter(Boolean);
        if (words.length > perCap) {
          let cut = words.slice(0, perCap).join(" ").replace(/[,;:\-–—]+$/g, "");
          if (!/[.!?]$/.test(cut)) cut += ".";
          item.text = cut;
        }
      }
    }
    return out;
  }

  function buildActPromptSpec(
    actIndex: number,
    experts: MatchTvExpertProfile[],
    refereeExpert: MatchTvExpertProfile,
    snap: ReturnType<typeof collectStudioSnapshot>,
    predictions: MatchTvExpertPrediction[],
    settledPrev: MatchTvEpisode["settledPrevSummary"],
    theme: MatchTvThemeSpec,
    targetLines: number,
    slotMeta: EpisodeSlotMeta
  ) {
    const aDef = ACT_DEFS[actIndex];
    const roundTitle = snap.focusedRound?.displayTitle || "сыгранного тура";
    const fComp = snap.focusedComp || "rpl";
    const isCupFocus = fComp === "cup";
    const isFnlFocus = fComp === "fnl";
    let contextObj: any;
    if (actIndex === 0) {
      const scen = snap.tournamentScenarios;
      contextObj = {
        showBrand: slotMeta.showBrand,
        channelName: "ТВ",
        studioLocation: slotMeta.isNight
          ? "Ночная футбольная студия канала «ТВ», программа «Ночной разбор» (прямой ночной эфир)"
          : `Футбольная студия канала «ТВ», программа «${slotMeta.showBrand}» (прямой эфир)`,
        airTimeLabel: slotMeta.scheduledStartLabel,
        hostSpeakerId: experts[0]?.id || "cherdantsev",
        hostName: experts[0]?.name || "Георгий Черданцев",
        participantsToIntroduce: [...experts, refereeExpert].map((p) => ({
          id: p.id,
          name: p.name,
          shortName: p.shortName,
          roleTitle: p.roleTitle,
          specialty: p.specialty,
          isRefereeGuest: p.poolKind === "referee",
        })),
        dateStr: snap.dateStr,
        focusedTour: roundTitle,
        focusedComp: fComp,
        focusedCompLabel: snap.focusedCompLabel,
        tournamentFocusDirective: snap.focusDirective,
        playedMatchesInTourCount: snap.doneMatches.length,
        roundMatchResults: snap.doneMatches.map((m) => ({
          fixtureId: m.id,
          pair: `${m.homeName} — ${m.awayName}`,
          score: `${m.hg}:${m.ag}${m.penScore ? ` (пен. ${m.penScore})` : ""}`,
          comp: m.compLabel,
          derby: !!m.derby,
          coaches: [m.coachHome, m.coachAway].filter(Boolean),
          scorers: m.scorers.slice(0, 4),
          topPerformers: m.topPerformers.slice(0, 2),
          homeKeyPlayers: m.homeKeyPlayers.slice(0, 2),
          awayKeyPlayers: m.awayKeyPlayers.slice(0, 2),
        })),
        ...(isCupFocus
          ? { cupGroupsOverview: scen.cupGroups.map((g: any) => g.summaryLine), rplLeaderBrief: snap.rplStandingsBrief.slice(0, 3) }
          : isFnlFocus
            ? { fnlStandingsTop5: snap.fnlLeaders.slice(0, 5), rplLeaderBrief: snap.rplStandingsBrief.slice(0, 3) }
            : { rplStandingsOverview: snap.rplStandingsBrief.slice(0, 8), rplBottomOverview: snap.rplStandingsBrief.slice(-4) }),
        upcomingTour: snap.upcomingRoundTitle,
        theme: theme.dedicationTitle,
        settledPrevPredictions: settledPrev.slice(0, 14),
      };
    } else if (actIndex === 1) {
      contextObj = {
        focusedTour: roundTitle,
        focusedComp: fComp,
        tournamentFocusDirective: snap.focusDirective,
        isCompleteTour: snap.focusedRound?.isComplete ?? true,
        playedRoundMatches: snap.doneMatches.map(serializeDoneMatchForPrompt),
      };
    } else if (actIndex === 2) {
      contextObj = {
        focusedTour: roundTitle,
        focusedComp: fComp,
        refereeExpertId: refereeExpert.id,
        refereeExpertName: refereeExpert.name,
        officiatingCases: snap.doneMatches.map((m) => ({
          fixtureId: m.id,
          pair: `${m.homeName} — ${m.awayName}`,
          score: `${m.hg}:${m.ag}`,
          refereeName: m.refereeName || "главный арбитр встречи",
          varReferee: m.varReferee || "",
          refereeRating: m.refereeRating,
          refereeSummary: m.refereeSummary,
          cards: m.cards,
          varEpisodes: m.varEpisodes,
          turningPoint: m.turningPoint,
          involvedPlayers: [...m.homeKeyPlayers.slice(0, 2), ...m.awayKeyPlayers.slice(0, 2)],
        })),
      };
    } else if (actIndex === 3) {
      contextObj = {
        focusedTour: roundTitle,
        matchInterviewsDigest: snap.doneMatches.slice(0, 5).map((m) => ({
          fixtureId: m.id,
          pair: `${m.homeName} — ${m.awayName}`,
          finalScore: `${m.hg}:${m.ag}`,
          halftimeScore: m.halftimeScore,
          preMatch: {
            home: m.preQuoteHome ? `${m.preCoachHome || m.coachHome || m.homeName}: «${m.preQuoteHome}»` : m.preCoachHome || m.coachHome,
            away: m.preQuoteAway ? `${m.preCoachAway || m.coachAway || m.awayName}: «${m.preQuoteAway}»` : m.preCoachAway || m.coachAway,
          },
          halftimePlayers: {
            home: m.halftimeQuoteHome ? `${m.htPlayerHome || m.homeKeyPlayers[0] || m.homeName}: «${m.halftimeQuoteHome}»` : m.htPlayerHome || m.homeKeyPlayers[0],
            away: m.halftimeQuoteAway ? `${m.htPlayerAway || m.awayKeyPlayers[0] || m.awayName}: «${m.halftimeQuoteAway}»` : m.htPlayerAway || m.awayKeyPlayers[0],
          },
          postMatch: {
            home: m.postQuoteHome ? `${m.postCoachHome || m.coachHome || m.homeName}: «${m.postQuoteHome}»` : m.postCoachHome || m.coachHome,
            away: m.postQuoteAway ? `${m.postCoachAway || m.coachAway || m.awayName}: «${m.postQuoteAway}»` : m.postCoachAway || m.coachAway,
            motm: m.motm ? `${m.motm}${m.motmMood ? ` (настрой: ${m.motmMood})` : ""}${m.motmQuote ? `: «${m.motmQuote}»` : ""}` : "",
          },
          keyPlayersState: [...m.homeKeyPlayers.slice(0, 2), ...m.awayKeyPlayers.slice(0, 2)],
        })),
      };
    } else if (actIndex === 4) {
      contextObj = {
        focusedTour: roundTitle,
        focusedComp: fComp,
        focusedCompLabel: snap.focusedCompLabel,
        tournamentFocusDirective: snap.focusDirective,
        ...(isCupFocus
          ? {
              cupScoringRule: snap.tournamentScenarios.cupScoringRule,
              cupGroups: snap.tournamentScenarios.cupGroups,
              cupKnockoutUpcoming: snap.tournamentScenarios.cupKnockoutUpcoming,
              rplBriefContext: snap.rplLeaders.slice(0, 3),
            }
          : isFnlFocus
            ? {
                fnlTop: snap.fnlLeaders,
                fnlPromotionRace: snap.tournamentScenarios.fnlPromotionRace,
                fnlStars: snap.topFnlStars,
                rplBriefContext: snap.rplLeaders.slice(0, 3),
              }
            : {
                rplTop: snap.rplLeaders,
                rplBottom: snap.rplBottom,
                rplRoundsLeft: snap.tournamentScenarios.rplRoundsLeft,
                rplIsEndOfSeason: snap.tournamentScenarios.rplIsEndOfSeason,
                rplTitleContenders: snap.tournamentScenarios.rplTitleContenders,
                rplRelegationBattle: snap.tournamentScenarios.rplRelegationBattle,
                cupSummaryBrief: snap.tournamentScenarios.cupGroups.slice(0, 2).map((g: any) => g.summaryLine),
                fnlTopBrief: snap.fnlLeaders.slice(0, 3),
              }),
        topScorers: snap.topScorers,
        transfers: snap.transfers,
        foreignOffers: snap.foreignOffers,
        nationalMainNext: snap.nationalMainNext,
        nationalU21Next: snap.nationalU21Next,
        ruleNote: "В ФНЛ зарубежные топ-клубы не заходят — только редкие скромные клубы и слабые лиги.",
      };
    } else {
      const upFxList = (snap.todayMatches.length ? snap.todayMatches : snap.upcomingMatches).slice(0, 8);
      const upMap = new Map(upFxList.map((m) => [m.id, m]));
      const groupedForecasts: any[] = [];
      const fxForecastMap = new Map<string, any>();
      for (const p of predictions) {
        if (!fxForecastMap.has(p.fixtureId)) {
          const upMeta = upMap.get(p.fixtureId);
          const grp = {
            fixtureId: p.fixtureId,
            match: `${p.homeName} — ${p.awayName}`,
            comp: p.compLabel,
            date: p.matchDate,
            time: p.matchTime,
            coaches: upMeta ? `${upMeta.homeCoach || p.homeName} vs ${upMeta.awayCoach || p.awayName}` : "",
            homeKeyPlayers: upMeta?.homeKeyPlayers || [],
            awayKeyPlayers: upMeta?.awayKeyPlayers || [],
            forecasts: [] as any[],
          };
          fxForecastMap.set(p.fixtureId, grp);
          groupedForecasts.push(grp);
        }
        fxForecastMap.get(p.fixtureId).forecasts.push({
          id: p.id,
          expertId: p.expertId,
          expertName: p.expertName,
          predictedScore: p.predictedScore,
          scenarioTitle: p.scenarioTitle,
          scenarioText: p.scenarioText,
        });
      }
      contextObj = {
        focusedTour: roundTitle,
        focusedComp: fComp,
        tournamentFocusDirective: snap.focusDirective,
        upcomingTour: snap.upcomingRoundTitle,
        keyStakesForNextRound: isCupFocus
          ? { cupGroupsCritical: snap.tournamentScenarios.cupGroups.filter((g: any) => !g.isFinished).slice(0, 4).map((g: any) => g.summaryLine), cupKnockoutUpcoming: snap.tournamentScenarios.cupKnockoutUpcoming }
          : { rplRoundsLeft: snap.tournamentScenarios.rplRoundsLeft, rplTitleContenders: snap.tournamentScenarios.rplTitleContenders.slice(0, 5) },
        todayFixtures: upFxList.map((m) => ({
          fixtureId: m.id,
          pair: `${m.homeName} — ${m.awayName}`,
          comp: m.compLabel,
          round: m.round,
          date: m.matchDate,
          time: m.matchTime,
          derby: m.derby,
          weather: m.weather,
          homeCoach: m.homeCoach,
          awayCoach: m.awayCoach,
          homeKeyPlayers: m.homeKeyPlayers,
          awayKeyPlayers: m.awayKeyPlayers,
        })),
        upcomingFixturesForecasts: groupedForecasts,
      };
    }

    const panelNames = experts.map((e) => e.shortName).join(", ");
    const allParticipantNames = [...experts, refereeExpert].map((e) => e.name).join(", ");
    const minL = actIndex === 3 ? 3 : Math.max(24, targetLines - 4);
    const maxL = actIndex === 3 ? 5 : Math.max(targetLines + 6, actIndex === 5 ? predictions.length + 14 : targetLines + 4);
    const act4TournamentInstruction = isCupFocus
      ? `- ОСОБЫЙ ПРИОРИТЕТ: только что завершился тур КУБКА РОССИИ! ~80–85% этого раздела посвяти ИМЕННО раскладам в Кубке России (cupGroups А–D, что нужно каждой команде за оставшиеся 1–2–3 тура для 1-го места / 1/8 Пути РПЛ / Пути регионов / избежания вылета по правилам 3/2/1/0 очк. + cupKnockoutUpcoming)!
- РПЛ (rplBriefContext) упоминай только коротким фоном в 1–2 фразах (кто сейчас в тонусе в чемпионате), не перетягивай главный фокус с Кубка!`
      : isFnlFocus
        ? `- ОСОБЫЙ ПРИОРИТЕТ: только что завершился тур ПЕРВОЙ ЛИГИ (ФНЛ)! Разбери подробно гонку в ФНЛ (fnlPromotionRace — кто выходит напрямую 1–2 и в стыки 3–4, звёзды fnlStars), а РПЛ упоминай только кратко!`
        : `- ОСОБЫЙ ПРИОРИТЕТ: только что завершился тур РПЛ! ~80–85% этого раздела посвяти ИМЕННО раскладам и таблице РПЛ (rplTitleContenders — кто сколько очков должен набрать и с кем играет, rplRelegationBattle — борьба за стыки 13–14 и спасение от 15–16, ключевые игроки и тренеры клубов РПЛ)!
- Кубок России (cupSummaryBrief) и ФНЛ (fnlTopBrief) затронь лишь 1–2 короткими репликами для общего фона, НЕ уводи фокус с РПЛ!`;

    const tourInstruction =
      actIndex === 0
        ? `Сгенерируй от ${minL} до ${maxL} уникальных реплик (${snap.focusDirective}). ОБЯЗАТЕЛЬНАЯ ПОСЛЕДОВАТЕЛЬНОСТЬ ОТКРЫТИЯ ПРОГРАММЫ «${slotMeta.showBrand}» (без единого повтора мыслей или фраз!):
(1) ПРИВЕТСТВИЕ И МЕСТО ДЕЙСТВИЯ: ${experts[0]?.name || "Георгий Черданцев"} (speakerId: "${experts[0]?.id || "cherdantsev"}") тепло приветствует зрителей (${slotMeta.isNight ? "прямой ночной эфир" : "живой эфир"}) и рассказывает, где все находятся (футбольная студия канала «ТВ», программа «${slotMeta.showBrand}»);
(2) ПРЕДСТАВЛЕНИЕ ВСЕХ УЧАСТНИКОВ: далее ведущий называет себя и поимённо представляет КАЖДОГО участника из participantsToIntroduce (${allParticipantNames}) — включая судейского эксперта ${refereeExpert.name}, который подключится позже, — а каждый эксперт за столом (${panelNames}) отвечает короткой живой репликой в своём характере (topicTag «Приветствие и студия» / «Представление участников»);
(3) КОРОТКИЙ ОБЗОР ТУРА И ТАБЛИЦЫ ПЕРЕД ДИСКУССИЕЙ (ОБЯЗАТЕЛЬНО ДО АНАЛИЗА И СПОРОВ!): в 2–4 ёмких живых репликах (topicTag «Обзор тура и таблицы») ведущий или Дмитрий Шнякин кратко подводит черту под ${roundTitle}: что тур ${snap.focusedCompLabel} завершился, результаты вышли очень разными, коротко и чётко озвучивает результаты сыгранных игр (с фамилиями авторов голов и героев из scorers / topPerformers) и актуальную таблицу ИМЕННО этого турнира (${isCupFocus ? "cupGroupsOverview" : isFnlFocus ? "fnlStandingsTop5" : "rplStandingsOverview"}) — главное НЕ повторять эту сводку позже!;
(4) ДИСКУССИЯ И ПРОШЛЫЕ ПРОГНОЗЫ: и только ПОСЛЕ этого обзора студия идёт в эмоциональную дискуссию по ${snap.focusedCompLabel} с фамилиями игроков и тренеров, разбор прошлых прогнозов и мостик к первому матчу.`
        : actIndex === 1
          ? `Сгенерируй от ${minL} до ${maxL} уникальных реплик (${snap.focusDirective}). Разбери ПОСЛЕДОВАТЕЛЬНО, матч за матчем, каждую игру из playedRoundMatches («${roundTitle}», всегда указывай focusFixtureId). Обязательно акцентируй внимание на КОНКРЕТНЫХ футболистах и тренерах из scorers, topPerformers, lowPerformers, substitutions, homeKeyPlayers, awayKeyPlayers, coaches, motm!${isCupFocus ? " Подчеркни кубковую специфику (ротация, цена ошибки в группе/плей-офф, очки 3/2/1/0, серии пенальти)." : ""} ПО КАЖДОМУ МАТЧУ ОБЯЗАТЕЛЬНЫ ВСЕ 4 ЭТАПА (глубоко, БЕЗ ПОВТОРОВ фраз и без пересказа счёта по второму кругу!): (1) впечатления и нерв матча; (2) тактический анализ, замены и персоналии; (3) ключевые и переломные эпизоды; (4) выводы и плавная связка к следующему матчу (в конце — мостик к судейству).`
          : actIndex === 2
            ? `Сгенерируй от ${minL} до ${maxL} уникальных реплик. Полноценное включение судейского эксперта Сергея Лапочкина (speakerId: "${refereeExpert.id}"). Участники студии жестко и эмоционально разбирают с ним конкретные карточки, пенальти, VAR и оценки арбитров из officiatingCases (указывай фамилии арбитров, участников фолов и споров из involvedPlayers), а Лапочкин подробно и спокойно разбирает методику, механику контакта, APP и протокол VAR. Без повторов уже сказанных тезисов! Заверши переходом к интервью тренеров и футболистов.`
            : actIndex === 3
              ? `СТРОГОЕ ОГРАНИЧЕНИЕ ПО ОБЪЁМУ: сгенерируй от ${minL} до ${maxL} коротких реплик, СУММАРНО НА ВЕСЬ РАЗДЕЛ СТРОГО 50–70 СЛОВ (не более 70 слов во всех репликах этого блока вместе!). Компактный, ёмкий разбор интервью главных тренеров и футболистов ДО матча (preMatch — ожидания), ВО ВРЕМЯ перерыва (halftimePlayers — эмоции и свежесть/усталость игроков) и ПОСЛЕ матча (postMatch / motm) из matchInterviewsDigest: назови конкретные фамилии тренеров и футболистов, коротко оцени их слова, ожидания и текущее состояние футболистов.`
              : actIndex === 4
                ? `Сгенерируй от ${minL} до ${maxL} уникальных реплик. Подробный разговор о таблицах и КОНКРЕТНЫХ РАСКЛАДАХ (используй точные цифры и фамилии лидеров, не выдумывай очки!):
${act4TournamentInstruction}
- Затем органично перейди к гонке бомбардиров (фамилии из topScorers), трансферам/зарубежным предложениям и сборной России (U21). Никаких повторов уже звучавших фраз и мыслей!`
                : `Сгенерируй от ${minL} до ${maxL} уникальных реплик (${snap.focusDirective}). Развёрнутое обсуждение афиши ${snap.upcomingRoundTitle} (турнирные расклады из keyStakesForNextRound, дерби, погода, тренеры и лидеры клубов из homeKeyPlayers/awayKeyPlayers), затем ПО КАЖДОМУ МАТЧУ из upcomingFixturesForecasts КАЖДЫЙ ИЗ ${experts.length} ЭКСПЕРТОВ озвучивает свой прогноз (обязательно указывай predictionId конкретного прогноза этого эксперта и focusFixtureId): эксперты спорят о счётах друг друга, упоминают конкретных футболистов (кто забьёт, кто закроет фланг, вратарей), защищают свой сценарий и реагируют на коллег! Никаких шаблонных повторов между матчами и без упоминания ставок/денег. Заверши живым финалом программы.`;

    return { aDef, contextObj, tourInstruction, minL, maxL };
  }

  async function extendLinesWithAi(
    existingLines: any[],
    needCount: number,
    sectionTitle: string,
    sectionInstruction: string,
    contextObj: any,
    experts: MatchTvExpertProfile[],
    refereeExpert: MatchTvExpertProfile,
    slotMeta: EpisodeSlotMeta,
    taskTag: string
  ): Promise<any[]> {
    if (needCount <= 2) return existingLines;
    const allCast = [...experts, refereeExpert];
    const sys = buildStudioSysPrompt(experts, refereeExpert, slotMeta);
    const castProfiles = allCast
      .map((p) => `- ${p.id} (${p.name}): ${p.specialty}`)
      .join("\n");
    const tail = existingLines.slice(-10).map((l) => {
      const nm = getExpertProfile(l.speakerId)?.name || l.speakerId;
      return `${nm}: «${l.text}»`;
    }).join("\n");
    const alreadyCovered = existingLines
      .slice(0, -10)
      .filter((_, idx) => idx % Math.max(1, Math.floor(existingLines.length / 18)) === 0)
      .slice(-18)
      .map((l) => clampText(String(l.text || ""), 90));

    const prompt = `Продолжи и углуби живой студийный диалог для блока «${sectionTitle}».
Нужно ДОБАВИТЬ ещё от ${needCount} до ${needCount + 6} абсолютно НОВЫХ содержательных реплик.
СТРОГИЙ ЗАПРЕТ: НЕ повторяй и НЕ перефразируй уже прозвучавшие мысли, заходы, оценки и формулировки! Каждая новая реплика обязана добавлять свежий угол, другой эпизод, конкретный расклад или новую деталь.
Участники (speakerId):
${castProfiles}

${alreadyCovered.length ? `Темы и тезисы, которые УЖЕ прозвучали ранее в этом разделе (их повторять НЕЛЬЗЯ):\n- ${alreadyCovered.join("\n- ")}\n` : ""}
Последние реплики в студии (продолжай органично сразу с последней — спикеры могут говорить и по 2 реплики подряд, длина от 1 до 7 предложений):
${tail}

Задача блока: ${sectionInstruction}
Данные: ${JSON.stringify(contextObj)}

Верни строго JSON: { "lines": [ { "speakerId": "...", "text": "...", "topicTag": "...", "focusFixtureId": "...", "predictionId": "..." } ] }`;

    try {
      const parsed = await callMatchTvAi(sys, prompt, {
        json: true,
        task: taskTag,
        max: 14000,
        timeoutMs: 120000,
      });
      const extraRaw = mapAiLines(
        Array.isArray(parsed?.lines) ? parsed.lines : Array.isArray(parsed) ? parsed : [],
        allCast,
        experts,
        sectionTitle
      );
      const extra = dedupeDialogueLines(extraRaw, existingLines);
      if (extra.length) {
        // Вставляем до самой последней финальной/связующей реплики, чтобы сохранённый переход оставался в конце
        if (existingLines.length >= 2) {
          const lastBridge = existingLines[existingLines.length - 1];
          return [...existingLines.slice(0, -1), ...extra, lastBridge];
        }
        return [...existingLines, ...extra];
      }
    } catch {
      /* fallback gracefully if continuation fails */
    }
    return existingLines;
  }

  async function generateActWithAi(
    actIndex: number,
    experts: MatchTvExpertProfile[],
    refereeExpert: MatchTvExpertProfile,
    snap: ReturnType<typeof collectStudioSnapshot>,
    predictions: MatchTvExpertPrediction[],
    settledPrev: MatchTvEpisode["settledPrevSummary"],
    theme: MatchTvThemeSpec,
    slotMeta: EpisodeSlotMeta,
    priorTailLines: Array<{ speakerName: string; text: string }> = [],
    priorEpisodeLines: any[] = [],
    targetOverride?: number
  ): Promise<any[]> {
    const allCast = [...experts, refereeExpert];
    const quotas = computeActTargetQuotas(snap.doneMatches.length);
    const baseTarget = quotas[actIndex] || 42;
    const targetLines = targetOverride || (actIndex === 5 ? Math.min(72, Math.max(baseTarget, predictions.length + 8)) : baseTarget);
    const { aDef, contextObj, tourInstruction, minL, maxL } = buildActPromptSpec(
      actIndex,
      experts,
      refereeExpert,
      snap,
      predictions,
      settledPrev,
      theme,
      targetLines,
      slotMeta
    );
    const castProfiles = allCast
      .map((p) => `- ${p.id} (${p.name}): ${p.specialty}. Манера речи и характер: ${p.speechStyle}`)
      .join("\n");

    const continuityNote = priorTailLines.length
      ? `\nПРЕДЫДУЩИЕ РЕПЛИКИ ПЕРЕД ЭТИМ РАЗДЕЛОМ (обязательно подхвати разговор прямо отсюда, без обрыва и без казённого вступления):\n${priorTailLines.map((x) => `${x.speakerName}: «${x.text}»`).join("\n")}\n`
      : "";

    const priorTopicsDigest = priorEpisodeLines.length
      ? priorEpisodeLines
          .filter((_, idx) => idx % Math.max(1, Math.floor(priorEpisodeLines.length / 16)) === 0)
          .slice(-16)
          .map((l) => clampText(String(l.text || ""), 85))
      : [];
    const antiRepeatNote = priorTopicsDigest.length
      ? `\nУЖЕ СКАЗАНО В ПРЕДЫДУЩИХ РАЗДЕЛАХ (НЕ ПОВТОРЯЙ ЭТИ ФРАЗЫ, ТЕЗИСЫ И СВОДКИ):\n- ${priorTopicsDigest.join("\n- ")}\n`
      : "";

    const sys = buildStudioSysPrompt(experts, refereeExpert, slotMeta);
    const wordBudgetNote = actIndex === 3
      ? `\nОСОБОЕ ПРАВИЛО ОБЪЁМА ДЛЯ ЭТОГО РАЗДЕЛА: весь диалог этого раздела должен занять СТРОГО 50–70 СЛОВ СУММАРНО (3–5 лаконичных реплик по 12–20 слов каждая). НЕ пиши длинные монологи здесь!`
      : "";

    const prompt = `Напиши ${actIndex === 3 ? "короткий, ёмкий" : "подробный, живой и последовательный"} раздел ${actIndex + 1}/${ACT_DEFS.length}: «${aDef.title}» (${aDef.subtitle}).
ЦЕЛЕВОЙ ОБЪЁМ РАЗДЕЛА: строго от ${minL} до ${maxL} абсолютно УНИКАЛЬНЫХ реплик (без повторов внутри раздела и без повтора уже сказанного ранее)!${wordBudgetNote}
Помни:
- Участники НЕ обязаны чередоваться по очереди — один человек может выдать 2 (или 3) реплики подряд.
- ${actIndex === 3 ? "Каждая реплика в этом коротком блоке — 1–2 ёмкие фразы с фамилиями тренеров и игроков (50–70 слов всего!)." : "Длина одной реплики абсолютно свободная: от короткого живого возгласа (1 предложение) до развёрнутой мысли на 4–7 предложений."}
- Всё течёт плавно и закономерно, без резких перескоков и без повторного пересказа уже озвученных тезисов.

Участники студии (используй ТОЛЬКО их speakerId):
${castProfiles}
${continuityNote}${antiRepeatNote}
Факты и данные для обсуждения:
${JSON.stringify(contextObj)}

Задача раздела:
- ${tourInstruction}
- Верни строго JSON-объект: { "lines": [ { "speakerId": "...", "text": "...", "topicTag": "...", "focusFixtureId": "...", "predictionId": "..." } ] }.`;

    const parsed = await callMatchTvAi(sys, prompt, {
      json: true,
      task: `matchtv_show_act_${actIndex + 1}`,
      max: actIndex === 3 ? 2500 : 16500,
      timeoutMs: 140000,
    });
    const rawLines = Array.isArray(parsed?.lines) ? parsed.lines : Array.isArray(parsed) ? parsed : [];
    let mapped = dedupeDialogueLines(mapAiLines(rawLines, allCast, experts, aDef.title), priorEpisodeLines);

    const minReq = actIndex === 3 ? 3 : 4;
    if (mapped.length < minReq) {
      const retryPrompt = `${prompt}\n\nВНИМАНИЕ: предыдущая попытка была слишком короткой. Напиши ${actIndex === 3 ? "от 3 до 5 реплик (50–70 слов суммарно)" : `полноценный, детальный диалог минимум из ${minL} реплик`} в массиве lines.`;
      const parsedRetry = await callMatchTvAi(sys, retryPrompt, {
        json: true,
        task: `matchtv_show_act_${actIndex + 1}_retry`,
        max: actIndex === 3 ? 2500 : 16500,
        timeoutMs: 140000,
      });
      const retryLines = dedupeDialogueLines(
        mapAiLines(
          Array.isArray(parsedRetry?.lines) ? parsedRetry.lines : Array.isArray(parsedRetry) ? parsedRetry : [],
          allCast,
          experts,
          aDef.title
        ),
        priorEpisodeLines
      );
      if (retryLines.length > mapped.length) mapped = retryLines;
    }

    if (actIndex === 3) {
      return enforceWordRangeOnLines(mapped, 70);
    }

    if (mapped.length >= 4 && mapped.length < Math.floor(targetLines * 0.58)) {
      const deficit = Math.min(18, targetLines - mapped.length);
      mapped = await extendLinesWithAi(
        mapped,
        deficit,
        aDef.title,
        tourInstruction,
        contextObj,
        experts,
        refereeExpert,
        slotMeta,
        `matchtv_show_act_${actIndex + 1}_extend`
      );
    }

    return dedupeDialogueLines(mapped, priorEpisodeLines);
  }

  async function generateAct1ChunkedWithAi(
    experts: MatchTvExpertProfile[],
    refereeExpert: MatchTvExpertProfile,
    snap: ReturnType<typeof collectStudioSnapshot>,
    slotMeta: EpisodeSlotMeta,
    priorTailLines: Array<{ speakerName: string; text: string }> = [],
    priorEpisodeLines: any[] = []
  ): Promise<any[]> {
    const quotas = computeActTargetQuotas(snap.doneMatches.length);
    const act1Target = quotas[1] || 178;
    const matches = snap.doneMatches;
    if (!matches.length) {
      return await generateActWithAi(1, experts, refereeExpert, snap, [], [], pickPaletteAndFallbackTheme(snap.dateStr, 1, snap, slotMeta).theme, slotMeta, priorTailLines, priorEpisodeLines, act1Target);
    }

    const chunkSize = matches.length <= 2 ? 1 : 2;
    const chunks: any[][] = [];
    for (let i = 0; i < matches.length; i += chunkSize) {
      chunks.push(matches.slice(i, i + chunkSize));
    }

    const allCast = [...experts, refereeExpert];
    const castProfiles = allCast
      .map((p) => `- ${p.id} (${p.name}): ${p.specialty}. Манера речи и характер: ${p.speechStyle}`)
      .join("\n");
    const sys = buildStudioSysPrompt(experts, refereeExpert, slotMeta);
    const roundTitle = snap.focusedRound?.displayTitle || "сыгранного тура";

    const collected: any[] = [];
    let rollingTail = [...priorTailLines];

    for (let cIdx = 0; cIdx < chunks.length; cIdx++) {
      const chunkMatches = chunks[cIdx];
      const isFirst = cIdx === 0;
      const isLast = cIdx === chunks.length - 1;
      const nextChunkFirst = !isLast ? chunks[cIdx + 1]?.[0] : null;

      // Распределяем целевое число реплик Act 1 пропорционально количеству матчей в чанке
      const chunkTarget = Math.max(
        22,
        Math.round((act1Target * chunkMatches.length) / matches.length)
      );
      const perMatchApprox = Math.round(chunkTarget / chunkMatches.length);
      const minChunk = Math.max(18, chunkTarget - 4);
      const maxChunk = chunkTarget + 5;

      const continuityNote = rollingTail.length
        ? `\nПРЕДЫДУЩИЕ РЕПЛИКИ В СТУДИИ (продолжай разговор прямо отсюда, без резких «здравствуйте» и перескоков):\n${rollingTail.map((x) => `${x.speakerName}: «${x.text}»`).join("\n")}\n`
        : "";

      const bridgeHint = isLast
        ? `В самом конце блока сделай живой разговорный мостик к спорным судейским эпизодам, карточкам, пенальти и подключению Сергея Лапочкина.`
        : `В конце блока сделай плавный, закономерный разговорный мостик к следующей паре тура: «${nextChunkFirst.homeName}» — «${nextChunkFirst.awayName}» (через сравнение тактики, ошибки, вратаря или психологии).`;

      const chunkContext = {
        focusedTour: roundTitle,
        chunkPart: `${cIdx + 1}/${chunks.length}`,
        matchesToAnalyze: chunkMatches.map(serializeDoneMatchForPrompt),
      };

      const chunkInstruction = `Подробнейшим образом разбери по очереди КАЖДЫЙ из ${chunkMatches.length} матчей в matchesToAnalyze (на каждый матч удели примерно ${perMatchApprox} реплик, всего в этом ответе — строго от ${minChunk} до ${maxChunk} реплик!).
Для КАЖДОГО матча строго выдерживай плавную 4-ступенчатую драматургию:
  1) Сначала ПРОСТО ЖИВЫЕ ВПЕЧАТЛЕНИЯ о матче — атмосфера, ритм, что удивило, нерв трибун, контраст таймов (без сухой сводки);
  2) Затем ГЛУБОКИЙ ТАКТИЧЕСКИЙ И ИГРОВОЙ АНАЛИЗ — расстановки, борьба за центр и фланги, статистика (владение, удары, xG, угловые, фолы), физика во 2-м тайме, влияние конкретных замен и перестроений тренеров, форма и ошибки игроков;
  3) Затем ДЕТАЛЬНЫЙ РАЗБОР МОМЕНТОВ И КЛЮЧЕВЫХ ЭПИЗОДОВ, КОТОРЫЕ ПЕРЕЛОМИЛИ ИГРУ — конкретные голы с минутами и ассистами, сейвы, моменты у ворот, карточки/VAR и глубокий спор именно о том переломном моменте (turningPoint), который изменил сценарий встречи;
  4) Итоговый спор/вывод по матчу и плавный переход дальше.
${isFirst ? "Плавно подхвати нить от предыдущей реплики открытия студии и войди в первый матч." : ""}
${bridgeHint}
Не забывай: эксперты могут говорить по 2 реплики подряд (реакция + подробный разбор, или вывод + мостик), длина реплик свободная (от коротких выкриков до 4–7 предложений глубокого разбора). КАТЕГОРИЧЕСКИ НЕ ПОВТОРЯЙ уже сказанные фразы, штампы и сводки! Всегда указывай focusFixtureId для разбираемого матча и topicTag с названием пары.`;

      const prompt = `Часть ${cIdx + 1}/${chunks.length} большого разбора матчей тура «${roundTitle}».
ЦЕЛЕВОЙ ОБЪЁМ ЭТОЙ ЧАСТИ: от ${minChunk} до ${maxChunk} реплик (НЕ сокращай и не комкай разбор!).
Участники студии (используй ТОЛЬКО их speakerId, кроме Лапочкина — он подключится позже в судейском разделе):
${castProfiles}
${continuityNote}
Матчи этой части:
${JSON.stringify(chunkContext)}

Задача:
${chunkInstruction}

Верни строго JSON: { "lines": [ { "speakerId": "...", "text": "...", "topicTag": "...", "focusFixtureId": "..." } ] }`;

      const parsed = await callMatchTvAi(sys, prompt, {
        json: true,
        task: `matchtv_show_act_2_chunk_${cIdx + 1}`,
        max: 18000,
        timeoutMs: 150000,
      });
      const rawLines = Array.isArray(parsed?.lines) ? parsed.lines : Array.isArray(parsed) ? parsed : [];
      let chunkLines = dedupeDialogueLines(
        mapAiLines(rawLines, allCast.filter((e) => e.poolKind !== "referee"), experts, ACT_DEFS[1].title),
        [...priorEpisodeLines, ...collected]
      );

      if (chunkLines.length >= 4 && chunkLines.length < Math.floor(chunkTarget * 0.58)) {
        const deficit = Math.min(16, chunkTarget - chunkLines.length);
        chunkLines = await extendLinesWithAi(
          chunkLines,
          deficit,
          `${ACT_DEFS[1].title} (часть ${cIdx + 1})`,
          chunkInstruction,
          chunkContext,
          experts,
          refereeExpert,
          slotMeta,
          `matchtv_show_act_2_chunk_${cIdx + 1}_extend`
        );
      }

      if (chunkLines.length < 4) {
        throw new Error(`ИИ вернул слишком короткий разбор для части ${cIdx + 1} матчей тура`);
      }

      const dedupedChunk = dedupeDialogueLines(chunkLines, [...priorEpisodeLines, ...collected]);
      collected.push(...dedupedChunk);
      rollingTail = collected.slice(-8).map((ln) => ({
        speakerName: getExpertProfile(ln.speakerId)?.name || ln.speakerId,
        text: ln.text,
      }));
    }

    return collected;
  }

  async function generateActsBatchWithAi(
    actIndices: number[],
    experts: MatchTvExpertProfile[],
    refereeExpert: MatchTvExpertProfile,
    snap: ReturnType<typeof collectStudioSnapshot>,
    predictions: MatchTvExpertPrediction[],
    settledPrev: MatchTvEpisode["settledPrevSummary"],
    theme: MatchTvThemeSpec,
    slotMeta: EpisodeSlotMeta,
    priorTailLines: Array<{ speakerName: string; text: string }> = []
  ): Promise<Record<number, any[]>> {
    const result: Record<number, any[]> = {};
    let rollingTail = [...priorTailLines];
    for (const idx of actIndices) {
      const lines = idx === 1
        ? await generateAct1ChunkedWithAi(experts, refereeExpert, snap, slotMeta, rollingTail)
        : await generateActWithAi(idx, experts, refereeExpert, snap, predictions, settledPrev, theme, slotMeta, rollingTail);
      result[idx] = lines;
      rollingTail = lines.slice(-5).map((ln) => ({
        speakerName: getExpertProfile(ln.speakerId)?.name || ln.speakerId,
        text: ln.text,
      }));
    }
    return result;
  }

  /**
   * Рисует живописную и красочную АФИШУ ПРОГРАММЫ «ТВ» (строго БЕЗ спойлеров!):
   * с атмосферным артом стадиона/студии, реальными эмблемами клубов, цветами команд и световыми лучами.
   */
  async function renderShowPosterPng(episode: MatchTvEpisode): Promise<Buffer | undefined> {
    if (!ctx.renderSvgToPngBuffer) return undefined;
    const th = episode.theme;
    const roundTitle = episode.focusedRound?.displayTitle || "Минувший тур";
    const matchPairs = (episode.focusedRound?.matchPairs || []).slice(0, 4);
    const extraPairsCount = Math.max(0, (episode.focusedRound?.matchPairs?.length || 0) - matchPairs.length);
    const agenda = (episode.posterAgenda && episode.posterAgenda.length
      ? episode.posterAgenda
      : episode.acts.slice(0, 5).map((a, i) => `0${i + 1}. ${a.title}`)
    ).slice(0, 5);

    const bgArtworkUri = loadPosterArtworkDataUri(th.id, episode.slotType);
    const brandUpper = (episode.showBrand || (episode.slotType === "daytime" ? "ДНЕВНОЙ РАЗБОР" : "НОЧНОЙ РАЗБОР")).toUpperCase();

    const pairVisuals = await Promise.all(
      matchPairs.map(async (m) => {
        const homeLogo = ctx.resolveTeamLogoUri ? await ctx.resolveTeamLogoUri(m.homeId || m.homeName).catch(() => undefined) : undefined;
        const awayLogo = ctx.resolveTeamLogoUri ? await ctx.resolveTeamLogoUri(m.awayId || m.awayName).catch(() => undefined) : undefined;
        const hCol = ctx.getTeamColors ? ctx.getTeamColors(m.homeName) : { primary: th.accentPrimary, secondary: "#ffffff" };
        const aCol = ctx.getTeamColors ? ctx.getTeamColors(m.awayName) : { primary: th.accentSecondary, secondary: "#ffffff" };
        return { homeLogo, awayLogo, hCol, aCol };
      })
    );

    const castChips = episode.cast.slice(0, 6).map((c, idx) => {
      const x = 60 + idx * 182;
      const roleShort = c.badge;
      return `
        <g>
          <rect x="${x}" y="256" width="172" height="52" rx="10" fill="rgba(8,13,26,0.84)" stroke="rgba(255,255,255,0.18)" stroke-width="1"/>
          <rect x="${x + 12}" y="256" width="148" height="3" rx="1.5" fill="${c.accent}"/>
          <circle cx="${x + 25}" cy="283" r="15" fill="${c.accent}" fill-opacity="0.22"/>
          <circle cx="${x + 25}" cy="283" r="12.5" fill="${c.accent}"/>
          <text x="${x + 25}" y="287" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="800" font-family="Liberation Sans">${ctx.esc(c.initials)}</text>
          <text x="${x + 45}" y="279" fill="#ffffff" font-size="13.5" font-weight="700" font-family="Liberation Sans">${ctx.esc(clampText(c.shortName, 14))}</text>
          <text x="${x + 45}" y="295" fill="#cbd5e1" font-size="10.5" font-weight="500" font-family="Liberation Sans">${ctx.esc(clampText(roleShort, 16))}</text>
        </g>
      `;
    }).join("");

    // Левая колонка афиши: КРАСОЧНЫЕ КАРТОЧКИ МАТЧЕЙ ТУРА С ЭМБЛЕМАМИ (БЕЗ СЧЁТА И СПОЙЛЕРОВ!)
    const matchAnnouncementCards = matchPairs.map((m, i) => {
      const y = 368 + i * 48;
      const vis = pairVisuals[i];
      const hName = clampText(m.homeName, 14);
      const aName = clampText(m.awayName, 14);
      const derbyGlow = m.derby ? `stroke="${th.accentSecondary}" stroke-width="1.6"` : `stroke="rgba(255,255,255,0.16)" stroke-width="1"`;
      return `
        <g>
          <rect x="60" y="${y}" width="530" height="42" rx="10" fill="rgba(8,14,28,0.86)" ${derbyGlow}/>
          <rect x="60" y="${y + 6}" width="4" height="30" rx="2" fill="${vis.hCol.primary}"/>
          <rect x="586" y="${y + 6}" width="4" height="30" rx="2" fill="${vis.aCol.primary}"/>
          ${vis.homeLogo
            ? `<image href="${vis.homeLogo}" x="72" y="${y + 7}" width="28" height="28"/>`
            : `<circle cx="86" cy="${y + 21}" r="12" fill="${vis.hCol.primary}"/><text x="86" y="${y + 25}" text-anchor="middle" fill="#fff" font-size="10" font-weight="800" font-family="Liberation Sans">${ctx.esc(hName.slice(0, 2).toUpperCase())}</text>`
          }
          <text x="108" y="${y + 26}" fill="#ffffff" font-size="14" font-weight="700" font-family="Liberation Sans">${ctx.esc(hName)}</text>
          <rect x="299" y="${y + 10}" width="52" height="22" rx="6" fill="${m.derby ? th.accentPrimary : "rgba(255,255,255,0.10)"}"/>
          <text x="325" y="${y + 25}" text-anchor="middle" fill="${m.derby ? "#ffffff" : th.accentSecondary}" font-size="10.5" font-weight="800" font-family="JetBrains Mono">${m.derby ? "ДЕРБИ" : "VS"}</text>
          <text x="542" y="${y + 26}" text-anchor="end" fill="#ffffff" font-size="14" font-weight="700" font-family="Liberation Sans">${ctx.esc(aName)}</text>
          ${vis.awayLogo
            ? `<image href="${vis.awayLogo}" x="550" y="${y + 7}" width="28" height="28"/>`
            : `<circle cx="564" cy="${y + 21}" r="12" fill="${vis.aCol.primary}"/><text x="564" y="${y + 25}" text-anchor="middle" fill="#fff" font-size="10" font-weight="800" font-family="Liberation Sans">${ctx.esc(aName.slice(0, 2).toUpperCase())}</text>`
          }
        </g>
      `;
    }).join("");

    const extraPairsNote = extraPairsCount > 0
      ? `<text x="60" y="572" fill="#e2e8f0" font-size="12.5" font-weight="700" font-family="Liberation Sans">+ ещё ${extraPairsCount} матч(а) этого тура прозвучат в полном разборе студии</text>`
      : "";

    // Правая колонка афиши: ПРОГРАММА ВЫПУСКА (с нумерацией и цветовой полосой)
    const agendaRows = agenda.map((item, i) => {
      const y = 374 + i * 38;
      const cleanItem = clampText(stripPosterSpoilers(item).replace(/^0?\d+\.\s*/, ""), 46);
      const numLabel = `0${i + 1}`;
      return `
        <g>
          <rect x="626" y="${y}" width="500" height="32" rx="7" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.10)"/>
          <text x="640" y="${y + 21}" fill="${i % 2 === 0 ? th.accentSecondary : th.accentPrimary}" font-size="13" font-weight="800" font-family="JetBrains Mono">${numLabel}</text>
          <text x="668" y="${y + 21}" fill="#f1f5f9" font-size="13.5" font-weight="600" font-family="Liberation Sans">${ctx.esc(cleanItem)}</text>
        </g>
      `;
    }).join("");

    const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${th.bgStart}"/>
      <stop offset="52%" stop-color="${th.bgMid}"/>
      <stop offset="100%" stop-color="${th.bgEnd}"/>
    </linearGradient>
    <linearGradient id="scrimV" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#060913" stop-opacity="0.58"/>
      <stop offset="42%" stop-color="#070d1c" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#050811" stop-opacity="0.78"/>
    </linearGradient>
    <linearGradient id="scrimH" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${th.bgStart}" stop-opacity="0.62"/>
      <stop offset="52%" stop-color="${th.bgMid}" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="${th.bgEnd}" stop-opacity="0.46"/>
    </linearGradient>
    <linearGradient id="accentBar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${th.accentPrimary}"/>
      <stop offset="55%" stop-color="${th.accentSecondary}"/>
      <stop offset="100%" stop-color="${th.accentPrimary}"/>
    </linearGradient>
    <linearGradient id="streakGlow" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${th.accentPrimary}" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="${th.accentSecondary}" stop-opacity="0.02"/>
    </linearGradient>
  </defs>

  <!-- Базовый глубокий градиент -->
  <rect width="1200" height="675" fill="url(#bg)"/>

  <!-- Живописный арт стадиона / ночной студии -->
  ${bgArtworkUri ? `<image href="${bgArtworkUri}" x="0" y="0" width="1200" height="675" preserveAspectRatio="xMidYMid slice"/>` : ""}

  <!-- Атмосферная broadcast-вуаль для идеального контраста текста -->
  <rect width="1200" height="675" fill="url(#scrimV)"/>
  <rect width="1200" height="675" fill="url(#scrimH)"/>

  <!-- Динамичные диагональные лучи телеэфира и контур поля -->
  <polygon points="790,0 1200,0 1200,320 640,0" fill="url(#streakGlow)"/>
  <polygon points="940,0 1010,0 740,675 670,675" fill="${th.accentSecondary}" opacity="0.06"/>
  <circle cx="1010" cy="240" r="170" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="2"/>
  <circle cx="1010" cy="240" r="8" fill="${th.accentSecondary}" opacity="0.28"/>

  <!-- Верхняя яркая световая линия -->
  <rect x="0" y="0" width="1200" height="7" fill="url(#accentBar)"/>

  <!-- Бродкаст-плашка канала + номер выпуска -->
  <rect x="60" y="30" width="240" height="36" rx="7" fill="url(#accentBar)"/>
  <text x="180" y="53" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800" font-family="Liberation Sans">ТВ · АФИША ПРОГРАММЫ</text>

  <rect x="312" y="30" width="210" height="36" rx="7" fill="rgba(8,14,28,0.82)" stroke="${th.accentSecondary}" stroke-width="1.6"/>
  <text x="417" y="53" text-anchor="middle" fill="#fde047" font-size="14" font-weight="800" font-family="Liberation Sans">СТУДИЙНЫЙ ЭФИР</text>

  <text x="1140" y="53" text-anchor="end" fill="#f8fafc" font-size="15.5" font-weight="700" font-family="Liberation Sans">ВЫПУСК №${episode.episodeNumber} · ${ctx.esc(episode.dateLabelRu)}</text>

  <!-- Заголовок шоу с объёмной тенью -->
  <text x="60" y="98" fill="${th.accentSecondary}" font-size="13.5" font-weight="800" font-family="Liberation Sans">${ctx.esc(clampText(stripPosterSpoilers(th.tagline), 74))}</text>
  <text x="62" y="150" fill="#000000" fill-opacity="0.55" font-size="46" font-weight="800" font-family="Liberation Sans">${ctx.esc(brandUpper)}</text>
  <text x="60" y="147" fill="#ffffff" font-size="46" font-weight="800" font-family="Liberation Sans">${ctx.esc(brandUpper)}</text>

  <rect x="60" y="164" width="1080" height="2" fill="url(#accentBar)" opacity="0.65"/>
  <text x="60" y="194" fill="#fde047" font-size="21" font-weight="800" font-family="Liberation Sans">${ctx.esc(clampText(stripPosterSpoilers(th.dedicationTitle), 68))}</text>
  <text x="60" y="220" fill="#e2e8f0" font-size="15" font-weight="500" font-family="Liberation Sans">${ctx.esc(clampText(stripPosterSpoilers(th.dedicationSubtitle), 92))}</text>
  <text x="60" y="244" fill="${th.accentPrimary}" font-size="12.5" font-weight="800" font-family="Liberation Sans">СОСТАВ СТУДИИ · ${ctx.esc(roundTitle.toUpperCase())}</text>

  ${castChips}

  <!-- Левая секция: пары тура -->
  <text x="60" y="349" fill="#fde047" font-size="13.5" font-weight="800" font-family="Liberation Sans">МАТЧИ ТУРА В РАЗБОРЕ (${episode.focusedRound?.playedCount || matchPairs.length})</text>
  ${matchAnnouncementCards || `<rect x="60" y="368" width="530" height="44" rx="10" fill="rgba(8,14,28,0.84)" stroke="rgba(255,255,255,0.16)"/><text x="80" y="395" fill="#e2e8f0" font-size="14" font-weight="600" font-family="Liberation Sans">Большой разбор всех игр, ярких эпизодов и раскладов тура</text>`}
  ${extraPairsNote}

  <!-- Правая секция: стеклянная карточка программы -->
  <rect x="610" y="330" width="532" height="244" rx="12" fill="rgba(6,10,22,0.80)" stroke="${th.accentPrimary}" stroke-opacity="0.45" stroke-width="1.3"/>
  <text x="626" y="355" fill="#ffffff" font-size="13.5" font-weight="800" font-family="Liberation Sans">В ПРОГРАММЕ ВЫПУСКА · ${episode.acts.length || 5} РАЗДЕЛОВ</text>
  ${agendaRows}

  <!-- Нижний эфирный баннер -->
  <rect x="60" y="590" width="1080" height="54" rx="11" fill="rgba(6,10,22,0.92)" stroke="url(#accentBar)" stroke-width="1.5"/>
  <rect x="60" y="590" width="8" height="54" rx="4" fill="${th.accentPrimary}"/>
  <text x="86" y="623" fill="#ffffff" font-size="16" font-weight="700" font-family="Liberation Sans">ПОЛНЫЙ РАЗБОР ТУРА · КЛЮЧЕВЫЕ МОМЕНТЫ И ПРОГНОЗЫ ЭКСПЕРТОВ БЕЗ СПОЙЛЕРОВ</text>
</svg>`;

    return await ctx.renderSvgToPngBuffer(svg, 1800);
  }

  function buildPosterPreviewTelegramHtml(episode: MatchTvEpisode): string {
    const roundTitle = episode.focusedRound?.displayTitle || "сыгранного тура";
    const brandName = episode.showBrand || (episode.slotType === "daytime" ? "Дневной разбор" : "Ночной разбор");
    const lines: string[] = [
      `🎬 <b>АФИША ПРОГРАММЫ «ТВ» (Выпуск №${episode.episodeNumber})</b>`,
      `📺 <b>«${ctx.esc(brandName)}»: ${ctx.esc(stripPosterSpoilers(episode.theme.dedicationTitle))}</b>`,
      `<i>${ctx.esc(stripPosterSpoilers(episode.theme.dedicationSubtitle))}</i>`,
      "",
      `🏆 <b>Тур в разборе:</b> ${ctx.esc(roundTitle)} (${episode.focusedRound?.playedCount || 0} матчей)`,
      `🎙 <b>В студии:</b> ${ctx.esc(episode.cast.map((c) => c.name).join(", "))}`,
      "",
      `📌 <b>В программе выпуска (без спойлеров):</b>`,
    ];
    for (const ag of (episode.posterAgenda || []).slice(0, 5)) {
      lines.push(`• ${ctx.esc(stripPosterSpoilers(ag))}`);
    }
    if (episode.focusedRound?.matchPairs?.length) {
      lines.push("", `⚽ <b>Пары тура в разборе:</b>`);
      for (const mp of episode.focusedRound.matchPairs.slice(0, 6)) {
        lines.push(`• ${ctx.esc(mp.homeName)} — ${ctx.esc(mp.awayName)}`);
      }
    }
    if (episode.todayMatchesPreview.length) {
      lines.push("", `📅 <b>Анонс ближайших игр (${ctx.esc(episode.upcomingRoundTitle || "следующий тур")}):</b>`);
      for (const m of episode.todayMatchesPreview.slice(0, 4)) {
        lines.push(`• ${ctx.esc(m.pair)} (${ctx.esc(m.compLabel)} · ${ctx.esc(m.time)})`);
      }
    }
    const siteUrl = String(ctx.getDb()?.settings?.siteUrl || "").trim().replace(/\/+$/, "");
    if (siteUrl) {
      lines.push("", `📺 Студия «ТВ»: ${ctx.esc(siteUrl)}/#/tv`);
    }
    return lines.join("\n").trim();
  }

  function buildActTelegramHtml(episode: MatchTvEpisode, actIndex: number): string {
    const act = episode.acts[actIndex];
    const totalActs = episode.acts.length || ACT_DEFS.length;
    const lines = episode.lines.filter((l) => l.actIndex === actIndex);
    const brandUpper = (episode.showBrand || (episode.slotType === "daytime" ? "Дневной разбор" : "Ночной разбор")).toUpperCase();
    const out: string[] = [
      `📺 <b>ТВ · «${ctx.esc(brandUpper)}» (Выпуск №${episode.episodeNumber})</b>`,
      `🎬 <b>Раздел ${actIndex + 1}/${totalActs}: ${ctx.esc(act?.title || "")}</b>`,
      "",
    ];
    const step = Math.max(1, Math.ceil(lines.length / 16));
    for (let i = 0; i < lines.length; i += step) {
      const ln = lines[i];
      out.push(`🎙 <b>${ctx.esc(ln.speakerName)}:</b> «${ctx.esc(ln.text)}»`);
    }
    if (actIndex === totalActs - 1 && episode.predictions.length) {
      out.push("", `🔮 <b>Прогнозы экспертов на каждый матч:</b>`);
      const tgPredsByFx = new Map<string, MatchTvExpertPrediction[]>();
      for (const p of episode.predictions) {
        if (!tgPredsByFx.has(p.fixtureId)) tgPredsByFx.set(p.fixtureId, []);
        tgPredsByFx.get(p.fixtureId)!.push(p);
      }
      for (const fxList of tgPredsByFx.values()) {
        const firstP = fxList[0];
        if (!firstP) continue;
        const scoresLine = fxList.map((p) => `${ctx.esc(p.expertName)}: <b>${ctx.esc(p.predictedScore)}</b>`).join(" · ");
        out.push(`⚽ <b>${ctx.esc(firstP.homeName)} — ${ctx.esc(firstP.awayName)}</b>: ${scoresLine}`);
      }
    }
    const siteUrl = String(ctx.getDb()?.settings?.siteUrl || "").trim().replace(/\/+$/, "");
    if (siteUrl) {
      out.push("", `🔴 Полная стенограмма выпуска (${episode.replicaCount} реплик): ${ctx.esc(siteUrl)}/#/tv`);
    }
    return out.join("\n").trim();
  }

  async function deliverPoster0001ToTelegram(episode: MatchTvEpisode) {
    if (process.env.NODE_ENV === "test") return;
    if (ctx.isTelegramNightlyShowEnabled && !ctx.isTelegramNightlyShowEnabled()) return;
    if (!ctx.deliverShowToTelegram) return;

    const brandName = episode.showBrand || (episode.slotType === "daytime" ? "Дневной разбор" : "Ночной разбор");
    const poster = await renderShowPosterPng(episode).catch(() => undefined);
    const html = buildPosterPreviewTelegramHtml(episode);
    await ctx.deliverShowToTelegram({
      episode,
      posterBuffer: poster,
      kind: episode.slotType === "daytime" ? "daytime_show_poster" : "nightly_show_poster_0001",
      textHtml: html,
      captionHtml: `🎬 <b>АФИША ПРОГРАММЫ «ТВ»</b> — «${ctx.esc(brandName)}» №${episode.episodeNumber} (${ctx.esc(episode.focusedRound?.displayTitle || "Разбор тура")})`,
    });
  }

  function scheduleTelegramPacedBroadcast0005(episode: MatchTvEpisode) {
    if (process.env.NODE_ENV === "test") return;
    if (ctx.isTelegramNightlyShowEnabled && !ctx.isTelegramNightlyShowEnabled()) return;
    if (!ctx.deliverShowToTelegram) return;

    for (const t of activeTelegramTimers) clearTimeout(t);
    activeTelegramTimers = [];

    const startMsg = [
      `🔴 <b>В ЭФИРЕ «ТВ» — СТАРТ ПРОГРАММЫ!</b>`,
      `📺 <b>${ctx.esc(episode.title)}</b>`,
      `✨ ${ctx.esc(episode.theme.dedicationTitle)}`,
    ].join("\n");

    void ctx.deliverShowToTelegram({
      episode,
      kind: episode.slotType === "daytime" ? "daytime_show_start" : "nightly_show_start_0005",
      textHtml: startMsg,
    });

    for (let aIdx = 0; aIdx < episode.acts.length; aIdx++) {
      const act = episode.acts[aIdx];
      const delayMs = aIdx === 0 ? 10_000 : Math.max(25_000, Math.round(act.startSec * 1000));
      const timer = setTimeout(() => {
        if (ctx.isTelegramNightlyShowEnabled && !ctx.isTelegramNightlyShowEnabled()) return;
        const html = buildActTelegramHtml(episode, aIdx);
        void ctx.deliverShowToTelegram?.({
          episode,
          actIndex: aIdx,
          kind: `nightly_show_act_${aIdx + 1}`,
          textHtml: html,
        });
      }, delayMs);
      timer.unref?.();
      activeTelegramTimers.push(timer);
    }
  }

  async function generateEpisode(opts?: {
    dateStr?: string;
    roundKey?: string;
    slotType?: "midnight" | "daytime";
    posterHHMM?: string;
    plannedAirAt?: number;
    force?: boolean;
    useAi?: boolean;
    requireAi?: boolean;
    airLive?: boolean;
    publishPosterTelegram?: boolean;
    publishShowTelegram?: boolean;
  }): Promise<MatchTvEpisode> {
    if (generationInflight && !opts?.force) return generationInflight;

    const task = (async () => {
      const store = ensureStore();
      const msk = ctx.nowMskParts();
      const dateStr = opts?.dateStr && /^\d{4}-\d{2}-\d{2}$/.test(opts.dateStr)
        ? opts.dateStr
        : msk.dateStr;
      const slotType: "midnight" | "daytime" = opts?.slotType === "daytime" ? "daytime" : "midnight";
      const lead = store.scheduleConfig.posterLeadMinutes || 4;
      const defaultDaytimePoster = `${String(msk.hour).padStart(2, "0")}:${String(msk.minute).padStart(2, "0")}`;
      const slotMeta = buildSlotMeta({
        slotType,
        posterHHMM: opts?.posterHHMM || (slotType === "daytime" ? defaultDaytimePoster : "00:01"),
        leadMinutes: lead,
      });

      if (!opts?.force) {
        const existing = store.episodes.find((ep) =>
          ep.dateStr === dateStr &&
          (opts?.roundKey ? ep.focusedRound?.roundKey === opts.roundKey : (ep.slotType || "midnight") === slotType)
        );
        if (existing) return existing;
      }

      const settledPrevSummary = settlePendingPredictions();
      const excludeKeys = !opts?.roundKey ? getReviewedRoundKeys() : undefined;
      const snap = collectStudioSnapshot(dateStr, opts?.roundKey, excludeKeys);
      const episodeNumber = (store.episodes[0]?.episodeNumber || 0) + 1;
      const episodeId = `mtv_${dateStr.replace(/-/g, "")}_${episodeNumber}`;
      const { host, experts, refereeExpert, cast } = buildDailyPanelCast();
      const baseThemeSpec = pickPaletteAndFallbackTheme(dateStr, episodeNumber, snap, slotMeta);

      const wantAi = opts?.useAi !== false;
      const hasKeys = ctx.hasLlmKeys();
      if (opts?.requireAi && wantAi && !hasKeys) {
        throw new Error("Не найден GEMINI_API_KEY. Добавьте рабочий ключ в Settings > Secrets или в настройках ИИ, чтобы сгенерировать выпуск.");
      }

      const useAi = wantAi && hasKeys;
      let themeSpec = baseThemeSpec;
      let predictions: MatchTvExpertPrediction[] = [];
      let aiActsCount = 0;
      const actsRawLines: any[][] = [];

      if (useAi) {
        try {
          await ctx.runWithAiCtx(40, async () => {
            const blueprint = await generateShowBlueprintWithAi(
              episodeId,
              episodeNumber,
              dateStr,
              host,
              experts,
              snap,
              baseThemeSpec,
              slotMeta
            );
            themeSpec = blueprint.themeSpec;
            predictions = blueprint.predictions;

            const quotas = computeActTargetQuotas(snap.doneMatches.length);
            let priorTailLines: Array<{ speakerName: string; text: string }> = [];

            for (let aIdx = 0; aIdx < ACT_DEFS.length; aIdx++) {
              const priorAllLines = actsRawLines.slice(0, aIdx).flat();
              try {
                const aiRes = aIdx === 1
                  ? await generateAct1ChunkedWithAi(experts, refereeExpert, snap, slotMeta, priorTailLines, priorAllLines)
                  : await generateActWithAi(aIdx, experts, refereeExpert, snap, predictions, settledPrevSummary, themeSpec.theme, slotMeta, priorTailLines, priorAllLines);

                const cleanedAiRes = aiRes ? dedupeDialogueLines(aiRes, priorAllLines) : [];
                const minRequiredLines = aIdx === 3 ? 3 : 4;

                if (cleanedAiRes.length >= minRequiredLines) {
                  actsRawLines[aIdx] = aIdx === 3 ? enforceWordRangeOnLines(cleanedAiRes, 70) : cleanedAiRes;
                  aiActsCount++;
                } else if (opts?.requireAi) {
                  throw new Error(`ИИ вернул слишком короткий сценарий для раздела ${aIdx + 1}/${ACT_DEFS.length}`);
                } else {
                  actsRawLines[aIdx] = buildDeterministicActLines(aIdx, experts, refereeExpert, snap, predictions, settledPrevSummary, themeSpec.theme, slotMeta);
                }
              } catch (actErr: any) {
                if (opts?.requireAi) throw actErr;
                actsRawLines[aIdx] = buildDeterministicActLines(aIdx, experts, refereeExpert, snap, predictions, settledPrevSummary, themeSpec.theme, slotMeta);
              }

              const curArr = actsRawLines[aIdx] || [];
              priorTailLines = curArr.slice(-8).map((ln) => ({
                speakerName: getExpertProfile(ln.speakerId)?.name || ln.speakerId,
                text: ln.text,
              }));
            }

            // Мягкий добор максимум 1 проходом только если выпуск заметно короче минимума (и никогда не раздуваем акт 3 или уже полные разделы)
            const aiFloor = Math.min(200, 80 + snap.doneMatches.length * 16 + predictions.length);
            const curTotal = actsRawLines.reduce((s, a) => s + (a?.length || 0), 0);
            if (curTotal < aiFloor) {
              const need = Math.min(22, aiFloor - curTotal);
              let bestAct = 1;
              let bestGap = -999;
              for (let a = 0; a < ACT_DEFS.length; a++) {
                if (a === 3) continue;
                const gap = (quotas[a] || 40) - (actsRawLines[a]?.length || 0);
                if (gap > bestGap) {
                  bestGap = gap;
                  bestAct = a;
                }
              }
              const spec = buildActPromptSpec(
                bestAct,
                experts,
                refereeExpert,
                snap,
                predictions,
                settledPrevSummary,
                themeSpec.theme,
                quotas[bestAct] || 42,
                slotMeta
              );
              const extendedAct = await extendLinesWithAi(
                actsRawLines[bestAct] || [],
                need,
                spec.aDef.title,
                spec.tourInstruction,
                spec.contextObj,
                experts,
                refereeExpert,
                slotMeta,
                `matchtv_show_act_${bestAct + 1}_topup_1`
              );
              const otherActsLines = actsRawLines.filter((_, idx) => idx !== bestAct).flat();
              actsRawLines[bestAct] = dedupeDialogueLines(extendedAct, otherActsLines);
            }
          });
        } catch (err: any) {
          if (opts?.requireAi) {
            throw err;
          }
          if (!predictions.length) {
            predictions = buildDeterministicPredictions(episodeId, dateStr, experts, snap);
          }
          for (let aIdx = 0; aIdx < ACT_DEFS.length; aIdx++) {
            if (!actsRawLines[aIdx] || !actsRawLines[aIdx].length) {
              actsRawLines[aIdx] = buildDeterministicActLines(aIdx, experts, refereeExpert, snap, predictions, settledPrevSummary, themeSpec.theme, slotMeta);
            }
          }
        }
      } else {
        predictions = buildDeterministicPredictions(episodeId, dateStr, experts, snap);
        for (let aIdx = 0; aIdx < ACT_DEFS.length; aIdx++) {
          actsRawLines[aIdx] = buildDeterministicActLines(aIdx, experts, refereeExpert, snap, predictions, settledPrevSummary, themeSpec.theme, slotMeta);
        }
      }

      const generatedBy: MatchTvEpisode["generatedBy"] =
        aiActsCount === ACT_DEFS.length ? "ai" : aiActsCount > 0 ? "hybrid" : "engine";

      const airStartedAt = opts?.airLive !== false ? Date.now() : 0;
      const posterPublishedAt = Date.now();
      const plannedAirAt = airStartedAt > 0
        ? 0
        : (opts?.plannedAirAt || (slotType === "midnight" ? mskTimeToEpoch(dateStr, "00:05") : posterPublishedAt + lead * 60_000));
      const episode = calibrateAndAssembleShow(
        actsRawLines,
        host,
        experts,
        cast,
        snap,
        predictions,
        settledPrevSummary,
        themeSpec,
        generatedBy,
        episodeId,
        episodeNumber,
        dateStr,
        airStartedAt,
        posterPublishedAt,
        slotMeta,
        plannedAirAt
      );

      store.episodes = [
        episode,
        ...store.episodes.filter((x) => x.id !== episode.id && !(x.dateStr === dateStr && x.focusedRound?.roundKey === episode.focusedRound?.roundKey)),
      ].slice(0, MAX_STORED_EPISODES);
      rebuildExpertStats();
      ctx.save();

      if (opts?.publishPosterTelegram) {
        await deliverPoster0001ToTelegram(episode);
      }
      if (opts?.publishShowTelegram && airStartedAt > 0) {
        scheduleTelegramPacedBroadcast0005(episode);
      }

      return episode;
    })();

    generationInflight = task;
    try {
      return await task;
    } finally {
      if (generationInflight === task) generationInflight = null;
    }
  }

  /**
   * Плановый запуск отложенных афиш (plannedAirAt) + расписание слотов:
   * - Ночной выпуск: 00:01 МСК (афиша) -> 00:05 МСК (эфир)
   * - Дополнительный дневной/вечерний выпуск (если в день 2 тура):
   *   либо сразу после 1-го тура дня, либо в заданное время secondSlotTime (например 18:00 МСК -> 18:04 МСК).
   */
  async function runDailyMidnightSequence(dateStr?: string, force = false): Promise<{ ok: boolean; stage: "poster_0001" | "show_0005" | "poster_daytime" | "show_daytime" | "idle"; episode?: MatchTvEpisode }> {
    const msk = ctx.nowMskParts();
    const targetDate = dateStr || msk.dateStr;
    const store = ensureStore();
    const nowMs = Date.now();
    const nowHHMM = `${String(msk.hour).padStart(2, "0")}:${String(msk.minute).padStart(2, "0")}`;

    // 1. Автозапуск любой ожидающей афиши, чьё время эфира (plannedAirAt) уже наступило
    for (const ep of store.episodes) {
      if (Number(ep.airStartedAt || 0) === 0 && Number(ep.plannedAirAt || 0) > 0 && nowMs >= Number(ep.plannedAirAt)) {
        ep.airStartedAt = nowMs;
        if (ep.slotType === "daytime") {
          store.lastDaytimeShowAirDate = ep.dateStr;
        } else {
          store.lastShowAirDate = ep.dateStr;
        }
        ctx.save();
        scheduleTelegramPacedBroadcast0005(ep);
        return { ok: true, stage: ep.slotType === "daytime" ? "show_daytime" : "show_0005", episode: ep };
      }
    }

    // 2. Второй (дневной/вечерний) выпуск дня при наличии 2 туров в один день
    const sc = store.scheduleConfig;
    const doubleInfo = detectDoubleRoundDay(targetDate);
    if (!force && sc.secondSlotMode !== "disabled" && doubleInfo.isDoubleRoundDay && nowHHMM >= sc.secondSlotTime) {
      const existingDayEp = store.episodes.find((e) => e.dateStr === targetDate && e.slotType === "daytime");
      if (store.lastDaytimePosterDate !== targetDate && !existingDayEp) {
        const reviewedKeys = getReviewedRoundKeys();
        const candidateRound = listPlayedRounds().find(
          (r) => !reviewedKeys.has(r.roundKey) && (r.isComplete || r.playedCount >= 2)
        );
        if (candidateRound) {
          const lead = sc.posterLeadMinutes || 4;
          const airHHMM = addMinutesToHHMM(sc.secondSlotTime, lead);
          const plannedAirAt = mskTimeToEpoch(targetDate, airHHMM);
          const shouldAirNow = nowMs >= plannedAirAt;
          const dayEp = await generateEpisode({
            dateStr: targetDate,
            roundKey: candidateRound.roundKey,
            slotType: "daytime",
            posterHHMM: sc.secondSlotTime,
            plannedAirAt,
            useAi: true,
            requireAi: false,
            airLive: shouldAirNow,
            publishPosterTelegram: true,
            publishShowTelegram: shouldAirNow,
          });
          store.lastDaytimePosterDate = targetDate;
          if (shouldAirNow) store.lastDaytimeShowAirDate = targetDate;
          ctx.save();
          return { ok: true, stage: shouldAirNow ? "show_daytime" : "poster_daytime", episode: dayEp };
        }
      }
    }

    // 3. Стандартный ночной слот 00:01 -> 00:05 МСК
    const after0001 = msk.hour > 0 || msk.minute >= 1;
    const after0005 = msk.hour > 0 || msk.minute >= 5;
    if (!force && !after0001) return { ok: true, stage: "idle" };

    let ep = store.episodes.find((e) => e.dateStr === targetDate && (e.slotType || "midnight") === "midnight");
    if (force || store.lastPosterDate !== targetDate || !ep) {
      ep = await generateEpisode({
        dateStr: targetDate,
        slotType: "midnight",
        posterHHMM: "00:01",
        plannedAirAt: mskTimeToEpoch(targetDate, "00:05"),
        force,
        useAi: true,
        requireAi: false,
        airLive: false,
        publishPosterTelegram: true,
        publishShowTelegram: false,
      });
      store.lastPosterDate = targetDate;
      ctx.save();
      if (!force && !after0005) {
        return { ok: true, stage: "poster_0001", episode: ep };
      }
    }

    if ((force || after0005) && ep && (force || store.lastShowAirDate !== targetDate || !ep.airStartedAt)) {
      store.lastShowAirDate = targetDate;
      ep.airStartedAt = Date.now();
      ctx.save();
      scheduleTelegramPacedBroadcast0005(ep);
      return { ok: true, stage: "show_0005", episode: ep };
    }

    return { ok: true, stage: "idle", episode: ep };
  }

  /**
   * Вызывается сразу после завершения очередного тура:
   * если в этот игровой день 2 тура и включён авто-режим второго слота,
   * 1-й завершившийся тур сразу получает дневной/вечерний выпуск (не дожидаясь 00:01),
   * а 2-й тур остаётся на плановый ночной выпуск в 00:01 МСК.
   */
  async function onRoundCompleted(finishedFixture: any): Promise<MatchTvEpisode | null> {
    if (process.env.NODE_ENV === "test" || !finishedFixture) return null;
    const comp = String(finishedFixture.comp || "").toLowerCase();
    if (!ALLOWED_TV_COMPS.has(comp)) return null;

    const store = ensureStore();
    if (store.scheduleConfig.secondSlotMode !== "auto_on_round_or_time") return null;

    const msk = ctx.nowMskParts();
    const targetDate = msk.dateStr;
    if (store.lastDaytimePosterDate === targetDate) return null;
    if (store.episodes.some((e) => e.dateStr === targetDate && e.slotType === "daytime")) return null;

    const doubleInfo = detectDoubleRoundDay(targetDate);
    if (!doubleInfo.isDoubleRoundDay) return null;

    const rk = buildRoundKey(finishedFixture);
    const reviewed = getReviewedRoundKeys();
    if (reviewed.has(rk)) return null;

    // Если в этот день ещё остались другие матчи/туры (или уже 2+ неразобранных завершённых тура),
    // этот завершившийся тур берём в дневной/вечерний слот сейчас, чтобы не ждать 00:01!
    const hasSecondTourForMidnight = doubleInfo.hasRemainingToday || doubleInfo.unreviewedCompleteTodayCount >= 2;
    if (!hasSecondTourForMidnight) return null;

    const posterHHMM = `${String(msk.hour).padStart(2, "0")}:${String(msk.minute).padStart(2, "0")}`;
    // Если уже глубокая ночь около полуночи (00:00..00:10), не дублируем 00:01 ночной выпуск
    if (msk.hour === 0 && msk.minute <= 15) return null;

    const lead = store.scheduleConfig.posterLeadMinutes || 4;
    const plannedAirAt = Date.now() + lead * 60_000;
    store.lastDaytimePosterDate = targetDate;
    ctx.save();

    const ep = await generateEpisode({
      dateStr: targetDate,
      roundKey: rk,
      slotType: "daytime",
      posterHHMM,
      plannedAirAt,
      useAi: true,
      requireAi: false,
      airLive: false,
      publishPosterTelegram: true,
      publishShowTelegram: false,
    });
    return ep;
  }

  function getLiveStateSummary() {
    const store = ensureStore();
    const latest = store.episodes[0] || null;
    if (!latest) return { active: false, posterPending: false, hasEpisode: false };

    const now = Date.now();
    const started = Number(latest.airStartedAt || 0);
    const posterPending = started === 0;
    const elapsedSec = started > 0 ? Math.max(0, Math.floor((now - started) / 1000)) : latest.durationSec;
    const isLive = started > 0 && elapsedSec < latest.durationSec;
    const curLine = isLive
      ? latest.lines.find((l) => elapsedSec >= l.startSec && elapsedSec < l.endSec) || latest.lines[latest.lines.length - 1]
      : null;

    return {
      active: isLive,
      posterPending,
      hasEpisode: true,
      episodeId: latest.id,
      episodeNumber: latest.episodeNumber,
      slotType: latest.slotType || "midnight",
      showBrand: latest.showBrand || "Ночной разбор",
      posterTimeLabel: latest.posterTimeLabel || "00:01 МСК",
      scheduledStartLabel: latest.scheduledStartLabel || "00:05 МСК",
      title: latest.title,
      dedicationTitle: latest.theme?.dedicationTitle || "",
      focusedRoundTitle: latest.focusedRound?.displayTitle || "",
      generatedBy: latest.generatedBy,
      dateStr: latest.dateStr,
      dateLabelRu: latest.dateLabelRu,
      airStartedAt: latest.airStartedAt,
      durationSec: latest.durationSec,
      replicaCount: latest.replicaCount,
      elapsedSec: isLive ? elapsedSec : latest.durationSec,
      currentSpeaker: curLine?.speakerName || null,
      currentActTitle: curLine?.actTitle || null,
      predictionsCount: latest.predictions?.length || 0,
    };
  }

  async function buildTelegramPreviewPackage(dateStr?: string) {
    const store = ensureStore();
    const targetDate = dateStr || ctx.nowMskParts().dateStr;
    let ep = store.episodes.find((e) => e.dateStr === targetDate) || store.episodes[0];
    if (!ep) {
      ep = await generateEpisode({
        dateStr: targetDate,
        useAi: ctx.hasLlmKeys(),
        requireAi: false,
        airLive: false,
      });
    }
    const brandName = ep.showBrand || (ep.slotType === "daytime" ? "Дневной разбор" : "Ночной разбор");
    const photoBuffer = (await renderShowPosterPng(ep).catch(() => undefined)) || Buffer.alloc(0);
    const html = buildPosterPreviewTelegramHtml(ep);
    return {
      title: `Афиша · ${ep.title}`,
      subtitle: ep.theme.dedicationTitle,
      text: html,
      caption: `🎬 <b>АФИША ПРОГРАММЫ «ТВ»</b> — «${ctx.esc(brandName)}» №${ep.episodeNumber}`,
      photoBuffer,
      episode: ep,
    };
  }

  function nextTimesCountdown(): {
    nextPosterSec: number;
    nextShowSec: number;
    nextSlotLabel: string;
    nextPosterTimeLabel: string;
    nextShowTimeLabel: string;
  } {
    const store = ensureStore();
    const sc = store.scheduleConfig;
    const mskNowParts = ctx.nowMskParts();
    const doubleInfo = detectDoubleRoundDay(mskNowParts.dateStr);
    const now = Date.now();
    const mskNow = new Date(now + 3 * 3600_000);

    const next0001 = new Date(mskNow);
    next0001.setUTCHours(0, 1, 0, 0);
    if (next0001.getTime() <= mskNow.getTime()) next0001.setUTCDate(next0001.getUTCDate() + 1);

    const next0005 = new Date(mskNow);
    next0005.setUTCHours(0, 5, 0, 0);
    if (next0005.getTime() <= mskNow.getTime()) next0005.setUTCDate(next0005.getUTCDate() + 1);

    if (
      sc.secondSlotMode !== "disabled" &&
      doubleInfo.isDoubleRoundDay &&
      store.lastDaytimePosterDate !== mskNowParts.dateStr
    ) {
      const lead = sc.posterLeadMinutes || 4;
      const dayAirHHMM = addMinutesToHHMM(sc.secondSlotTime, lead);
      const dayPosterEpoch = mskTimeToEpoch(mskNowParts.dateStr, sc.secondSlotTime);
      const dayAirEpoch = mskTimeToEpoch(mskNowParts.dateStr, dayAirHHMM);
      if (dayAirEpoch > now && dayPosterEpoch < next0001.getTime()) {
        return {
          nextPosterSec: Math.max(0, Math.round((dayPosterEpoch - now) / 1000)),
          nextShowSec: Math.max(0, Math.round((dayAirEpoch - now) / 1000)),
          nextSlotLabel: "2-й выпуск дня",
          nextPosterTimeLabel: `${sc.secondSlotTime} МСК`,
          nextShowTimeLabel: `${dayAirHHMM} МСК`,
        };
      }
    }

    return {
      nextPosterSec: Math.max(0, Math.round((next0001.getTime() - mskNow.getTime()) / 1000)),
      nextShowSec: Math.max(0, Math.round((next0005.getTime() - mskNow.getTime()) / 1000)),
      nextSlotLabel: "Ночной разбор",
      nextPosterTimeLabel: "00:01 МСК",
      nextShowTimeLabel: "00:05 МСК",
    };
  }

  function getAvailablePlayedRoundsPayload() {
    return listPlayedRounds().slice(0, 25).map((r) => ({
      roundKey: r.roundKey,
      comp: r.comp,
      compLabel: r.compLabel,
      roundLabel: r.roundLabel,
      displayTitle: r.displayTitle,
      playedCount: r.playedCount,
      totalInRound: r.totalInRound,
      isComplete: r.isComplete,
      latestDate: r.latestDate,
      matchPairs: r.matchPairs,
    }));
  }

  function enrichEpisodeForClient(ep: MatchTvEpisode, includePortrait = true) {
    const enrichedCast = (ep.cast || []).map((c: any) => {
      const prof = getExpertProfile(c.id);
      const merged = prof
        ? {
            ...c,
            ...prof,
            avatarUrl: prof.avatarUrl,
            speechStyle: prof.speechStyle,
            bio: prof.bio,
            specialty: prof.specialty,
            forecastStyle: prof.forecastStyle,
            roleTitle: prof.roleTitle,
            badge: prof.badge,
            accent: prof.accent,
            initials: prof.initials,
            name: prof.name,
            shortName: prof.shortName,
            poolKind: prof.poolKind || c.poolKind,
          }
        : c;
      return includePortrait ? merged : stripExpertPortraitForPublic(merged);
    });
    return {
      ...ep,
      cast: enrichedCast,
      artworkUrl: ep.artworkUrl || resolvePosterArtworkInfo(ep.theme?.id, ep.slotType).publicUrl,
    };
  }

  function registerRoutes(app: Express) {
    app.get("/api/tv/expert-avatar/:file", (req: Request, res: Response) => {
      const file = String(req.params.file || "").trim();
      if (!/^[a-z0-9_-]{3,80}\.(png|jpe?g|webp)$/i.test(file)) {
        return res.status(404).send("Not found");
      }
      const target = path.resolve(PORTRAITS_DIR, file);
      if (!target.startsWith(PORTRAITS_DIR + path.sep) || !fs.existsSync(target)) {
        return res.status(404).send("Not found");
      }
      const lower = file.toLowerCase();
      const ct = lower.endsWith(".png") ? "image/png" : lower.endsWith(".webp") ? "image/webp" : "image/jpeg";
      res.setHeader("Content-Type", ct);
      res.setHeader("Cache-Control", "public, max-age=300");
      res.sendFile(target);
    });

    app.get("/api/tv/current", (req: Request, res: Response) => {
      settlePendingPredictions();
      const isAdmin = (req as any).me?.role === "admin";
      const store = ensureStore();
      const msk = ctx.nowMskParts();
      const latest = store.episodes[0] || null;
      const catalog = getAllExpertsCatalog();
      const archiveMeta = store.episodes.slice(0, MAX_STORED_EPISODES).map((ep) => ({
        id: ep.id,
        episodeNumber: ep.episodeNumber,
        dateStr: ep.dateStr,
        dateLabelRu: ep.dateLabelRu,
        slotType: ep.slotType || "midnight",
        showBrand: ep.showBrand || "Ночной разбор",
        posterTimeLabel: ep.posterTimeLabel || "00:01 МСК",
        scheduledStartLabel: ep.scheduledStartLabel || "00:05 МСК",
        title: ep.title,
        dedicationTitle: ep.theme?.dedicationTitle || "",
        dedicationSubtitle: ep.theme?.dedicationSubtitle || "",
        posterPreviewText: ep.posterPreviewText || "",
        focusedRoundTitle: ep.focusedRound?.displayTitle || ep.snapshotMeta?.focusedRoundTitle || "",
        predictionsCount: ep.predictions?.length || 0,
        generatedBy: ep.generatedBy,
        airStartedAt: ep.airStartedAt,
        castNames: (ep.cast || []).map((c) => getExpertProfile(c.id)?.shortName || c.shortName),
        castProfiles: (ep.cast || []).map((c: any) => {
          const prof = getExpertProfile(c.id);
          return {
            id: c.id,
            name: prof?.name || c.name,
            shortName: prof?.shortName || c.shortName,
            avatarUrl: prof ? prof.avatarUrl : (c.avatarUrl || ""),
            accent: prof?.accent || c.accent || "#1b5c3f",
            initials: prof?.initials || c.initials || "ТВ",
            poolKind: prof?.poolKind || c.poolKind,
          };
        }),
      }));
      const leaderboard = Object.values(store.expertStats || {})
        .filter((row: any) => EXPERT_MAP.has(row.expertId))
        .map((row: any) => {
          const prof = getExpertProfile(row.expertId);
          return {
            ...row,
            expertName: prof?.name || row.expertName,
            accent: prof?.accent || row.accent,
            avatarUrl: prof ? prof.avatarUrl : (row.avatarUrl || ""),
          };
        })
        .sort(
          (a: any, b: any) => b.points - a.points || b.exactHits - a.exactHits || b.accuracyPct - a.accuracyPct
        );
      const cds = nextTimesCountdown();
      const enrichedLatest = latest ? enrichEpisodeForClient(latest, isAdmin) : null;
      res.json({
        ok: 1,
        isAdmin,
        serverNow: Date.now(),
        mskNow: msk,
        nextPosterInSec: cds.nextPosterSec,
        nextShowInSec: cds.nextShowSec,
        nextSlotLabel: cds.nextSlotLabel,
        nextPosterTimeLabel: cds.nextPosterTimeLabel,
        nextShowTimeLabel: cds.nextShowTimeLabel,
        scheduleConfig: store.scheduleConfig,
        doubleRoundInfo: detectDoubleRoundDay(msk.dateStr),
        hasAiKey: ctx.hasLlmKeys(),
        liveState: getLiveStateSummary(),
        episode: enrichedLatest,
        availablePlayedRounds: getAvailablePlayedRoundsPayload(),
        archiveMeta,
        expertLeaderboard: leaderboard,
        expertsCatalog: isAdmin ? catalog : catalog.map(stripExpertPortraitForPublic),
      });
    });

    app.post("/api/admin/tv/expert", ctx.admin, (req: Request, res: Response) => {
      const store = ensureStore();
      const id = String(req.body?.id || "").trim();
      const base = EXPERT_MAP.get(id);
      if (!base) return ctx.fail(res, "Эксперт ТВ не найден", 404);

      if (req.body?.reset === true) {
        delete store.expertOverrides[id];
        ctx.save();
        rebuildExpertStats();
        return res.json({
          ok: 1,
          expert: getExpertProfile(id),
          expertsCatalog: getAllExpertsCatalog(),
          message: `Портрет эксперта «${base.name}» сброшен к значениям по умолчанию`,
        });
      }

      const prev = store.expertOverrides[id] || {};
      const next: Partial<MatchTvExpertProfile> & { updatedAt?: number } = { ...prev };

      const applyStr = (key: keyof MatchTvExpertProfile, maxLen: number, allowEmpty = false) => {
        if (typeof req.body?.[key] === "string") {
          const v = req.body[key].trim().slice(0, maxLen);
          if (v || allowEmpty) (next as any)[key] = v;
        }
      };

      applyStr("name", 80, false);
      applyStr("shortName", 40, false);
      applyStr("roleTitle", 120, true);
      applyStr("badge", 60, true);
      applyStr("specialty", 300, true);
      applyStr("speechStyle", 900, true);
      applyStr("bio", 900, true);
      applyStr("forecastStyle", 400, true);

      if (typeof req.body?.initials === "string") {
        const ini = req.body.initials.trim().slice(0, 3).toUpperCase();
        if (ini) next.initials = ini;
      }
      if (typeof req.body?.accent === "string") {
        const acc = req.body.accent.trim();
        if (/^#[0-9a-fA-F]{3,8}$/.test(acc)) next.accent = acc;
      }

      if (req.body?.clearAvatar === true) {
        next.avatarUrl = "";
      } else if (typeof req.body?.avatarDataUrl === "string" && req.body.avatarDataUrl.trim()) {
        const savedUrl = saveUploadedExpertAvatar(id, req.body.avatarDataUrl);
        if (!savedUrl) {
          return ctx.fail(res, "Некорректный файл изображения (допустимы PNG, JPG, WEBP до 2.5 МБ)");
        }
        next.avatarUrl = savedUrl;
      } else if (typeof req.body?.avatarUrl === "string") {
        const urlTrimmed = req.body.avatarUrl.trim();
        if (!isSafeAvatarUrl(urlTrimmed)) {
          return ctx.fail(res, "Недопустимая ссылка на портрет (используйте http://, https:// или путь /...)");
        }
        next.avatarUrl = urlTrimmed;
      }

      next.updatedAt = Date.now();
      store.expertOverrides[id] = next;
      ctx.save();
      rebuildExpertStats();

      const updated = getExpertProfile(id)!;
      res.json({
        ok: 1,
        expert: updated,
        expertsCatalog: getAllExpertsCatalog(),
        message: `Портрет эксперта «${updated.name}» сохранён`,
      });
    });

    app.post("/api/admin/tv/schedule", ctx.admin, (req: Request, res: Response) => {
      const store = ensureStore();
      const modeRaw = String(req.body?.secondSlotMode || store.scheduleConfig.secondSlotMode);
      const secondSlotMode: MatchTvScheduleConfig["secondSlotMode"] =
        ["auto_on_round_or_time", "fixed_time", "disabled"].includes(modeRaw)
          ? (modeRaw as MatchTvScheduleConfig["secondSlotMode"])
          : "auto_on_round_or_time";
      const secondSlotTime = normalizeHHMM(req.body?.secondSlotTime, store.scheduleConfig.secondSlotTime || "18:00");
      const posterLeadMinutes = Math.max(1, Math.min(30, Number(req.body?.posterLeadMinutes ?? store.scheduleConfig.posterLeadMinutes ?? 4)));
      store.scheduleConfig = {
        secondSlotMode,
        secondSlotTime,
        posterLeadMinutes,
      };
      ctx.save();
      res.json({
        ok: 1,
        scheduleConfig: store.scheduleConfig,
        message: secondSlotMode === "disabled"
          ? "Дополнительный слот отключён — выпуски выходят только в основном слоте."
          : `График сохранён: доп. выпуск при 2 турах в день — ${secondSlotTime} МСК (${secondSlotMode === "auto_on_round_or_time" ? "или сразу после 1-го тура" : "строго по времени"}).`,
      });
    });

    app.get("/api/tv/poster/:id.png", async (req: Request, res: Response) => {
      const store = ensureStore();
      const ep = store.episodes.find((x) => x.id === req.params.id) || store.episodes[0];
      if (!ep) return res.status(404).send("Not found");
      const buf = await renderShowPosterPng(ep).catch(() => undefined);
      if (!buf || !buf.length) return res.status(404).send("Poster unavailable");
      res.setHeader("Content-Type", "image/png");
      res.setHeader("Cache-Control", "public, max-age=60");
      res.send(buf);
    });

    app.get("/api/tv/episodes/:id", (req: Request, res: Response) => {
      settlePendingPredictions();
      const isAdmin = (req as any).me?.role === "admin";
      const store = ensureStore();
      const ep = store.episodes.find((x) => x.id === req.params.id);
      if (!ep) return ctx.fail(res, "Выпуск телепрограммы не найден", 404);
      res.json({
        ok: 1,
        isAdmin,
        serverNow: Date.now(),
        episode: enrichEpisodeForClient(ep, isAdmin),
      });
    });

    app.post("/api/admin/tv/generate", ctx.admin, async (req: Request, res: Response) => {
      try {
        const store = ensureStore();
        const msk = ctx.nowMskParts();
        const mode = String(req.body?.mode || "launch");
        const useAi = req.body?.useAi !== false;
        const publishTelegram = Boolean(req.body?.publishTelegram);
        const slotType: "midnight" | "daytime" = req.body?.slotType === "daytime" ? "daytime" : "midnight";
        const roundKey = typeof req.body?.roundKey === "string" && req.body.roundKey.trim()
          ? req.body.roundKey.trim()
          : undefined;
        const dateStr = typeof req.body?.dateStr === "string" && /^\d{4}-\d{2}-\d{2}$/.test(req.body.dateStr)
          ? req.body.dateStr
          : msk.dateStr;

        const nowHHMM = `${String(msk.hour).padStart(2, "0")}:${String(msk.minute).padStart(2, "0")}`;
        const posterHHMM = slotType === "daytime"
          ? normalizeHHMM(req.body?.posterTime || nowHHMM, store.scheduleConfig.secondSlotTime || "18:00")
          : "00:01";
        const airLive = mode !== "poster_only" && req.body?.airLive !== false;
        const lead = store.scheduleConfig.posterLeadMinutes || 4;
        const plannedAirAt = slotType === "daytime"
          ? Date.now() + lead * 60_000
          : mskTimeToEpoch(dateStr, "00:05");

        const ep = await generateEpisode({
          dateStr,
          roundKey,
          slotType,
          posterHHMM,
          plannedAirAt,
          force: true,
          useAi,
          requireAi: useAi,
          airLive,
          publishPosterTelegram: publishTelegram,
          publishShowTelegram: publishTelegram && airLive,
        });
        if (slotType === "daytime" && mode === "poster_only") {
          store.lastDaytimePosterDate = dateStr;
          ctx.save();
        }
        const roundNote = ep.focusedRound?.displayTitle ? ` · ${ep.focusedRound.displayTitle}` : "";
        res.json({
          ok: 1,
          episode: ep,
          message: mode === "poster_only"
            ? `ИИ-афиша выпуска №${ep.episodeNumber}${roundNote} сформирована${publishTelegram ? " и отправлена в ТВ" : ""}! Эфир готов к запуску.`
            : `Выпуск №${ep.episodeNumber}${roundNote} (${ep.generatedBy === "ai" ? "ИИ" : "гибрид"}) запущен в эфир!`,
        });
      } catch (e: any) {
        ctx.fail(res, e?.message || "Ошибка генерации выпуска ТВ", Number(e?.status) || 400);
      }
    });

    app.post("/api/admin/tv/replay-live", ctx.admin, (req: Request, res: Response) => {
      const store = ensureStore();
      const targetId = String(req.body?.episodeId || "");
      const ep = targetId ? store.episodes.find((x) => x.id === targetId) : store.episodes[0];
      if (!ep) return ctx.fail(res, "Выпуск не найден", 404);
      ep.airStartedAt = Date.now();
      store.episodes = [ep, ...store.episodes.filter((x) => x.id !== ep.id)];
      ctx.save();
      if (req.body?.publishTelegram) {
        scheduleTelegramPacedBroadcast0005(ep);
      }
      res.json({
        ok: 1,
        episode: ep,
        message: `Эфир выпуска №${ep.episodeNumber} запущен!`,
      });
    });
  }

  return {
    registerRoutes,
    generateEpisode,
    runDaily0001Show: runDailyMidnightSequence,
    onRoundCompleted,
    getLiveStateSummary,
    buildTelegramPreviewPackage,
    settlePendingBets: settlePendingPredictions,
  };
}
