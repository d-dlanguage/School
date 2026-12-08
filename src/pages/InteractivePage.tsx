import React from 'react';
import { EnrollmentPrefill, PageId, PlatformKey } from '../types';
import { InteractiveTest } from '../components/InteractiveTest';
import { EdTechPlatformsHub } from '../components/EdTechPlatformsHub';

interface InteractivePageProps {
  onNavigate: (page: PageId, prefill?: EnrollmentPrefill) => void;
  embeds: Partial<Record<PlatformKey, string>>;
  onSaveEmbed: (key: PlatformKey, url: string) => void;
  onRemoveEmbed: (key: PlatformKey) => void;
}

export const InteractivePage: React.FC<InteractivePageProps> = ({
  onNavigate,
  embeds,
  onSaveEmbed,
  onRemoveEmbed,
}) => {
  const scrollToTest = () => {
    const el = document.getElementById('dd-interactive-test');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-10 sm:px-6 lg:px-8 lg:pt-16">
        <div className="max-w-3xl">
          <p className="text-sm text-[#6F826E]">Интерактив и тестирование · D&amp;D Languages</p>
          <h1 className="mt-3 font-display text-[clamp(2.4rem,4.4vw,3.9rem)] leading-[1.08] font-semibold tracking-tight text-[#2D332B]">
            Попробуйте язык на практике прямо сейчас
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#5F665D]">
            Пройдите короткий интерактивный тест по английскому, основам арабского и подбору
            формата, а затем изучите нашу цифровую среду из семи образовательных платформ.
          </p>
        </div>
      </section>

      {/* Part A: Built-in Interactive Test */}
      <section
        id="dd-interactive-test"
        className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20"
      >
        <InteractiveTest onNavigate={onNavigate} />
      </section>

      {/* Part B: 7 EdTech Platforms Hub */}
      <section className="border-t border-[#2D332B]/10 bg-[#F9F7F3] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm text-[#6F826E]">Цифровая экосистема обучения</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#2D332B] sm:text-4xl">
              Интеграция 7 образовательных платформ
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5F665D]">
              В концепции D&amp;D Languages интерактивные задания дополняют живые встречи.
              Для каждой платформы — Wordwall, WordsTool, Online Test Pad, Simpoll, Gamma,
              Suno и Genially — уже готов встроенный пример и слот для вставки вашей ссылки
              или <code className="rounded bg-[#EFEAE0] px-1.5 py-0.5 text-xs">iframe</code>.
            </p>
          </div>

          <div className="mt-10">
            <EdTechPlatformsHub
              embeds={embeds}
              onSaveEmbed={onSaveEmbed}
              onRemoveEmbed={onRemoveEmbed}
              onScrollToTest={scrollToTest}
            />
          </div>
        </div>
      </section>
    </div>
  );
};
