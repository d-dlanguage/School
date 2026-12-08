import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_IMAGES } from '../data/siteContent';
import { EnrollmentPrefill, PageId } from '../types';
import { EditorialImage } from '../components/EditorialImage';

interface HomePageProps {
  onNavigate: (page: PageId, prefill?: EnrollmentPrefill) => void;
}

const PRINCIPLES = [
  {
    number: '01',
    title: 'Живое общение',
    text: 'С первых занятий язык звучит в диалоге. Мы создаём спокойную атмосферу, где говорить — естественно, а ошибки воспринимаются как шаг к уверенности.',
  },
  {
    number: '02',
    title: 'Практика вместо бесконечной теории',
    text: 'Правила и лексика сразу переходят в речь. Вы пробуете формулировать свои мысли, задавать вопросы и реагировать на живого собеседника.',
  },
  {
    number: '03',
    title: 'Индивидуальный подход',
    text: 'Мы учитываем возраст, темп и личные цели — будь то первые слова ребёнка на английском или спокойное знакомство взрослого с арабским письмом.',
  },
  {
    number: '04',
    title: 'Знакомство с культурой языка',
    text: 'За словами стоят традиции, интонации и образ жизни. Погружение в культурный контекст помогает не просто переводить, а действительно понимать людей.',
  },
];

const FORMATS_OVERVIEW = [
  {
    title: 'Индивидуальные занятия',
    desc: 'Персональный ритм, подбор тем под ваши задачи и максимум разговорной практики.',
  },
  {
    title: 'Групповые занятия',
    desc: 'Живые диалоги в небольшом кругу единомышленников и взаимная поддержка.',
  },
  {
    title: 'Онлайн-обучение',
    desc: 'Удобный формат из любой точки мира с интерактивными материалами и практикой речи.',
  },
  {
    title: 'Очные занятия',
    desc: 'Встречи в учебном пространстве — при наличии соответствующего формата и подтверждённой локации.',
  },
];

