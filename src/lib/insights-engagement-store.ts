import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AVATARS, IMAGES } from "./assets";

export type InsightMessageKind = "opinion" | "question" | "tip" | "voice";
export type InsightPollSource = "admin" | "user" | "daily";
export type PollSubjectKind = "person" | "build";

export interface InsightPollOption {
  id: string;
  label: string;
  votes: number;
}

export interface InsightPoll {
  id: string;
  articleId: string;
  source?: InsightPollSource;
  subjectType?: PollSubjectKind;
  subjectName?: string;
  subjectSubtitle?: string;
  subjectImage?: string;
  question: string;
  options: InsightPollOption[];
  votedOptionId: string | null;
  createdBy: string;
  createdAt: string;
}

export interface InsightMessage {
  id: string;
  articleId: string;
  parentId?: string;
  authorName: string;
  authorRole: string;
  authorAvatar: string;
  verified: boolean;
  kind: InsightMessageKind;
  text: string;
  audioUrl?: string;
  audioDurationSec?: number;
  waveform?: number[];
  transcript?: string;
  createdAt: string;
  likes: number;
  likedByMe?: boolean;
  replyToAuthor?: string;
}

export interface InsightFeedbackEntry {
  id: string;
  articleId: string;
  authorName: string;
  rating: number;
  tags: string[];
  note: string;
  createdAt: string;
}

export interface InsightEnquiryEntry {
  id: string;
  articleId: string;
  recipientName: string;
  topic: string;
  message: string;
  audioUrl?: string;
  audioDurationSec?: number;
  transcript?: string;
  createdAt: string;
}

export interface InsightEngagementState {
  polls: InsightPoll[];
  messages: InsightMessage[];
  feedback: InsightFeedbackEntry[];
  enquiries: InsightEnquiryEntry[];
}

export const FEEDBACK_QUICK_TAGS = [
  "Clear & Practical",
  "Strong Data",
  "Helpful Checklist",
  "Want Deep Dive",
] as const;

export const ENQUIRY_TOPICS = [
  "Ask Author",
  "Legal / RERA Check",
  "Market Advisory",
  "Request Briefing",
] as const;

export const DEMO_VOICE_TRANSCRIPTS = [
  "Could you compare the carpet area efficiency and stamp duty impact across Mumbai and Bengaluru for ready-to-move flats?",
  "Great breakdown on OC vs CC. Does partial occupancy clearance affect bank loan disbursement in phased townships?",
  "Looking for guidance on whether the 12.5% flat capital gains rate beats indexation for properties held over eight years.",
  "Please share the verified RERA checklist for NA plotted developments before signing the allotment letter.",
] as const;

export function buildWaveformBars(seed: number, count = 24): number[] {
  const bars: number[] = [];
  let value = (seed * 9301 + 49297) % 233280;
  for (let i = 0; i < count; i += 1) {
    value = (value * 9301 + 49297) % 233280;
    const normalized = value / 233280;
    const envelope = Math.sin(((i + 1) / (count + 1)) * Math.PI);
    bars.push(Math.max(18, Math.min(96, Math.round((24 + normalized * 72) * (0.45 + 0.55 * envelope)))));
  }
  return bars;
}

export function formatAudioClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

const synthesizedCache = new Map<string, string>();

