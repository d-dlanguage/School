import React, { useState } from 'react';
import { ArrowRight, Volume2 } from 'lucide-react';
import { ARABIC_VOCABULARY, BRAND_IMAGES } from '../data/siteContent';
import { EnrollmentPrefill, PageId } from '../types';
import { EditorialImage } from '../components/EditorialImage';

interface ArabicPageProps {
  onNavigate: (page: PageId, prefill?: EnrollmentPrefill) => void;
}

const ARABIC_PILLARS = [
  {
    number: '01',
    title: 'Арабский для начинающих',
    desc: 'Программа выстроена так, чтобы даже человек без опыта изучения восточных языков чувствовал себя спокойно и уверенно с первого занятия.',
  },
  {
    number: '02',
    title: 'Знакомство с алфавитом',
    desc: 'Постепенно осваиваем буквы, их соединение в словах и непривычное на первый взгляд письмо справа налево — логично и наглядно.',
  },
  {
    number: '03',
    title: 'Чтение и произношение',
    desc: 'Учимся слышать особенности звучания, читать слова с огласовками (харакатами) и мягко ставить естественную интонацию.',
  },
  {
    number: '04',
    title: 'Базовая лексика',
    desc: 'Осваиваем живые повседневные слова и выражения, которые сразу можно использовать в приветствии, знакомстве и простых вопросах.',
  },
  {
    number: '05',
    title: 'Повседневное общение',
    desc: 'Отрабатываем короткие естественные диалоги: как поздороваться, поблагодарить, представиться и поддержать вежливую беседу.',
  },
  {
    number: '06',
    title: 'Культурный контекст',
    desc: 'Знакомимся с этикетом приветствий, традициями гостеприимства, эстетикой каллиграфии и многообразием арабского мира.',
  },
];