const REAL_LIFE_SCENES = [
  {
    title: 'Путешествия',
    detail: 'Свободно ориентироваться в новом городе, заказывать в кафе и узнавать места глазами местных жителей.',
  },
  {
    title: 'Знакомство',
    detail: 'Начинать разговор без неловких пауз, рассказывать о себе и находить друзей из разных стран.',
  },
  {
    title: 'Учёба',
    detail: 'Понимать лекции, читать оригинальные материалы и участвовать в международных проектах.',
  },
  {
    title: 'Работа',
    detail: 'Увереннее вести переписку, созвоны и обсуждать идеи с зарубежными коллегами и партнёрами.',
  },
  {
    title: 'Повседневное общение',
    detail: 'Смотреть фильмы, слушать подкасты, читать заметки и естественно использовать язык каждый день.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const scrollToLanguages = () => {
    const el = document.getElementById('choose-language');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5 text-sm text-[#5F665D]">
              <span className="font-medium tracking-[0.06em] text-[#6F826E]">
                LIVE THE LANGUAGE
              </span>
              <span aria-hidden="true">·</span>
              <span dir="rtl" lang="ar" className="font-arabic text-base text-[#2D332B]">
                مَرْحَبًا
              </span>
              <span aria-hidden="true">·</span>
              <span>Английский и арабский</span>
            </div>

            <h1 className="mt-5 font-display text-[clamp(2.5rem,4.6vw,4.15rem)] leading-[1.06] font-semibold tracking-tight text-[#2D332B]">
              Не учи язык. Живи в нём.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5F665D] sm:text-lg">
              Английский и арабский через живое общение, практику и знакомство с культурой.
              Для детей и взрослых — с первых шагов до уверенного диалога.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToLanguages}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#6F826E] px-6 py-3.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#596B58]"
              >
                <span>Выбрать язык</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#2D332B]/18 bg-white px-6 py-3.5 text-sm font-medium text-[#2D332B] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#EFEAE0]"
              >
                Познакомиться с нами
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              src={BRAND_IMAGES.heroDialogue}
              alt="Живой разговор на иностранном языке за светлым столом с тетрадями и кофе"
              aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[430px]"
              className="h-full border border-[#2D332B]/8"
              priority
            />
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="border-y border-[#2D332B]/10 bg-[#EFEAE0]/60 py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-sm text-[#6F826E]">Философия D&amp;D Languages</p>
              <h2 className="mt-3 font-display text-3xl leading-tight font-semibold text-[#2D332B] sm:text-4xl">
                Язык — это больше, чем слова
              </h2>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-[#5F665D] lg:col-span-7">
              <p className="text-[#2D332B]">
                Язык оживает не в таблице правил, а в момент, когда вы понимаете собеседника,
                делитесь мыслями и чувствуете себя спокойно в новой среде.
              </p>
              <p>
                В D&amp;D Languages мы строим обучение вокруг реальной жизни: язык помогает
                знакомиться с людьми, путешествовать с интересом, открывать другую культуру
                и свободнее выражать себя — без страха допустить ошибку.
              </p>
              <p>
                Важная часть нашей концепции — языковое погружение и регулярная практика речи,
                в том числе общение с преподавателями-носителями языка.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Choose Your Language */}
      <section id="choose-language" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-sm text-[#6F826E]">Два направления</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#2D332B] sm:text-4xl">
            Выбери свой язык
          </h2>
          <p className="mt-3 text-base text-[#5F665D]">
            Две культуры и два разных звучания, объединённые общим подходом к живому общению.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* English Card */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-[#2D332B]/10 bg-white">
            <EditorialImage
              src={BRAND_IMAGES.englishSession}
              alt="Занятие английским языком в спокойной современной обстановке"
              aspectClass="aspect-[4/3]"
              className="rounded-none"
            />
            <div className="flex flex-1 flex-col p-7 sm:p-8">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-3xl font-semibold text-[#2D332B]">
                  English
                </h3>
                <span className="text-xs text-[#5F665D]">Английский язык</span>
              </div>
              <p className="mt-3 text-sm text-[#5F665D]">
                Для детей и взрослых · Для начинающих и продолжающих
              </p>
              <p className="mt-4 flex-1 text-base leading-relaxed text-[#5F665D]">
                Английский для реальных диалогов, учёбы, работы и путешествий. Помогаем
                преодолеть языковой барьер и перевести знания в уверенную речь.
              </p>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onNavigate('english')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#6F826E] px-5 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#596B58]"
                >
                  <span>Изучать английский</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* Arabic Card */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-[#2D332B]/10 bg-white">
            <EditorialImage
              src={BRAND_IMAGES.arabicCulture}
              alt="Арабская каллиграфия в тетради, калам и чашка чая на светлом льне"
              aspectClass="aspect-[4/3]"
              className="rounded-none"
            />
            <div className="flex flex-1 flex-col p-7 sm:p-8">
              <div className="flex items-baseline justify-between gap-4">
                <h3
                  dir="rtl"
                  lang="ar"
                  className="font-arabic text-3xl font-bold text-[#2D332B]"
                >
                  العربية
                </h3>
                <span className="text-xs text-[#5F665D]">Арабский язык</span>
              </div>
              <p className="mt-3 text-sm text-[#5F665D]">
                Для детей и взрослых · Возможность начать с нуля
              </p>
              <p className="mt-4 flex-1 text-base leading-relaxed text-[#5F665D]">
                Бережное знакомство с мелодикой арабской речи, письмом справа налево,
                базовыми фразами и богатым культурным контекстом арабского мира.
              </p>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onNavigate('arabic')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#6F826E] px-5 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#596B58]"
                >
                  <span>Изучать арабский</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* How We Learn */}
      <section className="border-y border-[#2D332B]/10 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm text-[#6F826E]">Принципы обучения</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#2D332B] sm:text-4xl">
              Как мы учимся
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="flex flex-col rounded-2xl border border-[#2D332B]/10 bg-[#F9F7F3] p-6"
              >
                <span className="font-display text-2xl font-medium text-[#6F826E] tabular-nums">
                  {item.number}.
                </span>
                <h3 className="mt-4 font-display text-2xl leading-snug font-semibold text-[#2D332B]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5F665D]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Find Your Format */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm text-[#6F826E]">Комфортный ритм</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#2D332B] sm:text-4xl">
                Найди свой формат
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5F665D]">
                Формат подбирается так, чтобы язык гармонично вписывался в ваш день —
                индивидуально или в группе, дистанционно или очно.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {FORMATS_OVERVIEW.map((format) => (
                  <div
                    key={format.title}
                    className="rounded-xl border border-[#2D332B]/10 bg-white p-5"
                  >
                    <h3 className="font-display text-xl font-semibold text-[#2D332B]">
                      {format.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5F665D]">
                      {format.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigate('formats')}
                className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#6F826E] underline decoration-[#6F826E]/40 underline-offset-4 transition-colors hover:text-[#596B58]"
              >
                <span>Подробнее о форматах и концепции Native Time</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              src={BRAND_IMAGES.onlineWorkspace}
              alt="Светлое рабочее место с ноутбуком, тетрадью и веткой эвкалипта для онлайн-занятий"
              aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[420px]"
              className="h-full border border-[#2D332B]/8"
            />
          </div>
        </div>
      </section>

      {/* Language in Real Life */}
      <section className="border-y border-[#2D332B]/10 bg-[#EFEAE0]/55 py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <EditorialImage
                src={BRAND_IMAGES.realLifeTravel}
                alt="Друзья общаются на открытой террасе с дневником путешествий и кофе"
                aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px]"
                className="h-full border border-[#2D332B]/8"
              />
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-sm text-[#6F826E]">Реальный контекст</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#2D332B] sm:text-4xl">
                Язык в реальной жизни
              </h2>
              <p className="mt-3 text-base text-[#5F665D]">
                На занятиях мы разбираем именно те ситуации, в которых хочется говорить свободно и естественно.
              </p>

              <div className="mt-7 divide-y divide-[#2D332B]/10 border-t border-[#2D332B]/10">
                {REAL_LIFE_SCENES.map((scene) => (
                  <div
                    key={scene.title}
                    className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4"
                  >
                    <h3 className="font-display text-xl font-semibold text-[#2D332B] sm:col-span-4">
                      {scene.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#5F665D] sm:col-span-8">
                      {scene.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Test & Digital Tools Teaser */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#2D332B]/10 bg-white p-8 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-sm text-[#6F826E]">Интерактивная практика</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#2D332B] sm:text-4xl">
                Пройдите короткий интерактивный тест и попробуйте формат
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#5F665D]">
                Ответьте на несколько вопросов по английскому, познакомьтесь с базовыми арабскими
                словами и получите рекомендацию по формату. В том же разделе собрана интерактивная
                среда с поддержкой Wordwall, WordsTool, Online Test Pad, Simpoll, Gamma, Suno и Genially.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('interactive')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#6F826E] px-6 py-3.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#596B58]"
              >
                <span>Открыть тест и интерактив</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Block */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-24">
        <div className="rounded-2xl bg-[#2D332B] px-8 py-14 text-center text-[#F9F7F3] sm:px-12 lg:py-16">
          <p className="text-sm tracking-[0.06em] text-[#C8D3C7]">
            D&amp;D Languages — LIVE THE LANGUAGE
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl leading-tight font-semibold text-[#F9F7F3] sm:text-5xl">
            Твой следующий шаг начинается с одного слова
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-[#D7DDD6]">
            Расскажите, какой язык вам интересен и в каком ритме удобно заниматься — мы поможем
            сориентироваться в направлениях.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('contacts')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#F9F7F3] px-6 py-3.5 text-sm font-medium text-[#2D332B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#EFEAE0]"
            >
              <span>Связаться с нами</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('interactive')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#F9F7F3]/25 px-6 py-3.5 text-sm font-medium text-[#F9F7F3] whitespace-nowrap shrink-0 transition-colors hover:bg-white/10"
            >
              Пройти интерактивный тест
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