export function createPlayableVoiceDataUrl(durationSec = 4, seed = 1): string {
  const key = `${durationSec}-${seed}`;
  const cached = synthesizedCache.get(key);
  if (cached) return cached;

  const sampleRate = 8000;
  const clampedSec = Math.max(1, Math.min(12, Math.round(durationSec)));
  const numSamples = sampleRate * clampedSec;
  const buffer = new ArrayBuffer(44 + numSamples * 2);
  const view = new DataView(buffer);

  const writeStr = (offset: number, text: string) => {
    for (let i = 0; i < text.length; i += 1) {
      view.setUint8(offset + i, text.charCodeAt(i));
    }
  };

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + numSamples * 2, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, numSamples * 2, true);

  const baseFreq = 220 + (seed % 5) * 32;
  for (let i = 0; i < numSamples; i += 1) {
    const t = i / sampleRate;
    const syllable = Math.max(0, Math.sin(t * (3.6 + (seed % 3) * 0.7) * Math.PI));
    const fadeIn = Math.min(1, t / 0.12);
    const fadeOut = Math.min(1, (clampedSec - t) / 0.18);
    const freq = baseFreq + Math.sin(t * 2.2 + seed) * 28;
    const sample =
      (Math.sin(2 * Math.PI * freq * t) * 0.55 +
        Math.sin(2 * Math.PI * freq * 1.5 * t) * 0.25) *
      syllable *
      fadeIn *
      fadeOut *
      0.18;
    view.setInt16(44 + i * 2, Math.max(-32767, Math.min(32767, Math.round(sample * 32767))), true);
  }

  let binary = "";
  const bytes = new Uint8Array(buffer);
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  const dataUrl = `data:audio/wav;base64,${typeof btoa !== "undefined" ? btoa(binary) : ""}`;
  synthesizedCache.set(key, dataUrl);
  return dataUrl;
}

