import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_IMAGES } from '../data/siteContent';
import { EnrollmentPrefill, PageId } from '../types';
import { EditorialImage } from '../components/EditorialImage';

interface EnglishPageProps {
  onNavigate: (page: PageId, prefill?: EnrollmentPrefill) => void;
}

type TopicCategory = 'adults' | 'kids' | 'everyday';

const TOPIC_GROUPS: Record<
  TopicCategory,
  { label: string; intro: string; topics: { title: string; focus: string }[] }
> = {
  adults: {
    label: 'Для взрослых',
    intro: 'Живой современный английский для общения, работы, учёбы и свободных бесед.',
    topics: [
      {
        title: 'First impressions & small talk',
        focus: 'Знакомство, естественные реакции в разговоре и поддержание диалога без неловких пауз.',
      },
      {
        title: 'Work, ideas & collaboration',
        focus: 'Обсуждение проектов, деликатное выражение своего мнения и понятная переписка.',
      },
      {
        title: 'Books, cinema & modern culture',
        focus: 'Обмен впечатлениями, аргументация точки зрения и расширение живого словаря.',
      },
      {
        title: 'Confidence in unplanned moments',
        focus: 'Как переспросить, объяснить мысль другими словами и не теряться в быстрой речи.',
      },
    ],
  },
  kids: {
    label: 'Для детей',
    intro: 'Тёплое и понятное знакомство с языком через игры, истории и диалоги без давления.',
    topics: [
      {
        title: 'My world & favourite things',
        focus: 'Рассказ о себе, семье, увлечениях и любимых занятиях простыми фразами.',
      },
      {
        title: 'Stories & role-play',
        focus: 'Небольшие сценки: в магазине, в гостях, в путешествии — язык через действие.',
      },
      {
        title: 'Everyday questions',
        focus: 'Умение спрашивать, отвечать и понимать короткие аудио и реплики на слух.',
      },
      {
        title: 'Creative vocabulary',
        focus: 'Интерактивные карточки и ассоциации вместо механического заучивания списков.',
      },
    ],
  },
  everyday: {
    label: 'Жизненные ситуации',
    intro: 'Практические сценарии, которые встречаются в поездках и повседневной среде.',
    topics: [
      {
        title: 'Coffee shops, dining & local spots',
        focus: 'Заказ, уточнение деталей и вежливое общение в естественном темпе.',
      },
      {
        title: 'Airports, hotels & getting around',
        focus: 'Ориентация в дороге, заселение, уточнение маршрута и решение бытовых вопросов.',
      },
      {
        title: 'Making plans with friends',
        focus: 'Договорённости о встречах, обсуждение выходных и обмен рекомендациями.',
      },
      {
        title: 'Digital life & media',
        focus: 'Понимание видео, подкастов, статей и живой лексики современной среды.',
      },
    ],
  },
};

const CAPABILITIES = [
  'Понимать естественную английскую речь на слух в повседневных темах',
  'Спокойнее начинать и поддерживать разговор без страха сделать ошибку',
  'Формулировать собственные мысли, а не переводить дословно с русского',
  'Использовать живые выражения для путешествий, учёбы, работы и общения',
  'Постепенно переходить от базовых фраз к более свободным и точным формулировкам',
  'Понимать культурные оттенки вежливости, юмора и повседневного этикета',
];

const LESSON_FLOW = [
  {
    step: '01',
    title: 'Тёплый вход в язык',
    desc: 'Короткий разговор-разминка на знакомые темы помогает переключиться на английский с первых минут.',
  },
  {
    step: '02',
    title: 'Живой контекст вместо сухой теории',
    desc: 'Новые слова и грамматические конструкции появляются внутри реальной ситуации, диалога или короткого фрагмента.',
  },
  {
    step: '03',
    title: 'Разговорная практика',
    desc: 'Основное время уделяется вашей речи: обсуждения, ролевые диалоги и отработка полезных оборотов.',
  },
  {
    step: '04',
    title: 'Бережная обратная связь',
    desc: 'Разбор акцентов, произношения и мягкие рекомендации для лёгкого закрепления между встречами.',
  },
];

