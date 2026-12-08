import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  ExternalLink,
  Link2,
  Pause,
  Play,
  RotateCcw,
  Trash2,
  Volume2,
} from 'lucide-react';
import { EDTECH_PLATFORMS } from '../data/siteContent';
import { PlatformKey } from '../types';

interface EdTechPlatformsHubProps {
  embeds: Partial<Record<PlatformKey, string>>;
  onSaveEmbed: (key: PlatformKey, url: string) => void;
  onRemoveEmbed: (key: PlatformKey) => void;
  onScrollToTest: () => void;
}

// Safely extract an https:// URL from either a plain link or an <iframe src="..."> snippet
function extractSafeHttpsUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  let candidate = trimmed;
  const srcMatch = trimmed.match(/src\s*=\s*["']([^"']+)["']/i);
  if (srcMatch && srcMatch[1]) {
    candidate = srcMatch[1].trim();
  }

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

/* 1. Wordwall Mini-Activity: Match pairs */
const MATCH_ITEMS = [
  { id: '1', left: 'Could I have a coffee?', right: 'Можно мне кофе?', isArabic: false },
  { id: '2', left: 'مَرْحَبًا', right: 'Привет / Добро пожаловать', isArabic: true },
  { id: '3', left: 'Nice to meet you', right: 'Приятно познакомиться', isArabic: false },
  { id: '4', left: 'شُكْرًا', right: 'Спасибо', isArabic: true },
];
const RIGHT_SHUFFLED = [MATCH_ITEMS[2], MATCH_ITEMS[0], MATCH_ITEMS[3], MATCH_ITEMS[1]];

const WordwallDemo: React.FC = () => {
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<string | null>(null);

  const handleRightClick = (rightId: string) => {
    if (!selectedLeft || matchedIds.includes(rightId)) return;
    if (selectedLeft === rightId) {
      setMatchedIds((prev) => [...prev, rightId]);
      setSelectedLeft(null);
      setWrongPair(null);
    } else {
      setWrongPair(rightId);
      setTimeout(() => setWrongPair(null), 700);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5F665D]">
        <span>Выберите фразу слева, затем её перевод справа.</span>
        <div className="flex items-center gap-3">
          <span className="font-medium text-[#6F826E] tabular-nums">
            Найдено пар: {matchedIds.length} / {MATCH_ITEMS.length}
          </span>
          {matchedIds.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setMatchedIds([]);
                setSelectedLeft(null);
              }}
              className="inline-flex cursor-pointer items-center gap-1 text-[#2D332B] hover:text-[#6F826E]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Сбросить</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2.5">
          {MATCH_ITEMS.map((item) => {
            const matched = matchedIds.includes(item.id);
            const active = selectedLeft === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={matched}
                onClick={() => setSelectedLeft(item.id)}
                className={`w-full cursor-pointer rounded-xl border px-4 py-3 text-left transition-colors ${
                  matched
                    ? 'border-[#6F826E]/40 bg-[#E8EEE7] text-[#5F665D] line-through'
                    : active
                      ? 'border-[#6F826E] bg-white text-[#2D332B] ring-1 ring-[#6F826E]'
                      : 'border-[#2D332B]/12 bg-white text-[#2D332B] hover:bg-[#EFEAE0]/50'
                }`}
              >
                <span
                  dir={item.isArabic ? 'rtl' : 'ltr'}
                  lang={item.isArabic ? 'ar' : 'en'}
                  className={item.isArabic ? 'font-arabic text-2xl' : 'text-sm font-medium'}
                >
                  {item.left}
                </span>
              </button>
            );
          })}
        </div>

        <div className="space-y-2.5">
          {RIGHT_SHUFFLED.map((item) => {
            const matched = matchedIds.includes(item.id);
            const isWrong = wrongPair === item.id;
            return (
              <button
                key={item.id}
                type="button"
                disabled={matched}
                onClick={() => handleRightClick(item.id)}
                className={`w-full cursor-pointer rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                  matched
                    ? 'border-[#6F826E]/40 bg-[#E8EEE7] text-[#5F665D]'
                    : isWrong
                      ? 'border-[#9B3D3D] bg-[#F6ECE9] text-[#2D332B]'
                      : 'border-[#2D332B]/12 bg-[#F9F7F3] text-[#2D332B] hover:bg-[#EFEAE0]'
                }`}
              >
                {item.right}
              </button>
            );
          })}
        </div>
      </div>

      {matchedIds.length === MATCH_ITEMS.length && (
        <p className="rounded-xl bg-[#E8EEE7] px-4 py-3 text-sm text-[#2D332B]">
          Отлично! Все пары собраны верно — так в школе работают короткие игровые разминки Wordwall.
        </p>
      )}
    </div>
  );
};