const INITIAL_ENGAGEMENT_STATE: InsightEngagementState = {
  polls: [
    {
      id: "poll-global-1",
      articleId: "global",
      source: "admin",
      question: "What matters most before booking a residential home in 2026?",
      options: [
        { id: "opt-1", label: "Ready OC & Zero GST", votes: 68 },
        { id: "opt-2", label: "RERA Escrow Track Record", votes: 54 },
        { id: "opt-3", label: "Metro / Expressway Link", votes: 41 },
        { id: "opt-4", label: "Below-Comp Entry Price", votes: 29 },
      ],
      votedOptionId: null,
      createdBy: "Insights Admin",
      createdAt: "Admin Poll",
    },
    {
      id: "poll-global-2",
      articleId: "global",
      source: "user",
      question: "Which tax regime works better for your long-term property sale?",
      options: [
        { id: "opt-a", label: "12.5% Flat Rate (No Indexation)", votes: 49 },
        { id: "opt-b", label: "20% With Indexation Benefit", votes: 63 },
        { id: "opt-c", label: "Section 54 Reinvestment", votes: 37 },
      ],
      votedOptionId: null,
      createdBy: "Tax & Policy Desk",
      createdAt: "Live Poll",
    },
    {
      id: "poll-day-1",
      articleId: "poll-of-day",
      source: "daily",
      subjectType: "build",
      subjectName: "Mivan Aluminium vs. Conventional RCC",
      subjectSubtitle: "Structural Build · High-Rise Tower",
      subjectImage: IMAGES.tower,
      question: "Which structural build system do you trust most for 40+ floor towers?",
      options: [
        { id: "pod-1-a", label: "Mivan Monolithic Formwork", votes: 84 },
        { id: "pod-1-b", label: "Hybrid Shear Wall + RCC", votes: 52 },
        { id: "pod-1-c", label: "Conventional Brick & RCC", votes: 31 },
        { id: "pod-1-d", label: "Precast Concrete Modules", votes: 19 },
      ],
      votedOptionId: null,
      createdBy: "Poll of the Day",
      createdAt: "Today",
    },
    {
      id: "poll-day-2",
      articleId: "poll-of-day",
      source: "daily",
      subjectType: "person",
      subjectName: "Rhea Mehta",
      subjectSubtitle: "Chief Editorial Analyst · Legal & Escrow",
      subjectImage: AVATARS.rheaMehta,
      question: "Before booking pre-launch, whose sign-off matters most to you?",
      options: [
        { id: "pod-2-a", label: "Independent RERA Counsel", votes: 73 },
        { id: "pod-2-b", label: "Bank APF Underwriting", votes: 61 },
        { id: "pod-2-c", label: "Structural Audit Engineer", votes: 44 },
        { id: "pod-2-d", label: "Existing Buyer Community", votes: 28 },
      ],
      votedOptionId: null,
      createdBy: "Poll of the Day",
      createdAt: "Today",
    },
    {
      id: "poll-day-3",
      articleId: "poll-of-day",
      source: "daily",
      subjectType: "build",
      subjectName: "The Reserve · Coastal Courtyard Build",
      subjectSubtitle: "Villa Materiality · Low-Density Build",
      subjectImage: IMAGES.pool,
      question: "Which build upgrade justifies a 10%+ premium in coastal villas?",
      options: [
        { id: "pod-3-a", label: "Marine-Grade Facade & Drainage", votes: 69 },
        { id: "pod-3-b", label: "Cross-Ventilated Courtyard", votes: 58 },
        { id: "pod-3-c", label: "Solar + Rainwater Recycling", votes: 42 },
        { id: "pod-3-d", label: "Turnkey Estate Governance", votes: 35 },
      ],
      votedOptionId: null,
      createdBy: "Poll of the Day",
      createdAt: "Today",
    },
    {
      id: "poll-day-4",
      articleId: "poll-of-day",
      source: "daily",
      subjectType: "person",
      subjectName: "Vikram Sethi",
      subjectSubtitle: "Principal Architect & Design Critic",
      subjectImage: AVATARS.vikramSethi,
      question: "Which architect-led build metric improves daily home livability most?",
      options: [
        { id: "pod-4-a", label: "72%+ RERA Carpet Efficiency", votes: 91 },
        { id: "pod-4-b", label: "Dual-Aspect Natural Light", votes: 67 },
        { id: "pod-4-c", label: "11.5ft+ Clear Slab Height", votes: 48 },
        { id: "pod-4-d", label: "Acoustic Window Glazing", votes: 33 },
      ],
      votedOptionId: null,
      createdBy: "Poll of the Day",
      createdAt: "Today",
    },
  ],
  messages: [
    {
      id: "msg-seed-1",
      articleId: "global",
      authorName: "Rhea Mehta",
      authorRole: "Chief Editorial Analyst",
      authorAvatar: AVATARS.rheaMehta,
      verified: true,
      kind: "voice",
      text: "",
      audioDurationSec: 6,
      waveform: buildWaveformBars(11),
      transcript:
        "Always confirm that the Occupancy Certificate explicitly lists your tower wing and floor slab before releasing the last 5 percent milestone.",
      createdAt: "18m ago",
      likes: 19,
    },
    {
      id: "msg-seed-2",
      articleId: "global",
      authorName: "Arjun Kulkarni",
      authorRole: "Verified Homebuyer",
      authorAvatar: AVATARS.arjunKapoor,
      verified: false,
      kind: "question",
      text: "If a developer offers early fit-out possession before the final wing-level Occupancy Certificate is issued, can the housing society later challenge commercial water and electricity tariffs retroactively? We are comparing two ready towers in Worli and Lower Parel where one has part-OC up to floor 24 and the other is awaiting final fire NOC clearance before handover.",
      createdAt: "42m ago",
      likes: 28,
    },
    {
      id: "msg-seed-2-r1",
      articleId: "global",
      parentId: "msg-seed-2",
      authorName: "Mira Shah",
      authorRole: "Real Estate Legal Counsel",
      authorAvatar: AVATARS.miraShah,
      verified: true,
      kind: "opinion",
      text: "Municipal authorities treat pre-OC utility usage as construction supply until formal OC regularization. Always document the handover date strictly after full OC issuance for your specific floor.",
      createdAt: "34m ago",
      likes: 24,
      replyToAuthor: "Arjun Kulkarni",
    },
    {
      id: "msg-seed-2-r2",
      articleId: "global",
      parentId: "msg-seed-2",
      authorName: "Vikram Sethi",
      authorRole: "Principal Architect",
      authorAvatar: AVATARS.vikramSethi,
      verified: true,
      kind: "opinion",
      text: "Also check whether the final fire NOC and lift safety license cover refuge floors above level 24. Partial OC only legalizes occupancy for the sanctioned slab range listed on the annexure.",
      createdAt: "26m ago",
      likes: 16,
      replyToAuthor: "Arjun Kulkarni",
    },
    {
      id: "msg-seed-2-r3",
      articleId: "global",
      parentId: "msg-seed-2",
      authorName: "Rhea Mehta",
      authorRole: "Chief Editorial Analyst",
      authorAvatar: AVATARS.rheaMehta,
      verified: true,
      kind: "voice",
      text: "",
      audioDurationSec: 5,
      waveform: buildWaveformBars(29),
      transcript:
        "From a resale standpoint, full-OC towers command a 4 to 6 percent valuation premium and faster bank loan transfers than part-OC buildings.",
      createdAt: "15m ago",
      likes: 11,
      replyToAuthor: "Arjun Kulkarni",
    },
    {
      id: "msg-seed-3",
      articleId: "global",
      authorName: "Vikram Sethi",
      authorRole: "Principal Architect",
      authorAvatar: AVATARS.vikramSethi,
      verified: true,
      kind: "opinion",
      text: "Comparing Mivan monolithic formwork against conventional RCC: inspect window sill waterproofing and electrical conduit placement before slab casting because post-handover wall alterations are restricted.",
      createdAt: "1h ago",
      likes: 14,
    },
    {
      id: "msg-seed-3-r1",
      articleId: "global",
      parentId: "msg-seed-3",
      authorName: "Mira Shah",
      authorRole: "Real Estate Legal Counsel",
      authorAvatar: AVATARS.miraShah,
      verified: true,
      kind: "opinion",
      text: "Great point. Request the structural as-built drawing along with the defect-liability warranty clause under RERA Section 14(3).",
      createdAt: "50m ago",
      likes: 9,
      replyToAuthor: "Vikram Sethi",
    },
  ],
  feedback: [
    {
      id: "fb-seed-1",
      articleId: "global",
      authorName: "Siddharth Rao",
      rating: 5,
      tags: ["Clear & Practical", "Helpful Checklist"],
      note: "The wing-level OC verification checklist saved us from releasing our final tranche early.",
      createdAt: "2h ago",
    },
    {
      id: "fb-seed-2",
      articleId: "global",
      authorName: "Ananya Deshmukh",
      rating: 4,
      tags: ["Strong Data"],
      note: "Great data points. Would love a short video comparing Maharashtra and Karnataka stamp duty rebates next.",
      createdAt: "5h ago",
    },
  ],
  enquiries: [],
};

