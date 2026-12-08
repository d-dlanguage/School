import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { EnrollmentPrefill, PageId } from '../types';

interface InteractiveTestProps {
  onNavigate: (page: PageId, prefill?: EnrollmentPrefill) => void;
}

type QuestionStage = 'english' | 'arabic' | 'format';

interface QuizOption {
  id: string;
  label: string;
  arabicSub?: string;
  isCorrect?: boolean;
  prefillValue?: string;
}

interface QuizQuestion {
  id: string;
  stage: QuestionStage;
  stageTitle: string;
  prompt: string;
  arabicPrompt?: string;
  explanation?: string;
  options: QuizOption[];
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: 'en-1',
    stage: 'english',
    stageTitle: 'Этап 1 · Английский в реальной жизни',
    prompt:
      'Вы в кофейне за границей и хотите вежливо попросить овсяное молоко в кофе. Какая фраза звучит наиболее естественно?',
    explanation:
      '«Could I have..., please?» — мягкая и естественная разговорная форма просьбы, которую носители используют каждый день.',
    options: [
      { id: 'a', label: 'Give me oat milk in my coffee.', isCorrect: false },
      { id: 'b', label: 'Could I have oat milk with that, please?', isCorrect: true },
      { id: 'c', label: 'I demand oat milk for this coffee.', isCorrect: false },
    ],
  },
  {
    id: 'en-2',
    stage: 'english',
    stageTitle: 'Этап 1 · Английский в реальной жизни',
    prompt:
      'Собеседник говорит слишком быстро, и вы не расслышали последнюю фразу. Как спокойно и вежливо переспросить?',
    explanation:
      'Фраза «Sorry, I didn’t quite catch that» звучит дружелюбно и помогает не теряться в живом разговоре.',
    options: [
      { id: 'a', label: 'Sorry, I didn’t quite catch that — could you say it again?', isCorrect: true },
      { id: 'b', label: 'Repeat immediately, I do not understand.', isCorrect: false },
      { id: 'c', label: 'Your speaking is very fast for me.', isCorrect: false },
    ],
  },
  {
    id: 'en-3',
    stage: 'english',
    stageTitle: 'Этап 1 · Английский в реальной жизни',
    prompt:
      'Новый знакомый спрашивает: «How are you finding the city so far?». О чём он на самом деле спрашивает?',
    explanation:
      'Глагол «find» в таком контексте означает «каковы ваши впечатления», а не «как вы ищете дорогу».',
    options: [
      { id: 'a', label: 'Как вы добрались до центра города', isCorrect: false },
      { id: 'b', label: 'Какие у вас впечатления от города на данный момент', isCorrect: true },
      { id: 'c', label: 'Сколько дней вы планируете здесь пробыть', isCorrect: false },
    ],
  },
  {
    id: 'ar-1',
    stage: 'arabic',
    stageTitle: 'Этап 2 · Знакомство с арабским (العربية)',
    prompt: 'Что означает это тёплое арабское приветствие (читается справа налево: «мархабан»)?',
    arabicPrompt: 'مَرْحَبًا',
    explanation:
      '«مَرْحَبًا» (мархабан) — универсальное дружелюбное приветствие «Привет / Добро пожаловать», с которого легко начать разговор.',
    options: [
      { id: 'a', label: 'До свидания', isCorrect: false },
      { id: 'b', label: 'Привет / Добро пожаловать', isCorrect: true },
      { id: 'c', label: 'Спокойной ночи', isCorrect: false },
    ],
  },
  {
    id: 'ar-2',
    stage: 'arabic',
    stageTitle: 'Этап 2 · Знакомство с арабским (العربية)',
    prompt:
      'Вы поблагодарили собеседника словом «شُكْرًا» (шукран). Что оно означает и зачем над буквами стоят маленькие значки?',
    arabicPrompt: 'شُكْرًا',
    explanation:
      '«شُكْرًا» означает «Спасибо». Небольшие значки (огласовки / харакаты) подсказывают начинающим краткие гласные звуки.',
    options: [
      { id: 'a', label: 'Означает «Спасибо», а значки подсказывают краткие гласные для чтения', isCorrect: true },
      { id: 'b', label: 'Означает «Извините», а значки ставятся только для украшения', isCorrect: false },
      { id: 'c', label: 'Означает «Пожалуйста», а слово читается слева направо', isCorrect: false },
    ],
  },
  {
    id: 'ar-3',
    stage: 'arabic',
    stageTitle: 'Этап 2 · Знакомство с арабским (العربية)',
    prompt: 'Какое слово в переводе означает «Доброе утро» («саба̄ху ль-хайр»)?',
    explanation:
      '«صَبَاحُ الْخَيْرِ» буквально переводится как «утро добра» — одно из самых красивых повседневных приветствий.',
    options: [
      { id: 'a', label: 'Саба̄ху ль-хайр', arabicSub: 'صَبَاحُ الْخَيْرِ', isCorrect: true },
      { id: 'b', label: 'Ма‘а с-саля̄ма', arabicSub: 'مَعَ السَّلَامَةِ', isCorrect: false },
      { id: 'c', label: 'Садӣк', arabicSub: 'صَدِيقٌ', isCorrect: false },
    ],
  },
  {
    id: 'fmt-1',
    stage: 'format',
    stageTitle: 'Этап 3 · Подбор направления и формата',
    prompt: 'Какое направление сейчас откликается вам больше всего?',
    options: [
      { id: 'en', label: 'Английский язык (English)', prefillValue: 'Английский' },
      { id: 'ar', label: 'Арабский язык (العربية)', prefillValue: 'Арабский' },
      { id: 'both', label: 'Оба языка — хочу познакомиться с обоими', prefillValue: 'Английский и арабский' },
    ],
  },
  {
    id: 'fmt-2',
    stage: 'format',
    stageTitle: 'Этап 3 · Подбор направления и формата',
    prompt: 'Для кого вы подбираете занятия?',
    options: [
      { id: 'adult', label: 'Для себя (взрослый)', prefillValue: 'Взрослый' },
      { id: 'kid', label: 'Для ребёнка', prefillValue: 'Ребёнок' },
    ],
  },
  {
    id: 'fmt-3',
    stage: 'format',
    stageTitle: 'Этап 3 · Подбор направления и формата',
    prompt: 'Какой ритм обучения кажется вам самым комфортным?',
    options: [
      {
        id: 'ind',
        label: 'Индивидуальные занятия в своём темпе',
        prefillValue: 'Индивидуальные занятия',
      },
      {
        id: 'grp',
        label: 'Групповые занятия и живые диалоги с участниками',
        prefillValue: 'Групповые занятия',
      },
      {
        id: 'onl',
        label: 'Онлайн-занятия из любой точки мира',
        prefillValue: 'Онлайн-занятия',
      },
      {
        id: 'nt',
        label: 'Концепция Native Time (45 мин + 15 мин с носителем)',
        prefillValue: 'Концепция Native Time',
      },
    ],
  },
];