/* 2. WordsTool Mini-Activity: Flip Flashcards */
const FLASHCARDS = [
  {
    front: 'Take your time',
    lang: 'English',
    back: 'Не торопись / Делай в своём темпе',
    example: '«Take your time, there’s no rush at all.»',
    isArabic: false,
  },
  {
    front: 'صَبَاحُ الْخَيْرِ',
    lang: 'العربية · саба̄ху ль-хайр',
    back: 'Доброе утро (буквально «утро добра»)',
    example: 'Ответ на приветствие: «صَبَاحُ النُّورِ» (саба̄ху н-нӯр).',
    isArabic: true,
  },
  {
    front: 'Keep in touch',
    lang: 'English',
    back: 'Оставаться на связи',
    example: '«It was lovely meeting you — let’s keep in touch!»',
    isArabic: false,
  },
  {
    front: 'مَعَ السَّلَامَةِ',
    lang: 'العربية · ма‘а с-саля̄ма',
    back: 'До свидания (буквально «с миром»)',
    example: 'Тёплое прощание после встречи или урока.',
    isArabic: true,
  },
];

const WordsToolDemo: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState<number[]>([]);

  const card = FLASHCARDS[idx];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-[#5F665D]">
        <span>Нажмите на карточку, чтобы перевернуть и увидеть пример употребления.</span>
        <span className="tabular-nums">
          Карточка {idx + 1} / {FLASHCARDS.length} · Изучено: {known.length}
        </span>
      </div>

      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        className="flex min-h-[190px] w-full cursor-pointer flex-col items-center justify-center rounded-2xl border border-[#2D332B]/12 bg-white p-8 text-center transition-colors hover:bg-[#F9F7F3]"
      >
        <span className="text-xs text-[#6F826E]">{card.lang}</span>
        {!flipped ? (
          <>
            <span
              dir={card.isArabic ? 'rtl' : 'ltr'}
              lang={card.isArabic ? 'ar' : 'en'}
              className={`mt-3 font-semibold text-[#2D332B] ${
                card.isArabic ? 'font-arabic text-4xl' : 'font-display text-3xl sm:text-4xl'
              }`}
            >
              {card.front}
            </span>
            <span className="mt-4 text-xs text-[#5F665D]">Нажмите, чтобы открыть перевод</span>
          </>
        ) : (
          <>
            <span className="mt-3 font-display text-2xl font-semibold text-[#2D332B]">
              {card.back}
            </span>
            <span className="mt-3 max-w-md text-sm text-[#5F665D]">{card.example}</span>
          </>
        )}
      </button>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => {
            if (!known.includes(idx)) setKnown([...known, idx]);
            setFlipped(false);
            setIdx((idx + 1) % FLASHCARDS.length);
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#6F826E] px-4 py-2 text-xs font-medium text-white hover:bg-[#596B58]"
        >
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Знаю, следующая</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setFlipped(false);
            setIdx((idx + 1) % FLASHCARDS.length);
          }}
          className="cursor-pointer rounded-xl border border-[#2D332B]/15 bg-white px-4 py-2 text-xs font-medium text-[#2D332B] hover:bg-[#EFEAE0]"
        >
          Переключить карточку
        </button>
      </div>
    </div>
  );
};

/* 3. Simpoll Mini-Activity: Live Poll */
const POLL_OPTIONS = [
  { id: 'travel', label: 'Свободное общение в путешествиях' },
  { id: 'barrier', label: 'Преодоление языкового барьера в разговоре' },
  { id: 'culture', label: 'Знакомство с арабской или англоязычной культурой' },
  { id: 'kids', label: 'Мягкий старт изучения языка для ребёнка' },
];

