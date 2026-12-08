import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_IMAGES } from '../data/siteContent';
import { EnrollmentPrefill, PageId } from '../types';
import { EditorialImage } from '../components/EditorialImage';

interface FormatsPageProps {
  onNavigate: (page: PageId, prefill?: EnrollmentPrefill) => void;
}

const CORE_FORMATS = [
  {
    number: '01',
    title: 'Индивидуальные занятия',
    meta: 'Персональный темп · Личные цели',
    desc: 'Внимание полностью сосредоточено на ваших задачах, уровне и комфортном темпе. Программа гибко подстраивается под интересы, возраст и конкретные ситуации общения.',
    formatValue: 'Индивидуальные занятия',
  },
  {
    number: '02',
    title: 'Групповые занятия',
    meta: 'Живые диалоги · Взаимодействие',
    desc: 'Совместная практика, ролевые ситуации и обмен мнениями в доброжелательной среде. Общение в группе помогает быстрее привыкнуть к разным голосам и интонациям.',
    formatValue: 'Групповые занятия',
  },
  {
    number: '03',
    title: 'Онлайн-занятия',
    meta: 'Дистанционно · Интерактивные материалы',
    desc: 'Возможность заниматься из дома, в поездке или между парами без привязки к локации. Используются современные интерактивные доски, карточки и аудио-материалы.',
    formatValue: 'Онлайн-занятия',
  },
  {
    number: '04',
    title: 'Очные занятия',
    meta: 'При наличии формата и локации',
    desc: 'Личные встречи в спокойном учебном пространстве для тех, кому важен живой контакт в аудитории. Доступность очного формата зависит от подтверждённой площадки.',
    formatValue: 'Очные занятия (при доступности)',
  },
  {
    number: '05',
    title: 'Практика с носителем языка',
    meta: 'Естественная речь · Преодоление барьера',
    desc: 'Разговорные сессии, которые помогают привыкнуть к реальному темпу речи, живым выражениям и культурным оттенкам общения на английском или арабском.',
    formatValue: 'Концепция Native Time',
  },
];

export const FormatsPage: React.FC<FormatsPageProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* Header */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm text-[#6F826E]">Форматы обучения · D&amp;D Languages</p>
            <h1 className="mt-4 font-display text-[clamp(2.4rem,4.4vw,3.9rem)] leading-[1.08] font-semibold tracking-tight text-[#2D332B]">
              Обучение в ритме, который подходит именно вам
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5F665D]">
              В концепции D&amp;D Languages предусмотрены разные способы взаимодействия —
              от индивидуальной работы до разговорной практики. Расписание, стоимость и
              конкретные площадки уточняются на этапе запуска школы.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('interactive')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#6F826E] px-6 py-3.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#596B58]"
              >
                <span>Подобрать формат в тесте</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contacts')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#2D332B]/18 bg-white px-5 py-3.5 text-sm font-medium text-[#2D332B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#EFEAE0]"
              >
                Задать вопрос
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              src={BRAND_IMAGES.onlineWorkspace}
              alt="Спокойное учебное пространство с ноутбуком и тетрадью для занятий"
              aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px]"
              className="h-full border border-[#2D332B]/8"
              priority
            />
          </div>
        </div>
      </section>

      {/* Formats Grid */}
      <section className="border-y border-[#2D332B]/10 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm text-[#6F826E]">Варианты занятий</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#2D332B] sm:text-4xl">
              Основные форматы школы
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CORE_FORMATS.map((item) => (
              <article
                key={item.number}
                className="flex flex-col justify-between rounded-2xl border border-[#2D332B]/10 bg-[#F9F7F3] p-7"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-2xl font-medium text-[#6F826E] tabular-nums">
                      {item.number}.
                    </span>
                    <span className="text-xs text-[#5F665D]">{item.meta}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-[#2D332B]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5F665D]">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#2D332B]/10 pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('contacts', {
                        format: item.formatValue,
                      })
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#6F826E] transition-colors hover:text-[#596B58]"
                  >
                    <span>Уточнить этот формат</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Native Time Concept Feature */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="rounded-2xl border border-[#2D332B]/12 bg-[#EFEAE0]/80 p-8 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm text-[#6F826E]">
                Авторская идея · Формат концепции проекта
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-[#2D332B] sm:text-5xl">
                Native Time
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#2D332B]">
                Модель комбинированного занятия: <strong>45 минут</strong> структурированной
                работы с преподавателем и <strong>15 минут</strong> живого свободного общения
                с носителем языка.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#5F665D]">
                Такая связка позволяет сразу перенести разобранные выражения в естественный
                диалог, услышать живую интонацию и постепенно снять напряжение перед общением
                с носителями.
              </p>

              {/* Honest concept notice */}
              <div className="mt-6 rounded-xl border border-[#2D332B]/12 bg-white/80 p-4 text-xs leading-relaxed text-[#5F665D]">
                <strong className="font-semibold text-[#2D332B]">Статус формата: </strong>
                Native Time представлен как ключевая часть образовательной концепции проекта
                D&amp;D Languages. Детали запуска, доступность носителей и график будут
                подтверждены после официального открытия набора.
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#2D332B]/10 bg-white p-7 lg:col-span-5">
              <div>
                <p className="text-xs font-medium text-[#5F665D]">
                  Структура одного часа в концепции Native Time
                </p>

                {/* Proportion bar */}
                <div className="mt-5 overflow-hidden rounded-xl border border-[#2D332B]/10">
                  <div className="flex h-11 w-full text-xs font-medium">
                    <div
                      className="flex items-center justify-center bg-[#EFEAE0] text-[#2D332B]"
                      style={{ width: '75%' }}
                    >
                      45 мин · Основное занятие
                    </div>
                    <div
                      className="flex items-center justify-center bg-[#6F826E] text-white"
                      style={{ width: '25%' }}
                    >
                      15 мин
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="border-b border-[#2D332B]/10 pb-4">
                    <div className="flex items-baseline justify-between">
                      <span className="font-display text-xl font-semibold text-[#2D332B]">
                        Основная часть
                      </span>
                      <span className="text-sm font-medium text-[#5F665D] tabular-nums">
                        45 минут
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5F665D]">
                      Новая лексика в контексте, разбор ситуаций, произношение и подготовка
                      опорных фраз вместе с преподавателем.
                    </p>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between">
                      <span className="font-display text-xl font-semibold text-[#6F826E]">
                        Native Time
                      </span>
                      <span className="text-sm font-medium text-[#6F826E] tabular-nums">
                        15 минут
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5F665D]">
                      Непринуждённый разговор с носителем языка по теме занятия:
                      закрепление фраз в живом темпе и культурный обмен.
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onNavigate('contacts', {
                    format: 'Концепция Native Time',
                    comment: 'Интересует концепция Native Time (45 + 15 минут).',
                  })
                }
                className="mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#6F826E] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#596B58]"
              >
                <span>Оставить интерес к формату</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