export const EnglishPage: React.FC<EnglishPageProps> = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = useState<TopicCategory>('adults');
  const currentTopics = TOPIC_GROUPS[activeCategory];

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm text-[#6F826E]">Направление English · D&amp;D Languages</p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,4.5vw,4rem)] leading-[1.06] font-semibold tracking-tight text-[#2D332B]">
              English for real life
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5F665D] sm:text-lg">
              Английский, который помогает понимать, говорить и чувствовать себя увереннее.
              Без гонки за нереалистичными сроками — в спокойном темпе и с опорой на реальное общение.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  onNavigate('contacts', {
                    language: 'Английский',
                    comment: 'Интересует направление English for real life.',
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
                Пройти интерактивный тест
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              src={BRAND_IMAGES.englishSession}
              alt="Преподаватель и взрослый ученик ведут живой диалог на английском языке"
              aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[400px]"
              className="h-full border border-[#2D332B]/8"
              priority
            />
          </div>
        </div>
      </section>

      {/* Who it is for: Scratch, Kids, Adults */}
      <section className="border-y border-[#2D332B]/10 bg-[#EFEAE0]/60 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm text-[#6F826E]">Для разных этапов и возрастов</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#2D332B] sm:text-4xl">
              Спокойный старт и уверенное продолжение
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-2xl border border-[#2D332B]/10 bg-white p-6">
                <h3 className="font-display text-2xl font-semibold text-[#2D332B]">
                  Обучение с нуля
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5F665D]">
                  Пошаговое знакомство со звучанием, базовыми фразами и логикой языка.
                  С первого урока вы начинаете составлять простые понятные реплики.
                </p>
              </div>
              <div className="rounded-2xl border border-[#2D332B]/10 bg-white p-6">
                <h3 className="font-display text-2xl font-semibold text-[#2D332B]">
                  Занятия для взрослых
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5F665D]">
                  Фокус на живую речь, преодоление языкового барьера и практическое
                  применение английского в работе, поездках и повседневной жизни.
                </p>
              </div>
              <div className="rounded-2xl border border-[#2D332B]/10 bg-white p-6">
                <h3 className="font-display text-2xl font-semibold text-[#2D332B]">
                  Занятия для детей
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5F665D]">
                  Вовлекающий, бережный формат с визуальными карточками, диалогами и
                  играми, который формирует интерес к языку, а не усталость от зубрёжки.
                </p>
              </div>
              <div className="rounded-2xl border border-[#2D332B]/10 bg-white p-6">
                <h3 className="font-display text-2xl font-semibold text-[#2D332B]">
                  Разговорная практика
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5F665D]">
                  Для тех, кто уже учил английский раньше, но хочет активировать словарь,
                  свободнее говорить и лучше воспринимать живую речь на слух.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <EditorialImage
                src={BRAND_IMAGES.kidsLearning}
                alt="Ребёнок увлечённо занимается с преподавателем по карточкам в светлой студии"
                caption="Внимательное и спокойное сопровождение для детей и подростков"
                aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[340px]"
                className="h-full border border-[#2D332B]/8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What you can do with English */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm text-[#6F826E]">Практический ориентир</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#2D332B] sm:text-4xl">
              Что ты сможешь делать с английским
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5F665D]">
              Темп прогресса всегда индивидуален — мы не обещаем «свободный английский за месяц»,
              а шаг за шагом помогаем осваивать реальные навыки общения.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {CAPABILITIES.map((item, idx) => (
              <div
                key={item}
                className="rounded-xl border border-[#2D332B]/10 bg-white p-5"
              >
                <span className="font-display text-lg font-semibold text-[#6F826E] tabular-nums">
                  0{idx + 1}
                </span>
                <p className="mt-2 text-sm leading-relaxed text-[#2D332B]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Example Topics (Interactive filter) */}
      <section className="border-y border-[#2D332B]/10 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm text-[#6F826E]">Реальные темы</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#2D332B] sm:text-4xl">
                Примеры тем занятий
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Категории тем английского"
              className="inline-flex flex-wrap gap-1 rounded-xl bg-[#EFEAE0] p-1"
            >
              {(Object.keys(TOPIC_GROUPS) as TopicCategory[]).map((key) => {
                const active = activeCategory === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(key)}
                    className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-white text-[#2D332B] shadow-xs'
                        : 'text-[#5F665D] hover:text-[#2D332B]'
                    }`}
                  >
                    {TOPIC_GROUPS[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="mt-4 max-w-2xl text-sm text-[#5F665D]">{currentTopics.intro}</p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {currentTopics.topics.map((topic) => (
              <div
                key={topic.title}
                className="rounded-2xl border border-[#2D332B]/10 bg-[#F9F7F3] p-6"
              >
                <h3 className="font-display text-2xl font-semibold text-[#2D332B]">
                  {topic.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5F665D]">
                  {topic.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How learning works & available formats */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-sm text-[#6F826E]">Структура встреч</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#2D332B] sm:text-4xl">
            Как проходит обучение
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {LESSON_FLOW.map((stage) => (
            <div
              key={stage.step}
              className="rounded-2xl border border-[#2D332B]/10 bg-white p-6"
            >
              <span className="font-display text-2xl font-medium text-[#6F826E] tabular-nums">
                {stage.step}.
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold text-[#2D332B]">
                {stage.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5F665D]">
                {stage.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#2D332B]/10 bg-[#EFEAE0]/75 p-8 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <h3 className="font-display text-2xl font-semibold text-[#2D332B]">
              Доступные форматы обучения
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#5F665D]">
              Индивидуальные и групповые занятия, онлайн-формат, очный формат при наличии
              площадки и практика живого общения.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('formats')}
              className="cursor-pointer rounded-xl border border-[#2D332B]/18 bg-white px-5 py-3 text-sm font-medium text-[#2D332B] whitespace-nowrap transition-colors hover:bg-[#F9F7F3]"
            >
              Смотреть форматы
            </button>
            <button
              type="button"
              onClick={() =>
                onNavigate('contacts', {
                  language: 'Английский',
                })
              }
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#6F826E] px-5 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#596B58]"
            >
              <span>Узнать подробнее о занятиях</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