export const InteractiveTest: React.FC<InteractiveTestProps> = ({ onNavigate }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [finished, setFinished] = useState(false);

  const currentQuestion = QUESTIONS[currentIndex];
  const selectedOptionId = answers[currentQuestion.id];
  const progressPercent = Math.round(((currentIndex + (finished ? 1 : 0)) / QUESTIONS.length) * 100);

  const handleSelectOption = (optionId: string) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionId }));
  };

  const handleNext = () => {
    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setFinished(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentIndex(0);
    setFinished(false);
  };

  // Compute results
  const englishQuestions = QUESTIONS.filter((q) => q.stage === 'english');
  const arabicQuestions = QUESTIONS.filter((q) => q.stage === 'arabic');

  const englishScore = englishQuestions.reduce((acc, q) => {
    const chosen = q.options.find((o) => o.id === answers[q.id]);
    return acc + (chosen?.isCorrect ? 1 : 0);
  }, 0);

  const arabicScore = arabicQuestions.reduce((acc, q) => {
    const chosen = q.options.find((o) => o.id === answers[q.id]);
    return acc + (chosen?.isCorrect ? 1 : 0);
  }, 0);

  const chosenLang =
    (QUESTIONS.find((q) => q.id === 'fmt-1')?.options.find((o) => o.id === answers['fmt-1'])
      ?.prefillValue as EnrollmentPrefill['language']) ?? 'Английский';
  const chosenAge =
    (QUESTIONS.find((q) => q.id === 'fmt-2')?.options.find((o) => o.id === answers['fmt-2'])
      ?.prefillValue as EnrollmentPrefill['ageGroup']) ?? 'Взрослый';
  const chosenFormat =
    QUESTIONS.find((q) => q.id === 'fmt-3')?.options.find((o) => o.id === answers['fmt-3'])
      ?.prefillValue ?? 'Индивидуальные занятия';

  const getEnglishFeedback = () => {
    if (englishScore === 3) {
      return 'Отличное чутьё живого английского — вам подойдут разговорная практика, реальные дискуссии и постепенное погружение в естественный темп речи.';
    }
    if (englishScore === 2) {
      return 'Уверенная база для общения — полезно развивать беглость, разговорные обороты и восприятие живых диалогов на слух.';
    }
    return 'Комфортная точка для старта с основ: спокойный набор живых фраз, снятие барьера и практика с первого занятия.';
  };

  const getArabicFeedback = () => {
    if (arabicScore === 3) {
      return 'Вы легко улавливаете логику арабских приветствий и огласовок — знакомство с чтением и базовыми диалогами пройдёт с интересом.';
    }
    return 'Арабский раскрывается постепенно: уже на первых встречах мы спокойно разбираем чтение справа налево, звучание букв и тёплые повседневные фразы.';
  };

  if (finished) {
    return (
      <div className="rounded-2xl border border-[#2D332B]/12 bg-white p-7 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2D332B]/10 pb-5">
          <div>
            <p className="text-xs font-medium text-[#6F826E]">Результат интерактивного теста</p>
            <h2 className="mt-1 font-display text-3xl font-semibold text-[#2D332B] sm:text-4xl">
              Ваш стартовый профиль D&amp;D Languages
            </h2>
          </div>
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#2D332B]/15 px-4 py-2 text-xs font-medium text-[#5F665D] transition-colors hover:bg-[#EFEAE0] hover:text-[#2D332B]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Пройти заново</span>
          </button>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#2D332B]/10 bg-[#F9F7F3] p-6">
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-2xl font-semibold text-[#2D332B]">
                English
              </h3>
              <span className="text-sm font-semibold text-[#6F826E] tabular-nums">
                {englishScore} из {englishQuestions.length}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#5F665D]">
              {getEnglishFeedback()}
            </p>
          </div>

          <div className="rounded-2xl border border-[#2D332B]/10 bg-[#F9F7F3] p-6">
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-2xl font-semibold text-[#2D332B]">
                Арабский (<span dir="rtl" lang="ar" className="font-arabic">العربية</span>)
              </h3>
              <span className="text-sm font-semibold text-[#6F826E] tabular-nums">
                {arabicScore} из {arabicQuestions.length}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#5F665D]">
              {getArabicFeedback()}
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-[#6F826E]/30 bg-[#E8EEE7]/60 p-6">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#596B58]" aria-hidden="true" />
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#2D332B]">
                Рекомендуемый маршрут
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#2D332B]/90">
                Направление: <strong>{chosenLang}</strong> · Категория:{' '}
                <strong>{chosenAge}</strong> · Формат: <strong>{chosenFormat}</strong>.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#5F665D]">
                Для развития уверенности в живой речи обратите внимание также на формат концепции{' '}
                <strong>Native Time</strong> (45 минут занятия + 15 минут общения с носителем).
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() =>
              onNavigate('contacts', {
                language: chosenLang,
                ageGroup: chosenAge,
                format: chosenFormat,
                comment: `Результат интерактивного теста D&D Languages — English: ${englishScore}/3, العربية: ${arabicScore}/3.`,
              })
            }
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#6F826E] px-6 py-3.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#596B58]"
          >
            <span>Перейти к заявке с моими параметрами</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() =>
              onNavigate(chosenLang === 'Арабский' ? 'arabic' : 'english')
            }
            className="cursor-pointer rounded-xl border border-[#2D332B]/18 bg-white px-5 py-3.5 text-sm font-medium text-[#2D332B] whitespace-nowrap transition-colors hover:bg-[#EFEAE0]"
          >
            Открыть страницу направления
          </button>
        </div>
      </div>
    );
  }

  const selectedOptionObj = currentQuestion.options.find((o) => o.id === selectedOptionId);
  const showInstantFeedback =
    Boolean(selectedOptionId) && Boolean(currentQuestion.explanation);

  return (
    <div className="rounded-2xl border border-[#2D332B]/12 bg-white p-6 sm:p-9">
      {/* Top Progress */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-medium text-[#6F826E]">
          {currentQuestion.stageTitle}
        </span>
        <span className="text-xs text-[#5F665D] tabular-nums">
          Вопрос {currentIndex + 1} из {QUESTIONS.length}
        </span>
      </div>

      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#EFEAE0]">
        <div
          className="h-full rounded-full bg-[#6F826E] transition-all duration-300"
          style={{ width: `${Math.max(11, progressPercent)}%` }}
        />
      </div>

      {/* Question Prompt */}
      <div className="mt-7">
        {currentQuestion.arabicPrompt && (
          <div
            dir="rtl"
            lang="ar"
            className="mb-4 inline-block rounded-2xl bg-[#F9F7F3] px-6 py-3 font-arabic text-4xl font-bold text-[#2D332B]"
          >
            {currentQuestion.arabicPrompt}
          </div>
        )}
        <h2 className="font-display text-2xl leading-snug font-semibold text-[#2D332B] sm:text-3xl">
          {currentQuestion.prompt}
        </h2>
      </div>

      {/* Options */}
      <div className="mt-6 space-y-3">
        {currentQuestion.options.map((opt) => {
          const isSelected = selectedOptionId === opt.id;
          let stateClasses =
            'border-[#2D332B]/14 bg-[#F9F7F3] text-[#2D332B] hover:bg-[#EFEAE0]/70';

          if (isSelected && currentQuestion.stage !== 'format') {
            stateClasses = opt.isCorrect
              ? 'border-[#6F826E] bg-[#E8EEE7] text-[#2D332B]'
              : 'border-[#9B6B5C] bg-[#F6ECE9] text-[#2D332B]';
          } else if (isSelected) {
            stateClasses = 'border-[#6F826E] bg-[#E8EEE7] text-[#2D332B]';
          }

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelectOption(opt.id)}
              className={`flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl border px-5 py-4 text-left transition-colors duration-150 ${stateClasses}`}
            >
              <div className="flex flex-col">
                <span className="text-sm font-medium sm:text-base">{opt.label}</span>
                {opt.arabicSub && (
                  <span
                    dir="rtl"
                    lang="ar"
                    className="mt-1 font-arabic text-2xl text-[#2D332B]"
                  >
                    {opt.arabicSub}
                  </span>
                )}
              </div>
              {isSelected && currentQuestion.stage !== 'format' && (
                <span className="text-xs font-medium whitespace-nowrap text-[#5F665D]">
                  {opt.isCorrect ? 'Верно' : 'Есть подсказка ниже'}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Contextual Learning Note */}
      {showInstantFeedback && (
        <div className="mt-5 rounded-xl border border-[#2D332B]/10 bg-[#EFEAE0]/60 px-5 py-4 text-sm leading-relaxed text-[#2D332B]">
          <span className="font-semibold text-[#6F826E]">
            {selectedOptionObj?.isCorrect ? 'Точно! ' : 'Заметка к ответу: '}
          </span>
          {currentQuestion.explanation}
        </div>
      )}

      {/* Navigation Footer */}
      <div className="mt-8 flex items-center justify-between border-t border-[#2D332B]/10 pt-5">
        <button
          type="button"
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-medium text-[#5F665D] transition-colors hover:bg-[#EFEAE0] hover:text-[#2D332B] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Назад</span>
        </button>

        <button
          type="button"
          onClick={handleNext}
          disabled={!selectedOptionId}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#6F826E] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#596B58] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <span>
            {currentIndex === QUESTIONS.length - 1 ? 'Показать результат' : 'Далее'}
          </span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
