import React from 'react';
import { ContactChannelSlot, PageId } from '../types';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  contactSlots: ContactChannelSlot[];
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, contactSlots }) => {
  return (
    <footer className="border-t border-[#2D332B]/10 bg-[#EFEAE0]/70">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer text-left"
              aria-label="D&D Languages — на главную"
            >
              <BrandLogo />
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5F665D]">
              Языковая школа английского и арабского языков для детей и взрослых.
              Живое общение, практика и бережное знакомство с культурой.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-[#2D332B]">
              <span className="font-medium tracking-[0.04em]">LIVE THE LANGUAGE</span>
              <span aria-hidden="true" className="text-[#5F665D]">
                ·
              </span>
              <span
                dir="rtl"
                lang="ar"
                className="font-arabic text-lg text-[#6F826E]"
              >
                مَرْحَبًا
              </span>
            </div>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.06em] text-[#5F665D]">
              Навигация
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { id: 'home' as PageId, label: 'Главная' },
                { id: 'english' as PageId, label: 'Английский язык' },
                { id: 'arabic' as PageId, label: 'Арабский язык' },
                { id: 'formats' as PageId, label: 'Форматы обучения' },
                { id: 'interactive' as PageId, label: 'Интерактив и тест' },
                { id: 'about' as PageId, label: 'О нас' },
                { id: 'contacts' as PageId, label: 'Контакты и запись' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="cursor-pointer text-[#2D332B]/85 transition-colors hover:text-[#6F826E]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-semibold tracking-[0.06em] text-[#5F665D]">
              Связь и проект
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {contactSlots.slice(0, 3).map((slot) => (
                <li key={slot.id} className="flex flex-col">
                  <span className="text-xs text-[#5F665D]">{slot.label}</span>
                  <span
                    className={
                      slot.isPlaceholder
                        ? 'text-[#5F665D] italic'
                        : 'font-medium text-[#2D332B]'
                    }
                  >
                    {slot.value}
                  </span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => onNavigate('contacts')}
              className="mt-5 cursor-pointer text-sm font-medium text-[#6F826E] underline decoration-[#6F826E]/40 underline-offset-4 transition-colors hover:text-[#596B58]"
            >
              Перейти на страницу контактов
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#2D332B]/10 pt-6 text-xs text-[#5F665D] sm:flex-row sm:items-center">
          <p>D&amp;D Languages — LIVE THE LANGUAGE. Студенческий проект концепции языковой школы.</p>
          <p>Контактные данные и профили команды заполняются перед запуском.</p>
        </div>
      </div>
    </footer>
  );
};
