import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Copy, Info, Pencil, RotateCcw } from 'lucide-react';
import { ContactChannelSlot, EnrollmentPrefill, PageId } from '../types';

interface ContactsPageProps {
  prefill: EnrollmentPrefill | null;
  onClearPrefill: () => void;
  onNavigate: (page: PageId) => void;
  contactSlots: ContactChannelSlot[];
  onUpdateContactSlots: (slots: ContactChannelSlot[]) => void;
  onResetContactSlots: () => void;
}

interface FormState {
  name: string;
  contact: string;
  language: string;
  ageGroup: string;
  format: string;
  comment: string;
}

interface FormErrors {
  name?: string;
  contact?: string;
  language?: string;
  ageGroup?: string;
}

const FORMAT_OPTIONS = [
  'Индивидуальные занятия',
  'Групповые занятия',
  'Онлайн-занятия',
  'Очные занятия (при доступности)',
  'Концепция Native Time',
  'Пока не определился(лась)',
];

export const ContactsPage: React.FC<ContactsPageProps> = ({
  prefill,
  onClearPrefill,
  onNavigate,
  contactSlots,
  onUpdateContactSlots,
  onResetContactSlots,
}) => {
  const [form, setForm] = useState<FormState>({
    name: '',
    contact: '',
    language: prefill?.language ?? '',
    ageGroup: prefill?.ageGroup ?? '',
    format: prefill?.format ?? '',
    comment: prefill?.comment ?? '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedSubmission, setValidatedSubmission] = useState<FormState | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const [editingContacts, setEditingContacts] = useState(false);
  const [contactDrafts, setContactDrafts] = useState<ContactChannelSlot[]>(contactSlots);

  useEffect(() => {
    setContactDrafts(contactSlots);
  }, [contactSlots]);

  useEffect(() => {
    if (prefill) {
      setForm((prev) => ({
        ...prev,
        language: prefill.language ?? prev.language,
        ageGroup: prefill.ageGroup ?? prev.ageGroup,
        format: prefill.format ?? prev.format,
        comment: prefill.comment ?? prev.comment,
      }));
    }
  }, [prefill]);

  const validate = (state: FormState): FormErrors => {
    const next: FormErrors = {};
    if (state.name.trim().length < 2) {
      next.name = 'Пожалуйста, укажите имя (минимум 2 символа).';
    }
    const contactVal = state.contact.trim();
    if (!contactVal) {
      next.contact = 'Укажите e-mail, телефон или ник в мессенджере для обратной связи.';
    } else if (contactVal.length < 5) {
      next.contact = 'Контакт выглядит слишком коротким — проверьте написание.';
    }
    if (!state.language) {
      next.language = 'Выберите интересующий язык.';
    }
    if (!state.ageGroup) {
      next.ageGroup = 'Выберите возрастную категорию.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    setValidatedSubmission({ ...form });
    onClearPrefill();
  };

  const handleCopySummary = async () => {
    if (!validatedSubmission) return;
    const summaryText = [
      'Заявка D&D Languages (макет):',
      `Имя: ${validatedSubmission.name}`,
      `Контакт: ${validatedSubmission.contact}`,
      `Язык: ${validatedSubmission.language}`,
      `Возрастная категория: ${validatedSubmission.ageGroup}`,
      `Формат: ${validatedSubmission.format || 'Не указан'}`,
      validatedSubmission.comment ? `Комментарий: ${validatedSubmission.comment}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleSaveContacts = () => {
    onUpdateContactSlots(
      contactDrafts.map((slot) => ({
        ...slot,
        value: slot.value.trim() || 'Место для заполнения',
        isPlaceholder:
          slot.value.trim().startsWith('Место для') ||
          slot.value.trim() === 'Онлайн / очный формат уточняется',
      }))
    );
    setEditingContacts(false);
  };

  const hasCustomContacts = contactSlots.some((c) => !c.isPlaceholder);

  return (
    <section className="mx-auto max-w-6xl px-4 pt-10 pb-20 sm:px-6 lg:px-8 lg:pt-16 lg:pb-24">
      <div className="max-w-2xl">
        <p className="text-sm text-[#6F826E]">Контакты и запись · D&amp;D Languages</p>
        <h1 className="mt-3 font-display text-[clamp(2.4rem,4.4vw,3.9rem)] leading-[1.08] font-semibold tracking-tight text-[#2D332B]">
          Начните разговор с нами
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#5F665D]">
          Заполните короткую анкету, чтобы указать желаемый язык, возрастную категорию и
          комфортный формат. Вы также можете сначала пройти{' '}
          <button
            type="button"
            onClick={() => onNavigate('interactive')}
            className="cursor-pointer font-medium text-[#6F826E] underline decoration-[#6F826E]/40 underline-offset-4 hover:text-[#596B58]"
          >
            интерактивный тест
          </button>
          , и параметры подставятся автоматически.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Editable Contact Channels */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-[#2D332B]/10 bg-white p-7">
            <div className="flex items-center justify-between gap-4 border-b border-[#2D332B]/10 pb-4">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#2D332B]">
                  Каналы связи
                </h2>
                <p className="mt-0.5 text-xs text-[#5F665D]">
                  Редактируемые слоты (без вымышленных контактов)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingContacts((prev) => !prev)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#2D332B]/15 px-3 py-1.5 text-xs font-medium text-[#2D332B] transition-colors hover:bg-[#EFEAE0]"
              >
                <Pencil className="h-3.5 w-3.5 text-[#6F826E]" aria-hidden="true" />
                <span>{editingContacts ? 'Закрыть' : 'Заполнить'}</span>
              </button>
            </div>

            {editingContacts ? (
              <div className="mt-5 space-y-4">
                {contactDrafts.map((slot, idx) => (
                  <label key={slot.id} className="block">
                    <span className="text-xs font-medium text-[#2D332B]">
                      {slot.label}
                    </span>
                    <input
                      type="text"
                      value={slot.value}
                      onChange={(e) => {
                        const updated = [...contactDrafts];
                        updated[idx] = { ...slot, value: e.target.value };
                        setContactDrafts(updated);
                      }}
                      className="mt-1 w-full rounded-xl border border-[#2D332B]/15 bg-[#F9F7F3] px-3.5 py-2.5 text-sm text-[#2D332B]"
                    />
                  </label>
                ))}
                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleSaveContacts}
                    className="cursor-pointer rounded-xl bg-[#6F826E] px-4 py-2 text-xs font-medium text-white hover:bg-[#596B58]"
                  >
                    Сохранить в браузере
                  </button>
                  {hasCustomContacts && (
                    <button
                      type="button"
                      onClick={() => {
                        onResetContactSlots();
                        setEditingContacts(false);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs text-[#5F665D] hover:text-[#2D332B]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Сбросить</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <dl className="mt-5 space-y-5">
                {contactSlots.map((slot) => (
                  <div key={slot.id} className="border-b border-[#2D332B]/8 pb-4 last:border-b-0 last:pb-0">
                    <dt className="text-xs text-[#5F665D]">{slot.label}</dt>
                    <dd
                      className={`mt-1 text-base ${
                        slot.isPlaceholder
                          ? 'text-[#5F665D] italic'
                          : 'font-medium text-[#2D332B]'
                      }`}
                    >
                      {slot.value}
                    </dd>
                    <p className="mt-1 text-xs text-[#5F665D]/85">{slot.hint}</p>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <div className="rounded-2xl border border-[#2D332B]/10 bg-[#EFEAE0]/70 p-6">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#6F826E]" aria-hidden="true" />
              <div className="text-xs leading-relaxed text-[#5F665D]">
                <p className="font-semibold text-[#2D332B]">
                  О режиме работы формы в проекте
                </p>
                <p className="mt-1.5">
                  Эта страница спроектирована как честный визуальный макет для концепции
                  D&amp;D Languages. Поля проходят полноценную проверку заполнения, однако
                  реальная передача заявок не имитируется: перед открытием школы потребуется
                  подключить внешний сервис приёма заявок (например, встроенную форму fo.ru,
                  Telegram-бот или почтовый обработчик).
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Validated Enrollment Form Mockup */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#2D332B]/10 bg-white p-7 sm:p-9">
            <h2 className="font-display text-3xl font-semibold text-[#2D332B]">
              Заявка на знакомство с курсом
            </h2>
            <p className="mt-2 text-sm text-[#5F665D]">
              Обязательные поля отмечены символом *.
            </p>

            {validatedSubmission ? (
              <div className="mt-7 space-y-6">
                <div className="rounded-2xl border border-[#6F826E]/35 bg-[#E8EEE7]/65 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#596B58]"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[#2D332B]">
                        Данные проверены (режим макета)
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#2D332B]/90">
                        Все обязательные поля заполнены корректно. Поскольку сайт работает
                        как презентационный макет проекта, заявка <strong>не отправлена</strong>{' '}
                        на сервер — для реального приёма обращений необходимо подключить
                        внешний сервис форм.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-[#2D332B]/10 bg-[#F9F7F3] p-5 text-sm">
                  <p className="text-xs font-medium text-[#5F665D]">
                    Сводка введённых данных
                  </p>
                  <dl className="mt-3 space-y-2 text-[#2D332B]">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#5F665D]">Имя:</dt>
                      <dd className="font-medium text-right">{validatedSubmission.name}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#5F665D]">Контакт:</dt>
                      <dd className="font-medium text-right">{validatedSubmission.contact}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#5F665D]">Язык:</dt>
                      <dd className="font-medium text-right">{validatedSubmission.language}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#5F665D]">Возрастная категория:</dt>
                      <dd className="font-medium text-right">{validatedSubmission.ageGroup}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#5F665D]">Формат:</dt>
                      <dd className="font-medium text-right">
                        {validatedSubmission.format || 'Не выбран'}
                      </dd>
                    </div>
                    {validatedSubmission.comment && (
                      <div className="border-t border-[#2D332B]/10 pt-2">
                        <dt className="text-xs text-[#5F665D]">Комментарий:</dt>
                        <dd className="mt-1 text-sm text-[#2D332B]">
                          {validatedSubmission.comment}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#2D332B]/18 bg-white px-4 py-2.5 text-sm font-medium text-[#2D332B] transition-colors hover:bg-[#EFEAE0]"
                  >
                    <Copy className="h-4 w-4 text-[#6F826E]" aria-hidden="true" />
                    <span>{copiedSummary ? 'Текст скопирован' : 'Скопировать текст заявки'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setValidatedSubmission(null);
                      setForm({
                        name: '',
                        contact: '',
                        language: '',
                        ageGroup: '',
                        format: '',
                        comment: '',
                      });
                    }}
                    className="cursor-pointer rounded-xl bg-[#6F826E] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#596B58]"
                  >
                    Заполнить форму заново
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="dd-name"
                      className="block text-sm font-medium text-[#2D332B]"
                    >
                      Имя *
                    </label>
                    <input
                      id="dd-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Как к вам обращаться"
                      aria-invalid={Boolean(errors.name)}
                      className={`mt-1.5 w-full rounded-xl border bg-[#F9F7F3] px-4 py-3 text-sm text-[#2D332B] placeholder:text-[#5F665D]/65 focus:bg-white ${
                        errors.name ? 'border-[#9B3D3D]' : 'border-[#2D332B]/15'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9B3D3D]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="dd-contact"
                      className="block text-sm font-medium text-[#2D332B]"
                    >
                      Контакт для обратной связи *
                    </label>
                    <input
                      id="dd-contact"
                      type="text"
                      value={form.contact}
                      onChange={(e) => {
                        setForm({ ...form, contact: e.target.value });
                        if (errors.contact) setErrors({ ...errors, contact: undefined });
                      }}
                      placeholder="E-mail, телефон или Telegram"
                      aria-invalid={Boolean(errors.contact)}
                      className={`mt-1.5 w-full rounded-xl border bg-[#F9F7F3] px-4 py-3 text-sm text-[#2D332B] placeholder:text-[#5F665D]/65 focus:bg-white ${
                        errors.contact ? 'border-[#9B3D3D]' : 'border-[#2D332B]/15'
                      }`}
                    />
                    {errors.contact && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9B3D3D]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.contact}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Language selector */}
                <fieldset>
                  <legend className="text-sm font-medium text-[#2D332B]">
                    Интересующий язык *
                  </legend>
                  <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {['Английский', 'Арабский', 'Английский и арабский'].map((lang) => {
                      const active = form.language === lang;
                      return (
                        <button
                          key={lang}
                          type="button"
                          onClick={() => {
                            setForm({ ...form, language: lang });
                            if (errors.language) setErrors({ ...errors, language: undefined });
                          }}
                          className={`cursor-pointer rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                            active
                              ? 'border-[#6F826E] bg-[#E8EEE7] text-[#2D332B]'
                              : 'border-[#2D332B]/15 bg-[#F9F7F3] text-[#5F665D] hover:bg-[#EFEAE0]'
                          }`}
                        >
                          {lang}
                        </button>
                      );
                    })}
                  </div>
                  {errors.language && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9B3D3D]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.language}</span>
                    </p>
                  )}
                </fieldset>

                {/* Age group */}
                <fieldset>
                  <legend className="text-sm font-medium text-[#2D332B]">
                    Возрастная категория *
                  </legend>
                  <div className="mt-2 grid grid-cols-2 gap-2.5">
                    {['Ребёнок', 'Взрослый'].map((age) => {
                      const active = form.ageGroup === age;
                      return (
                        <button
                          key={age}
                          type="button"
                          onClick={() => {
                            setForm({ ...form, ageGroup: age });
                            if (errors.ageGroup) setErrors({ ...errors, ageGroup: undefined });
                          }}
                          className={`cursor-pointer rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
                            active
                              ? 'border-[#6F826E] bg-[#E8EEE7] text-[#2D332B]'
                              : 'border-[#2D332B]/15 bg-[#F9F7F3] text-[#5F665D] hover:bg-[#EFEAE0]'
                          }`}
                        >
                          {age}
                        </button>
                      );
                    })}
                  </div>
                  {errors.ageGroup && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9B3D3D]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.ageGroup}</span>
                    </p>
                  )}
                </fieldset>

                {/* Desired Format */}
                <div>
                  <label
                    htmlFor="dd-format"
                    className="block text-sm font-medium text-[#2D332B]"
                  >
                    Желаемый формат обучения
                  </label>
                  <select
                    id="dd-format"
                    value={form.format}
                    onChange={(e) => setForm({ ...form, format: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#2D332B]/15 bg-[#F9F7F3] px-4 py-3 text-sm text-[#2D332B] focus:bg-white"
                  >
                    <option value="">Выберите формат (необязательно)</option>
                    {FORMAT_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Comment */}
                <div>
                  <label
                    htmlFor="dd-comment"
                    className="block text-sm font-medium text-[#2D332B]"
                  >
                    Комментарий или вопрос
                  </label>
                  <textarea
                    id="dd-comment"
                    rows={3}
                    value={form.comment}
                    onChange={(e) => setForm({ ...form, comment: e.target.value })}
                    placeholder="Расскажите о цели изучения, опыте или удобном времени"
                    className="mt-1.5 w-full rounded-xl border border-[#2D332B]/15 bg-[#F9F7F3] px-4 py-3 text-sm text-[#2D332B] placeholder:text-[#5F665D]/65 focus:bg-white"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full cursor-pointer rounded-xl bg-[#6F826E] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#596B58] sm:w-auto"
                  >
                    Отправить заявку
                  </button>
                  <p className="mt-3 text-xs text-[#5F665D]">
                    Макет формы: проверяет заполнение полей и показывает сводку, но требует
                    подключения сервиса приёма заявок для реальной отправки.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