export const ArabicPage: React.FC<ArabicPageProps> = ({ onNavigate }) => {
  const [selectedWordId, setSelectedWordId] = useState<string>(ARABIC_VOCABULARY[0].id);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);

  const selectedWord =
    ARABIC_VOCABULARY.find((w) => w.id === selectedWordId) ?? ARABIC_VOCABULARY[0];

  const handleSpeakArabic = (text: string) => {
    setSpeechNotice(null);
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSpeechNotice('Озвучка недоступна в этом браузере — ориентируйтесь на транслитерацию.');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ar-SA';
      utterance.rate = 0.85;
      const voices = window.speechSynthesis.getVoices();
      const arabicVoice = voices.find((v) => v.lang.toLowerCase().startsWith('ar'));
      if (arabicVoice) {
        utterance.voice = arabicVoice;
      } else {
        setSpeechNotice(
          'В системе не найден встроенный арабский голос — ориентируйтесь на точную транслитерацию рядом со словом.'
        );
      }
      window.speechSynthesis.speak(utterance);
    } catch {
      setSpeechNotice('Не удалось воспроизвести озвучку — используйте транслитерацию.');
    }
  };

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="flex items-center gap-3 text-sm text-[#6F826E]">
              <span>Направление العربية</span>
              <span aria-hidden="true">·</span>
              <span dir="rtl" lang="ar" className="font-arabic text-base text-[#2D332B]">
                أَهْلًا وَسَهْلًا
              </span>
            </div>

            <h1 className="mt-4 font-display text-[clamp(2.5rem,4.5vw,4rem)] leading-[1.06] font-semibold tracking-tight text-[#2D332B]">
              Открой для себя арабский
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5F665D] sm:text-lg">
              Познакомься с новым языком, его звучанием, письменностью и культурой.
              Мы делаем первые шаги в арабском понятными, спокойными и вдохновляющими.
            </p>

            {/* Subtle decorative Arabic calligraphy line */}
            <div className="mt-7 flex items-center gap-4 border-y border-[#2D332B]/10 py-4">
              <div
                dir="rtl"
                lang="ar"
                className="font-arabic text-2xl text-[#6F826E] sm:text-3xl"
              >
                اللُّغَةُ جِسْرٌ بَيْنَ الثَّقَافَاتِ
              </div>
              <div className="text-xs leading-snug text-[#5F665D]">
                «Язык — это мост между культурами»
                <br />
                Чтение справа налево
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  onNavigate('contacts', {
                    language: 'Арабский',
                    comment: 'Интересует изучение арабского языка.',
                  })
                }
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#6F826E] px-6 py-3.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#596B58]"
              >
                <span>Узнать подробнее о занятиях</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('interactive')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#2D332B]/18 bg-white px-5 py-3.5 text-sm font-medium text-[#2D332B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#EFEAE0]"
              >
                Попробовать мини-тест
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              src={BRAND_IMAGES.arabicCulture}
              alt="Тетрадь с арабской каллиграфией, тростниковый калам и чашка чая"
              aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[420px]"
              className="h-full border border-[#2D332B]/8"
              priority
            />
          </div>
        </div>
      </section>

      {/* What we explore in Arabic */}
      <section className="border-y border-[#2D332B]/10 bg-[#EFEAE0]/60 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm text-[#6F826E]">Последовательное погружение</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#2D332B] sm:text-4xl">
              Как устроено знакомство с арабским
            </h2>
            <p className="mt-3 text-base text-[#5F665D]">
              Арабский часто кажется сложным только до первого понятного объяснения. Мы
              двигаемся бережно — от букв и звуков к живым фразам.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ARABIC_PILLARS.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-[#2D332B]/10 bg-white p-6"
              >
                <span className="font-display text-2xl font-medium text-[#6F826E] tabular-nums">
                  {item.number}.
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-[#2D332B]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5F665D]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Arabic Words with Harakat */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-sm text-[#6F826E]">Словарь первых фраз</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#2D332B] sm:text-4xl">
            Примеры арабских слов с огласовками
          </h2>
          <p className="mt-3 text-base text-[#5F665D]">
            Выберите любое слово, чтобы увидеть его написание справа налево с огласовками
            (харакатами), транслитерацию, перевод и культурный контекст.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-7 lg:grid-cols-2">
            {ARABIC_VOCABULARY.map((word) => {
              const active = word.id === selectedWord.id;
              return (
                <button
                  key={word.id}
                  type="button"
                  onClick={() => {
                    setSelectedWordId(word.id);
                    setSpeechNotice(null);
                  }}
                  className={`flex cursor-pointer flex-col items-end justify-between rounded-2xl border p-5 text-right transition-colors duration-150 ${
                    active
                      ? 'border-[#6F826E] bg-[#E8EEE7]/65'
                      : 'border-[#2D332B]/10 bg-white hover:bg-[#EFEAE0]/60'
                  }`}
                >
                  <span
                    dir="rtl"
                    lang="ar"
                    className="font-arabic text-2xl font-bold text-[#2D332B] sm:text-3xl"
                  >
                    {word.arabic}
                  </span>
                  <div className="mt-3 w-full text-left">
                    <div className="text-sm font-medium text-[#2D332B]">
                      {word.translation}
                    </div>
                    <div className="mt-0.5 text-xs text-[#5F665D]">
                      {word.transliteration}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Word Editorial Spotlight */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#2D332B]/12 bg-white p-7 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-[#2D332B]/10 pb-4">
                <span className="text-xs text-[#5F665D]">
                  Письмо справа налево · с огласовками
                </span>
                <button
                  type="button"
                  onClick={() => handleSpeakArabic(selectedWord.arabic)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#2D332B]/15 px-3 py-1.5 text-xs font-medium text-[#2D332B] transition-colors hover:bg-[#EFEAE0]"
                >
                  <Volume2 className="h-3.5 w-3.5 text-[#6F826E]" aria-hidden="true" />
                  <span>Озвучить</span>
                </button>
              </div>

              <div className="py-8 text-center">
                <div
                  dir="rtl"
                  lang="ar"
                  className="font-arabic text-5xl font-bold text-[#2D332B] sm:text-6xl"
                >
                  {selectedWord.arabic}
                </div>
                <p className="mt-4 text-base font-medium text-[#6F826E]">
                  [{selectedWord.transliteration}]
                </p>
                <p className="mt-1 font-display text-2xl font-semibold text-[#2D332B]">
                  {selectedWord.translation}
                </p>
              </div>

              <div className="space-y-3 border-t border-[#2D332B]/10 pt-5 text-sm leading-relaxed text-[#5F665D]">
                <p>
                  <strong className="font-medium text-[#2D332B]">Когда используется: </strong>
                  {selectedWord.context}
                </p>
                <p>
                  <strong className="font-medium text-[#2D332B]">Заметка о смысле: </strong>
                  {selectedWord.literalNote}
                </p>
              </div>

              {speechNotice && (
                <p className="mt-4 rounded-xl bg-[#EFEAE0]/80 px-4 py-3 text-xs text-[#5F665D]">
                  {speechNotice}
                </p>
              )}
            </div>

            <div className="mt-8 border-t border-[#2D332B]/10 pt-5">
              <p className="text-xs leading-relaxed text-[#5F665D]">
                Огласовки (харакаты) — небольшие значки над и под буквами — подсказывают
                начинающим краткие гласные звуки и помогают читать слова уверенно.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Invitation */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#2D332B]/10 bg-[#EFEAE0]/75 p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold text-[#2D332B]">
              Хотите попробовать арабский с нуля?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5F665D]">
              Занятия подходят как взрослым, так и детям. Вы можете начать с алфавита,
              произношения и первых живых диалогов.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onNavigate('contacts', {
                language: 'Арабский',
              })
            }
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#6F826E] px-6 py-3.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#596B58]"
          >
            <span>Узнать подробнее о занятиях</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
};