const STORAGE_KEY = "realty-vids:insights-engagement:v2";
const listeners = new Set<() => void>();

function loadInitialEngagement(): InsightEngagementState {
  if (typeof window === "undefined") return INITIAL_ENGAGEMENT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_ENGAGEMENT_STATE;
    const parsed = JSON.parse(raw) as Partial<InsightEngagementState>;
    const rawPolls =
      Array.isArray(parsed.polls) && parsed.polls.length > 0
        ? parsed.polls
        : INITIAL_ENGAGEMENT_STATE.polls;
    const normalizedPolls: InsightPoll[] = rawPolls.map((p) => ({
      ...p,
      source: p.source ?? (p.id === "poll-global-1" ? "admin" : p.articleId === "poll-of-day" ? "daily" : "user"),
    }));
    const existingIds = new Set(normalizedPolls.map((p) => p.id));
    const missingDaily = INITIAL_ENGAGEMENT_STATE.polls.filter(
      (seed) => seed.articleId === "poll-of-day" && !existingIds.has(seed.id),
    );
    return {
      polls: [...normalizedPolls, ...missingDaily],
      messages: Array.isArray(parsed.messages) && parsed.messages.length > 0 ? parsed.messages : INITIAL_ENGAGEMENT_STATE.messages,
      feedback: Array.isArray(parsed.feedback) ? parsed.feedback : INITIAL_ENGAGEMENT_STATE.feedback,
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
    };
  } catch {
    return INITIAL_ENGAGEMENT_STATE;
  }
}

let snapshot: InsightEngagementState = loadInitialEngagement();