const SimpollDemo: React.FC = () => {
  const [votes, setVotes] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('dd_simpoll_votes');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return { travel: 0, barrier: 0, culture: 0, kids: 0 };
  });
  const [userChoice, setUserChoice] = useState<string | null>(null);

  const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);

  const handleVote = (id: string) => {
    const next = { ...votes, [id]: (votes[id] ?? 0) + 1 };
    setVotes(next);
    setUserChoice(id);
    try {
      localStorage.setItem('dd_simpoll_votes', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-4">
      <p className="font-display text-2xl font-semibold text-[#2D332B]">
        Мини-опрос: что для вас важнее всего в изучении языка?
      </p>
      <div className="space-y-2.5">
        {POLL_OPTIONS.map((opt) => {
          const count = votes[opt.id] ?? 0;
          const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
          const chosen = userChoice === opt.id;

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleVote(opt.id)}
              className={`relative w-full cursor-pointer overflow-hidden rounded-xl border px-4 py-3.5 text-left transition-colors ${
                chosen
                  ? 'border-[#6F826E] bg-[#E8EEE7]/60'
                  : 'border-[#2D332B]/12 bg-white hover:bg-[#EFEAE0]/50'
              }`}
            >
              {totalVotes > 0 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 bg-[#6F826E]/12 transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              )}
              <div className="relative flex items-center justify-between gap-4 text-sm">
                <span className="font-medium text-[#2D332B]">{opt.label}</span>
                {totalVotes > 0 && (
                  <span className="text-xs font-medium text-[#5F665D] tabular-nums">
                    {pct}% ({count})
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
      <p className="text-xs text-[#5F665D]">
        {totalVotes === 0
          ? 'Выберите вариант, чтобы увидеть локальный результат демонстрационного опроса.'
          : `Голосов в этой сессии браузера: ${totalVotes}. Вы также можете подключить реальный опрос Simpoll через iframe ниже.`}
      </p>
    </div>
  );
};

/* 4. Gamma Mini-Activity: Interactive Slide Deck */
const GAMMA_SLIDES = [
  {
    index: '01 / 04',
    title: 'D&D Languages — LIVE THE LANGUAGE',
    body: 'Концепция современной языковой школы, где английский и арабский изучаются через живой диалог, спокойный темп и уважение к культуре.',
  },
  {
    index: '02 / 04',
    title: 'Два языка — одна философия',
    body: 'English for real life для свободного общения в мире и бережный вход в العربية с алфавитом, огласовками и живыми приветствиями.',
  },
  {
    index: '03 / 04',
    title: 'Концепция Native Time (45 + 15)',
    body: 'Идея формата, в котором 45 минут системной работы с преподавателем завершаются 15 минутами естественного разговора с носителем.',
  },
  {
    index: '04 / 04',
    title: 'Цифровая среда поддержки',
    body: 'Использование Wordwall, WordsTool, Online Test Pad, Simpoll, Gamma, Suno и Genially делает практику между встречами живой и разнообразной.',
  },
];

const GammaDemo: React.FC = () => {
  const [slideIdx, setSlideIdx] = useState(0);
  const slide = GAMMA_SLIDES[slideIdx];

  return (
    <div className="space-y-4">
      <div className="flex min-h-[200px] flex-col justify-between rounded-2xl border border-[#2D332B]/12 bg-[#2D332B] p-7 text-[#F9F7F3] sm:p-8">
        <span className="text-xs tracking-[0.06em] text-[#C8D3C7] tabular-nums">
          Слайд {slide.index} · Презентация концепции
        </span>
        <div className="my-5">
          <h3 className="font-display text-3xl font-semibold text-[#F9F7F3]">
            {slide.title}
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#D7DDD6]">
            {slide.body}
          </p>
        </div>
        <div className="flex items-center justify-between pt-2">
          <div className="flex gap-1.5">
            {GAMMA_SLIDES.map((s, i) => (
              <button
                key={s.index}
                type="button"
                aria-label={`Слайд ${i + 1}`}
                onClick={() => setSlideIdx(i)}
                className={`h-1.5 cursor-pointer rounded-full transition-all ${
                  i === slideIdx ? 'w-7 bg-[#F9F7F3]' : 'w-2.5 bg-[#F9F7F3]/35'
                }`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() =>
                setSlideIdx((slideIdx - 1 + GAMMA_SLIDES.length) % GAMMA_SLIDES.length)
              }
              className="cursor-pointer rounded-lg border border-white/20 px-3 py-1.5 text-xs text-white hover:bg-white/10"
            >
              Назад
            </button>
            <button
              type="button"
              onClick={() => setSlideIdx((slideIdx + 1) % GAMMA_SLIDES.length)}
              className="cursor-pointer rounded-lg bg-[#6F826E] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#596B58]"
            >
              Далее
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 5. Suno Mini-Activity: Calm Web Audio Study Soundscape + Phrase Rhythm */
const SUNO_TRACKS = [
  {
    id: 'calm',
    title: 'Спокойный фокус · Утренний аккорд',
    desc: 'Мягкий синтезированный фон для чтения арабской каллиграфии и повторения карточек.',
    freqs: [220, 277.18, 329.63, 440],
    phrase: 'Live the language. Take your time and speak naturally.',
    lang: 'en-US',
  },
  {
    id: 'rhythm',
    title: 'Ритм приветствий · English & العربية',
    desc: 'Тёплое звуковое сопровождение и прослушивание ключевой фразы.',
    freqs: [196, 246.94, 293.66, 392],
    phrase: 'Good morning! Welcome to D and D Languages.',
    lang: 'en-GB',
  },
];

const SunoDemo: React.FC = () => {
  const [activeTrack, setActiveTrack] = useState(SUNO_TRACKS[0]);
  const [playing, setPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<OscillatorNode[]>([]);

  const stopSound = () => {
    nodesRef.current.forEach((osc) => {
      try {
        osc.stop();
      } catch {
        // ignore
      }
    });
    nodesRef.current = [];
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setPlaying(false);
  };

  useEffect(() => {
    return () => {
      stopSound();
    };
  }, []);

  const togglePlay = () => {
    if (playing) {
      stopSound();
      return;
    }
    try {
      const AudioContextCtor =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioContextCtor();
      audioCtxRef.current = ctx;

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 0.8);
      master.connect(ctx.destination);

      const oscs = activeTrack.freqs.map((freq) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.connect(master);
        osc.start();
        return osc;
      });
      nodesRef.current = oscs;
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  const speakPhrase = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(activeTrack.phrase);
      u.lang = activeTrack.lang;
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {SUNO_TRACKS.map((track) => {
          const active = track.id === activeTrack.id;
          return (
            <button
              key={track.id}
              type="button"
              onClick={() => {
                stopSound();
                setActiveTrack(track);
              }}
              className={`cursor-pointer rounded-xl border p-4 text-left transition-colors ${
                active
                  ? 'border-[#6F826E] bg-[#E8EEE7]/70'
                  : 'border-[#2D332B]/12 bg-white hover:bg-[#EFEAE0]/50'
              }`}
            >
              <p className="text-sm font-semibold text-[#2D332B]">{track.title}</p>
              <p className="mt-1 text-xs text-[#5F665D]">{track.desc}</p>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#2D332B]/12 bg-white p-5">
        <div>
          <p className="text-xs text-[#6F826E]">Демо-плеер аудио-атмосферы</p>
          <p className="mt-0.5 text-sm font-medium text-[#2D332B]">{activeTrack.title}</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={togglePlay}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#6F826E] px-4 py-2 text-xs font-medium text-white hover:bg-[#596B58]"
          >
            {playing ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Остановить фон</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Включить фоновый звук</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={speakPhrase}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#2D332B]/15 px-4 py-2 text-xs font-medium text-[#2D332B] hover:bg-[#EFEAE0]"
          >
            <Volume2 className="h-3.5 w-3.5 text-[#6F826E]" aria-hidden="true" />
            <span>Озвучить фразу</span>
          </button>
        </div>
      </div>
    </div>
  );
};

/* 6. Genially Mini-Activity: Interactive Dialogue Scene */
const GENIALLY_POINTS = [
  {
    id: 'greet',
    label: '1. Приветствие',
    en: '«Hi! Lovely to meet you.»',
    ar: 'مَرْحَبًا، تَشَرَّفْنَا',
    arTranslit: 'мархабан, ташаррафна̄',
    tip: 'Тёплая улыбка и простое приветствие сразу снимают напряжение в начале диалога.',
  },
  {
    id: 'order',
    label: '2. Заказ в кафе',
    en: '«Could I have a mint tea, please?»',
    ar: 'شَاي بِالنَّعْنَاعِ مِنْ فَضْلِكَ',
    arTranslit: 'ша̄й би-н-на‘на̄‘ мин фадлика',
    tip: 'Мятный чай — частая часть арабского гостеприимства и отличный повод попрактиковать вежливую просьбу.',
  },
  {
    id: 'goodbye',
    label: '3. Тёплое прощание',
    en: '«Thank you so much! See you soon.»',
    ar: 'شُكْرًا جَزِيلًا، مَعَ السَّلَامَةِ',
    arTranslit: 'шукран джазӣлян, ма‘а с-саля̄ма',
    tip: 'Сочетание благодарности и доброго пожелания завершает беседу естественно в обеих культурах.',
  },
];

const GeniallyDemo: React.FC = () => {
  const [pointId, setPointId] = useState(GENIALLY_POINTS[0].id);
  const current = GENIALLY_POINTS.find((p) => p.id === pointId) ?? GENIALLY_POINTS[0];

  return (
    <div className="space-y-4">
      <p className="text-xs text-[#5F665D]">
        Интерактивный сценарий «Встреча в кофейне»: нажимайте на точки диалога, чтобы сравнить
        живые реплики на английском и арабском.
      </p>

      <div className="flex flex-wrap gap-2">
        {GENIALLY_POINTS.map((pt) => {
          const active = pt.id === current.id;
          return (
            <button
              key={pt.id}
              type="button"
              onClick={() => setPointId(pt.id)}
              className={`cursor-pointer rounded-xl border px-4 py-2 text-xs font-medium transition-colors ${
                active
                  ? 'border-[#6F826E] bg-[#6F826E] text-white'
                  : 'border-[#2D332B]/15 bg-white text-[#2D332B] hover:bg-[#EFEAE0]'
              }`}
            >
              {pt.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#2D332B]/12 bg-white p-6 sm:grid-cols-2">
        <div className="rounded-xl bg-[#F9F7F3] p-5">
          <span className="text-xs text-[#6F826E]">English</span>
          <p className="mt-2 font-display text-2xl font-semibold text-[#2D332B]">
            {current.en}
          </p>
        </div>
        <div className="rounded-xl bg-[#F9F7F3] p-5 text-right">
          <span className="text-xs text-[#6F826E]">العربية</span>
          <p dir="rtl" lang="ar" className="mt-2 font-arabic text-2xl font-bold text-[#2D332B]">
            {current.ar}
          </p>
          <p className="mt-1 text-xs text-[#5F665D]">{current.arTranslit}</p>
        </div>
        <p className="text-xs leading-relaxed text-[#5F665D] sm:col-span-2">
          <strong className="font-semibold text-[#2D332B]">Культурная заметка: </strong>
          {current.tip}
        </p>
      </div>
    </div>
  );
};

export const EdTechPlatformsHub: React.FC<EdTechPlatformsHubProps> = ({
  embeds,
  onSaveEmbed,
  onRemoveEmbed,
  onScrollToTest,
}) => {
  const [activeKey, setActiveKey] = useState<PlatformKey>('wordwall');
  const [showEmbedEditor, setShowEmbedEditor] = useState(false);
  const [embedInput, setEmbedInput] = useState('');
  const [embedError, setEmbedError] = useState<string | null>(null);
  const [showFoGuide, setShowFoGuide] = useState(false);
  const [copiedFoCode, setCopiedFoCode] = useState(false);

  const activePlatform =
    EDTECH_PLATFORMS.find((p) => p.key === activeKey) ?? EDTECH_PLATFORMS[0];
  const savedUrl = embeds[activeKey] ?? '';

  const handleOpenEditor = () => {
    setEmbedInput(savedUrl);
    setEmbedError(null);
    setShowEmbedEditor((prev) => !prev);
  };

  const handleSave = () => {
    const safeUrl = extractSafeHttpsUrl(embedInput);
    if (!safeUrl) {
      setEmbedError(
        'Укажите корректную https:// ссылку или вставьте целиком тег <iframe src="https://...">.'
      );
      return;
    }
    onSaveEmbed(activeKey, safeUrl);
    setShowEmbedEditor(false);
    setEmbedError(null);
  };

  const foEmbedSnippet = `<!-- Блок интерактивного сайта и теста D&D Languages для вставки в HTML-блок fo.ru -->
<div style="max-width: 1120px; margin: 0 auto; border-radius: 16px; overflow: hidden; border: 1px solid rgba(45,51,43,0.12);">
  <iframe
    src="${typeof window !== 'undefined' ? window.location.origin : 'https://your-dd-languages-url'}#interactive"
    title="Интерактивный тест и материалы D&D Languages"
    width="100%"
    height="760"
    style="border: 0; display: block; background: #F9F7F3;"
    loading="lazy"
    allow="fullscreen"
  ></iframe>
</div>`;

  const handleCopyFo = async () => {
    try {
      await navigator.clipboard.writeText(foEmbedSnippet);
      setCopiedFoCode(true);
      setTimeout(() => setCopiedFoCode(false), 2500);
    } catch {
      setCopiedFoCode(false);
    }
  };

  const renderBuiltInDemo = () => {
    switch (activeKey) {
      case 'wordwall':
        return <WordwallDemo />;
      case 'wordstool':
        return <WordsToolDemo />;
      case 'onlinetestpad':
        return (
          <div className="space-y-4 rounded-2xl border border-[#2D332B]/12 bg-white p-6">
            <h3 className="font-display text-2xl font-semibold text-[#2D332B]">
              Встроенный тест D&amp;D Languages + слот Online Test Pad
            </h3>
            <p className="text-sm leading-relaxed text-[#5F665D]">
              В верхней части этой страницы уже работает наш полноценный интерактивный тест по
              английскому, основам арабского и подбору формата. Если вы подготовили
              дополнительный тест в <strong>Online Test Pad</strong>, нажмите «Подключить
              ссылку / iframe» справа — он сразу отобразится прямо в этом окне.
            </p>
            <button
              type="button"
              onClick={onScrollToTest}
              className="cursor-pointer rounded-xl bg-[#6F826E] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#596B58]"
            >
              Перейти к встроенному тесту выше
            </button>
          </div>
        );
      case 'simpoll':
        return <SimpollDemo />;
      case 'gamma':
        return <GammaDemo />;
      case 'suno':
        return <SunoDemo />;
      case 'genially':
        return <GeniallyDemo />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Platform Selector Tabs */}
      <div
        role="tablist"
        aria-label="Образовательные платформы D&D Languages"
        className="flex flex-wrap gap-2"
      >
        {EDTECH_PLATFORMS.map((platform) => {
          const isActive = platform.key === activeKey;
          const hasCustomEmbed = Boolean(embeds[platform.key]);
          return (
            <button
              key={platform.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveKey(platform.key);
                setShowEmbedEditor(false);
                setEmbedError(null);
              }}
              className={`cursor-pointer rounded-xl border px-4 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'border-[#6F826E] bg-[#6F826E] text-white'
                  : 'border-[#2D332B]/14 bg-white text-[#2D332B] hover:bg-[#EFEAE0]'
              }`}
            >
              {platform.name}
              {hasCustomEmbed && (
                <span className="ml-1.5 text-xs opacity-80">· подключено</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Platform Stage */}
      <div className="rounded-2xl border border-[#2D332B]/12 bg-[#EFEAE0]/60 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#2D332B]/10 pb-5 sm:flex-row sm:items-start">
          <div>
            <p className="text-xs font-medium text-[#6F826E]">{activePlatform.role}</p>
            <h3 className="mt-1 font-display text-3xl font-semibold text-[#2D332B]">
              {activePlatform.name}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5F665D]">
              {activePlatform.shortDesc}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleOpenEditor}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#2D332B]/18 bg-white px-4 py-2 text-xs font-medium text-[#2D332B] whitespace-nowrap transition-colors hover:bg-[#F9F7F3]"
            >
              <Link2 className="h-3.5 w-3.5 text-[#6F826E]" aria-hidden="true" />
              <span>{savedUrl ? 'Изменить iframe / ссылку' : 'Подключить ссылку / iframe'}</span>
            </button>
            {savedUrl && (
              <button
                type="button"
                onClick={() => onRemoveEmbed(activeKey)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#2D332B]/15 bg-white px-3 py-2 text-xs text-[#5F665D] transition-colors hover:text-[#9B3D3D]"
                title="Вернуться к встроенному интерактиву"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Убрать</span>
              </button>
            )}
          </div>
        </div>

        {/* Embed Configuration Drawer */}
        {showEmbedEditor && (
          <div className="mt-5 rounded-xl border border-[#2D332B]/12 bg-white p-5">
            <p className="text-xs leading-relaxed text-[#5F665D]">
              {activePlatform.howToEmbed}
            </p>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={embedInput}
                onChange={(e) => {
                  setEmbedInput(e.target.value);
                  setEmbedError(null);
                }}
                placeholder={activePlatform.sampleUrlHint}
                className="flex-1 rounded-xl border border-[#2D332B]/15 bg-[#F9F7F3] px-4 py-2.5 text-sm text-[#2D332B]"
              />
              <button
                type="button"
                onClick={handleSave}
                className="cursor-pointer rounded-xl bg-[#6F826E] px-5 py-2.5 text-xs font-medium text-white whitespace-nowrap hover:bg-[#596B58]"
              >
                Сохранить в слот
              </button>
            </div>
            {embedError && <p className="mt-2 text-xs text-[#9B3D3D]">{embedError}</p>}
          </div>
        )}

        {/* Content: Either user's live iframe embed or built-in interactive demo */}
        <div className="mt-6">
          {savedUrl ? (
            <div className="space-y-3">
              <div className="overflow-hidden rounded-2xl border border-[#2D332B]/12 bg-white">
                <iframe
                  src={savedUrl}
                  title={`${activePlatform.name} — встроенный материал D&D Languages`}
                  className="h-[460px] w-full border-0"
                  loading="lazy"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-presentation"
                  allowFullScreen
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5F665D]">
                <span>Отображается ваша подключённая ссылка {activePlatform.name}.</span>
                <a
                  href={savedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#6F826E] hover:underline"
                >
                  <span>Открыть в новой вкладке</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          ) : (
            renderBuiltInDemo()
          )}
        </div>
      </div>

      {/* fo.ru HTML embed helper */}
      <div className="rounded-2xl border border-[#2D332B]/10 bg-white p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-[#2D332B]">
              Вставка на конструктор fo.ru
            </p>
            <p className="mt-1 text-xs text-[#5F665D]">
              Если вы переносите интерактивный тест на сайт fo.ru, используйте готовый HTML-фрагмент
              для блока «HTML-код».
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowFoGuide((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-1.5 self-start rounded-xl border border-[#2D332B]/15 px-4 py-2 text-xs font-medium text-[#2D332B] whitespace-nowrap transition-colors hover:bg-[#EFEAE0]"
          >
            <Code2 className="h-3.5 w-3.5 text-[#6F826E]" aria-hidden="true" />
            <span>{showFoGuide ? 'Скрыть код' : 'Показать HTML-код для fo.ru'}</span>
          </button>
        </div>

        {showFoGuide && (
          <div className="mt-5 space-y-3 border-t border-[#2D332B]/10 pt-5">
            <pre className="overflow-x-auto rounded-xl bg-[#F9F7F3] p-4 font-mono text-xs leading-relaxed text-[#2D332B]">
              <code>{foEmbedSnippet}</code>
            </pre>
            <button
              type="button"
              onClick={handleCopyFo}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#6F826E] px-4 py-2 text-xs font-medium text-white hover:bg-[#596B58]"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copiedFoCode ? 'HTML-код скопирован' : 'Скопировать HTML-код'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
