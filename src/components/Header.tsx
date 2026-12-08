import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageId } from '../types';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string; mobileLabel: string }[] = [
  { id: 'home', label: 'Главная', mobileLabel: 'Главная' },
  { id: 'english', label: 'Английский', mobileLabel: 'Английский язык' },
  { id: 'arabic', label: 'Арабский', mobileLabel: 'Арабский язык' },
  { id: 'formats', label: 'Форматы', mobileLabel: 'Форматы обучения' },
  { id: 'interactive', label: 'Интерактив', mobileLabel: 'Интерактив и тест' },
  { id: 'about', label: 'О нас', mobileLabel: 'О нас' },
  { id: 'contacts', label: 'Контакты', mobileLabel: 'Контакты и запись' },
];

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#2D332B]/10 bg-[#F9F7F3]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-[76px] lg:px-8">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="cursor-pointer rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-4"
          aria-label="D&D Languages — на главную"
        >
          <BrandLogo />
        </button>

        <nav
          aria-label="Основная навигация"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative cursor-pointer py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#2D332B]'
                    : 'text-[#5F665D] hover:text-[#2D332B]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#6F826E]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('contacts')}
            className="hidden cursor-pointer rounded-xl bg-[#6F826E] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#596B58] sm:inline-flex"
          >
            Выбрать занятие
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#2D332B]/12 bg-white text-[#2D332B] transition-colors hover:bg-[#EFEAE0] lg:hidden"
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#2D332B]/10 bg-[#F9F7F3] px-4 pt-3 pb-6 lg:hidden">
          <nav aria-label="Мобильная навигация" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-3 text-left text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EFEAE0] text-[#2D332B]'
                      : 'text-[#5F665D] hover:bg-[#EFEAE0]/60 hover:text-[#2D332B]'
                  }`}
                >
                  <span>{item.mobileLabel}</span>
                  {isActive && (
                    <span className="text-xs text-[#6F826E]">Открыто</span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavClick('contacts')}
              className="mt-3 w-full cursor-pointer rounded-xl bg-[#6F826E] px-5 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-[#596B58]"
            >
              Выбрать занятие
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