function commit(next: InsightEngagementState) {
  snapshot = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      return;
    }
  }
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useInsightsEngagementStore(): InsightEngagementState {
  return useSyncExternalStore(subscribe, () => snapshot, () => snapshot);
}

export function voteInsightPoll(pollId: string, optionId: string) {
  const nextPolls = snapshot.polls.map((poll) => {
    if (poll.id !== pollId) return poll;
    if (poll.votedOptionId === optionId) return poll;
    return {
      ...poll,
      votedOptionId: optionId,
      options: poll.options.map((opt) => {
        if (opt.id === optionId) return { ...opt, votes: opt.votes + 1 };
        if (opt.id === poll.votedOptionId) return { ...opt, votes: Math.max(0, opt.votes - 1) };
        return opt;
      }),
    };
  });
  commit({ ...snapshot, polls: nextPolls });
}

export function createInsightPoll(
  articleId: string,
  question: string,
  options: string[],
  source: InsightPollSource = "user",
  createdBy?: string,
) {
  const cleanQ = question.trim();
  const cleanOpts = options.map((o) => o.trim()).filter(Boolean);
  if (!cleanQ || cleanOpts.length < 2) return null;
  const stamp = Date.now();
  const isAdmin = source === "admin";
  const poll: InsightPoll = {
    id: `poll-${stamp}`,
    articleId,
    source,
    question: cleanQ,
    options: cleanOpts.map((label, idx) => ({
      id: `opt-${stamp}-${idx}`,
      label,
      votes: isAdmin ? 0 : idx === 0 ? 1 : 0,
    })),
    votedOptionId: isAdmin ? null : `opt-${stamp}-0`,
    createdBy: createdBy?.trim() || (isAdmin ? "Insights Admin" : "You"),
    createdAt: isAdmin ? "Admin Poll" : "Just now",
  };
  commit({ ...snapshot, polls: [poll, ...snapshot.polls] });
  return poll;
}

export function deleteInsightPoll(pollId: string) {
  commit({
    ...snapshot,
    polls: snapshot.polls.filter((poll) => poll.id !== pollId),
  });
}

export function getAdminPollsForArticle(polls: InsightPoll[], articleId: string): InsightPoll[] {
  const specific = polls.filter(
    (p) => (p.source ?? (p.id === "poll-global-1" ? "admin" : "user")) === "admin" && p.articleId === articleId,
  );
  const global = polls.filter(
    (p) => (p.source ?? (p.id === "poll-global-1" ? "admin" : "user")) === "admin" && p.articleId === "global",
  );
  return [...specific, ...global];
}

export function getUserPollsForArticle(polls: InsightPoll[], articleId: string): InsightPoll[] {
  const specific = polls.filter(
    (p) =>
      p.articleId !== "poll-of-day" &&
      (p.source ?? (p.id === "poll-global-1" ? "admin" : "user")) !== "admin" &&
      p.articleId === articleId,
  );
  const global = polls.filter(
    (p) =>
      p.articleId !== "poll-of-day" &&
      (p.source ?? (p.id === "poll-global-1" ? "admin" : "user")) !== "admin" &&
      p.articleId === "global",
  );
  return [...specific, ...global];
}

export function getPollOfDayItems(polls: InsightPoll[]): InsightPoll[] {
  return polls.filter((p) => p.articleId === "poll-of-day").slice(0, 4);
}

export function addInsightMessage(
  payload: Omit<InsightMessage, "id" | "createdAt" | "likes">,
): InsightMessage {
  const entry: InsightMessage = {
    ...payload,
    id: `msg-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    createdAt: "Just now",
    likes: 0,
  };
  const nextMessages = payload.parentId
    ? [...snapshot.messages, entry]
    : [entry, ...snapshot.messages];
  commit({ ...snapshot, messages: nextMessages });
  return entry;
}

export function toggleInsightMessageLike(messageId: string) {
  const nextMessages = snapshot.messages.map((msg) => {
    if (msg.id !== messageId) return msg;
    const liked = !msg.likedByMe;
    return {
      ...msg,
      likedByMe: liked,
      likes: Math.max(0, msg.likes + (liked ? 1 : -1)),
    };
  });
  commit({ ...snapshot, messages: nextMessages });
}

export function updateInsightMessageText(messageId: string, nextText: string) {
  const clean = nextText.trim();
  if (!clean) return;
  commit({
    ...snapshot,
    messages: snapshot.messages.map((msg) =>
      msg.id === messageId ? { ...msg, text: clean } : msg,
    ),
  });
}

export function deleteInsightMessage(messageId: string) {
  commit({
    ...snapshot,
    messages: snapshot.messages.filter(
      (msg) => msg.id !== messageId && msg.parentId !== messageId,
    ),
  });
}

export function addInsightFeedback(
  articleId: string,
  rating: number,
  tags: string[],
  note: string,
): InsightFeedbackEntry {
  const entry: InsightFeedbackEntry = {
    id: `fb-${Date.now()}`,
    articleId,
    authorName: "You",
    rating: Math.max(1, Math.min(5, rating)),
    tags,
    note: note.trim(),
    createdAt: "Just now",
  };
  commit({ ...snapshot, feedback: [entry, ...snapshot.feedback] });
  return entry;
}

export function addInsightEnquiry(
  payload: Omit<InsightEnquiryEntry, "id" | "createdAt">,
): InsightEnquiryEntry {
  const entry: InsightEnquiryEntry = {
    ...payload,
    id: `enq-${Date.now()}`,
    createdAt: "Just now",
  };
  commit({ ...snapshot, enquiries: [entry, ...snapshot.enquiries] });
  return entry;
}

interface SpeechRecognitionResultLike {
  readonly isFinal: boolean;
  readonly 0: { readonly transcript: string };
}

interface SpeechRecognitionEventLike {
  readonly resultIndex: number;
  readonly results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function useVoiceToText(onTranscriptAppend: (text: string) => void) {
  const [listening, setListening] = useState(false);
  const [interimText, setInterimText] = useState("");
  const [simulated, setSimulated] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const simTimerRef = useRef<number | null>(null);
  const demoIndexRef = useRef(0);
  const appendRef = useRef(onTranscriptAppend);
  appendRef.current = onTranscriptAppend;

  const stop = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        recognitionRef.current = null;
      }
      recognitionRef.current = null;
    }
    if (simTimerRef.current !== null) {
      window.clearInterval(simTimerRef.current);
      simTimerRef.current = null;
    }
    setListening(false);
    setInterimText("");
    setSimulated(false);
  }, []);

  useEffect(() => stop, [stop]);

  const startSimulated = useCallback(() => {
    setSimulated(true);
    setListening(true);
    const sample = DEMO_VOICE_TRANSCRIPTS[demoIndexRef.current % DEMO_VOICE_TRANSCRIPTS.length];
    demoIndexRef.current += 1;
    const words = sample.split(" ");
    let idx = 0;

    simTimerRef.current = window.setInterval(() => {
      idx += 2;
      if (idx >= words.length) {
        if (simTimerRef.current !== null) {
          window.clearInterval(simTimerRef.current);
          simTimerRef.current = null;
        }
        setInterimText("");
        setListening(false);
        setSimulated(false);
        appendRef.current(sample);
        return;
      }
      setInterimText(words.slice(0, idx).join(" "));
    }, 180);
  }, []);

  const toggle = useCallback(() => {
    if (listening) {
      stop();
      return;
    }

    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      startSimulated();
      return;
    }

    try {
      const recognition = new Ctor();
      recognition.lang = "en-IN";
      recognition.continuous = false;
      recognition.interimResults = true;

      let finalBuffer = "";
      recognition.onresult = (event) => {
        let interim = "";
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const chunk = event.results[i][0]?.transcript ?? "";
          if (event.results[i].isFinal) {
            finalBuffer += `${chunk} `;
          } else {
            interim += chunk;
          }
        }
        setInterimText(interim.trim());
        if (finalBuffer.trim()) {
          appendRef.current(finalBuffer.trim());
          finalBuffer = "";
        }
      };

      recognition.onerror = () => {
        recognitionRef.current = null;
        setListening(false);
        setInterimText("");
        startSimulated();
      };

      recognition.onend = () => {
        recognitionRef.current = null;
        setListening(false);
        setInterimText("");
      };

      recognitionRef.current = recognition;
      setSimulated(false);
      setListening(true);
      recognition.start();
    } catch {
      startSimulated();
    }
  }, [listening, startSimulated, stop]);

  return { listening, interimText, simulated, toggle, stop };
}

export interface RecordedVoiceClip {
  audioUrl: string;
  durationSec: number;
  waveform: number[];
  transcript: string;
}

export function useVoiceRecorder() {
  const [recording, setRecording] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [liveBars, setLiveBars] = useState<number[]>(() => buildWaveformBars(3, 14));
  const [clip, setClip] = useState<RecordedVoiceClip | null>(null);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const simCounterRef = useRef(0);

  const clearTimers = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const stopStream = useCallback(() => {
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearTimers();
      stopStream();
    };
  }, [clearTimers, stopStream]);

  const startRecording = useCallback(async () => {
    setClip(null);
    setElapsedSec(0);
    startTimeRef.current = Date.now();
    setRecording(true);

    timerRef.current = window.setInterval(() => {
      const secs = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));
      setElapsedSec(secs);
      setLiveBars(buildWaveformBars(secs + 7, 14));
    }, 350);

    if (
      typeof navigator !== "undefined" &&
      navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia === "function" &&
      typeof MediaRecorder !== "undefined"
    ) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;
        chunksRef.current = [];
        const recorder = new MediaRecorder(stream);
        recorder.ondataavailable = (ev) => {
          if (ev.data.size > 0) chunksRef.current.push(ev.data);
        };
        recorder.start();
        recorderRef.current = recorder;
      } catch {
        recorderRef.current = null;
      }
    }
  }, []);

  const stopRecording = useCallback(
    (customTranscript?: string) => {
      clearTimers();
      const durationSec = Math.max(
        2,
        Math.round((Date.now() - startTimeRef.current) / 1000),
      );
      const seed = ++simCounterRef.current;
      const fallbackTranscript =
        customTranscript?.trim() ||
        DEMO_VOICE_TRANSCRIPTS[(seed - 1) % DEMO_VOICE_TRANSCRIPTS.length];

      const finishWithUrl = (audioUrl: string) => {
        setClip({
          audioUrl,
          durationSec,
          waveform: buildWaveformBars(seed * 13 + durationSec),
          transcript: fallbackTranscript,
        });
        setRecording(false);
        setElapsedSec(0);
      };

      const recorder = recorderRef.current;
      if (recorder && recorder.state !== "inactive") {
        recorder.onstop = () => {
          const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
          stopStream();
          recorderRef.current = null;
          if (blob.size > 0) {
            const reader = new FileReader();
            reader.onloadend = () => {
              if (typeof reader.result === "string") {
                finishWithUrl(reader.result);
              } else {
                finishWithUrl(createPlayableVoiceDataUrl(durationSec, seed));
              }
            };
            reader.readAsDataURL(blob);
          } else {
            finishWithUrl(createPlayableVoiceDataUrl(durationSec, seed));
          }
        };
        recorder.stop();
        return;
      }

      stopStream();
      recorderRef.current = null;
      finishWithUrl(createPlayableVoiceDataUrl(durationSec, seed));
    },
    [clearTimers, stopStream],
  );

  const cancelRecording = useCallback(() => {
    clearTimers();
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.onstop = null;
      recorderRef.current.stop();
    }
    recorderRef.current = null;
    stopStream();
    setRecording(false);
    setElapsedSec(0);
    setClip(null);
  }, [clearTimers, stopStream]);

  const clearClip = useCallback(() => setClip(null), []);

  return {
    recording,
    elapsedSec,
    liveBars,
    clip,
    startRecording,
    stopRecording,
    cancelRecording,
    clearClip,
  };
}
