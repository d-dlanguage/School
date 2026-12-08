import React, { useState } from 'react';
import { ArrowRight, Check, Pencil, RotateCcw } from 'lucide-react';
import { BRAND_IMAGES } from '../data/siteContent';
import { EnrollmentPrefill, PageId, TeamMemberSlot } from '../types';
import { EditorialImage } from '../components/EditorialImage';

interface AboutPageProps {
  onNavigate: (page: PageId, prefill?: EnrollmentPrefill) => void;
  teamSlots: TeamMemberSlot[];
  onUpdateTeamSlots: (slots: TeamMemberSlot[]) => void;
  onResetTeamSlots: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  teamSlots,
  onUpdateTeamSlots,
  onResetTeamSlots,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<TeamMemberSlot | null>(null);

  const startEdit = (member: TeamMemberSlot) => {
    setEditingId(member.id);
    setDraft({ ...member });
  };

  const saveEdit = () => {
    if (!draft) return;
    const cleanedName = draft.name.trim() || 'Имя участника';
    const nextInitials =
      draft.initials.trim() ||
      cleanedName
        .split(' ')
        .slice(0, 2)
        .map((p) => p[0]?.toUpperCase() ?? '')
        .join('') ||
      'DD';

    onUpdateTeamSlots(
      teamSlots.map((item) =>
        item.id === draft.id
          ? {
              ...draft,
              name: cleanedName,
              initials: nextInitials.slice(0, 3),
              isPlaceholder: false,
            }
          : item
      )
    );
    setEditingId(null);
    setDraft(null);
  };

  const hasCustomData = teamSlots.some((s) => !s.isPlaceholder);

  return (
    <div>
      {/* Story & Philosophy */}
      <section className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 lg:px-8 lg:pt-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm text-[#6F826E]">О проекте D&amp;D Languages</p>
            <h1 className="mt-4 font-display text-[clamp(2.4rem,4.4vw,3.9rem)] leading-[1.08] font-semibold tracking-tight text-[#2D332B]">
              Пространство, где язык становится частью жизни
            </h1>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#5F665D]">
              <p className="text-[#2D332B]">
                D&amp;D Languages вырос из нашей общей идеи создать языковую школу, в которой
                хочется учиться и взрослым, и детям — без формальной сухости, спешки и страха
                ошибиться.
              </p>
              <p>
                Мы разрабатываем этот проект вместе с партнёром, опираясь на простое убеждение:
                изучение иностранного языка должно быть понятным, практичным и тесно связанным
                с реальной жизнью. Не запоминание оторванных списков, а постепенное умение
                слышать других и спокойно выражать собственные мысли.
              </p>
              <p>
                Объединение английского и арабского направлений отражает нашу открытость миру:
                два разных алфавита, две богатые культуры и один бережный принцип —
                <em> «Не учи язык. Живи в нём»</em>.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EditorialImage
              src={BRAND_IMAGES.realLifeTravel}
              alt="Живое общение друзей в атмосфере открытости и культурного обмена"
              aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[400px]"
              className="h-full border border-[#2D332B]/8"
              priority
            />
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-y border-[#2D332B]/10 bg-[#EFEAE0]/60 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm text-[#6F826E]">Наши ценности</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#2D332B] sm:text-4xl">
              Что для нас важно в обучении
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#2D332B]/10 bg-white p-7">
              <h3 className="font-display text-2xl font-semibold text-[#2D332B]">
                Право на ошибку
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5F665D]">
                Языковой барьер чаще всего рождается из страха сказать неправильно. Мы
                выстраиваем доверительный диалог, в котором пробовать — безопасно.
              </p>
            </div>
            <div className="rounded-2xl border border-[#2D332B]/10 bg-white p-7">
              <h3 className="font-display text-2xl font-semibold text-[#2D332B]">
                Уважение к темпу
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5F665D]">
                У каждого ученика своя история и нагрузка. Мы не обещаем чудесных результатов
                за считанные недели, а поддерживаем устойчивый и осмысленный прогресс.
              </p>
            </div>
            <div className="rounded-2xl border border-[#2D332B]/10 bg-white p-7">
              <h3 className="font-display text-2xl font-semibold text-[#2D332B]">
                Диалог культур
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5F665D]">
                Английский и арабский открывают совершенно разные взгляды на мир. Знакомство
                с культурой делает обучение живым и по-настоящему запоминающимся.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Editable Team & Teachers Placeholders */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm text-[#6F826E]">Команда и преподаватели</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#2D332B] sm:text-4xl">
              Место для команды проекта
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5F665D]">
              Мы не размещаем вымышленные биографии и чужие фотографии. Ниже подготовлены
              редактируемые заглушки: вы можете заполнить реальные имена, роли и специализацию
              прямо здесь — изменения сохранятся в этом браузере.
            </p>
          </div>

          {hasCustomData && (
            <button
              type="button"
              onClick={onResetTeamSlots}
              className="inline-flex cursor-pointer items-center gap-1.5 self-start rounded-xl border border-[#2D332B]/15 bg-white px-4 py-2 text-xs font-medium text-[#5F665D] transition-colors hover:bg-[#EFEAE0] hover:text-[#2D332B]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Вернуть заглушки</span>
            </button>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {teamSlots.map((member) => {
            const isEditing = editingId === member.id && draft;
            return (
              <article
                key={member.id}
                className="flex flex-col justify-between rounded-2xl border border-[#2D332B]/10 bg-white p-7"
              >
                {isEditing ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-[#6F826E]">
                        Редактирование карточки
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(null);
                          setDraft(null);
                        }}
                        className="cursor-pointer text-xs text-[#5F665D] hover:text-[#2D332B]"
                      >
                        Отмена
                      </button>
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <label className="sm:col-span-2">
                        <span className="text-xs text-[#5F665D]">Имя и фамилия</span>
                        <input
                          type="text"
                          value={draft.name}
                          onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                          className="mt-1 w-full rounded-xl border border-[#2D332B]/15 bg-[#F9F7F3] px-3.5 py-2 text-sm text-[#2D332B]"
                        />
                      </label>
                      <label>
                        <span className="text-xs text-[#5F665D]">Инициалы</span>
                        <input
                          type="text"
                          maxLength={3}
                          value={draft.initials}
                          onChange={(e) => setDraft({ ...draft, initials: e.target.value })}
                          className="mt-1 w-full rounded-xl border border-[#2D332B]/15 bg-[#F9F7F3] px-3.5 py-2 text-sm text-[#2D332B]"
                        />
                      </label>
                    </div>
                    <label className="block">
                      <span className="text-xs text-[#5F665D]">Роль</span>
                      <input
                        type="text"
                        value={draft.roleLabel}
                        onChange={(e) => setDraft({ ...draft, roleLabel: e.target.value })}
                        className="mt-1 w-full rounded-xl border border-[#2D332B]/15 bg-[#F9F7F3] px-3.5 py-2 text-sm text-[#2D332B]"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs text-[#5F665D]">Специализация</span>
                      <input
                        type="text"
                        value={draft.specialization}
                        onChange={(e) =>
                          setDraft({ ...draft, specialization: e.target.value })
                        }
                        className="mt-1 w-full rounded-xl border border-[#2D332B]/15 bg-[#F9F7F3] px-3.5 py-2 text-sm text-[#2D332B]"
                      />
                    </label>
                    <label className="block">
                      <span className="text-xs text-[#5F665D]">Опыт и подход</span>
                      <textarea
                        rows={3}
                        value={draft.experience}
                        onChange={(e) => setDraft({ ...draft, experience: e.target.value })}
                        className="mt-1 w-full rounded-xl border border-[#2D332B]/15 bg-[#F9F7F3] px-3.5 py-2 text-sm text-[#2D332B]"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={saveEdit}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#6F826E] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#596B58]"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Сохранить в браузере</span>
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-start gap-5">
                      <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl border border-dashed border-[#2D332B]/20 bg-[#EFEAE0]/70 text-center">
                        <span className="font-display text-2xl font-semibold text-[#6F826E]">
                          {member.initials}
                        </span>
                        <span className="mt-0.5 text-[10px] text-[#5F665D]">
                          Место фото
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-[#6F826E]">{member.roleLabel}</p>
                        <h3 className="mt-1 font-display text-2xl font-semibold text-[#2D332B]">
                          {member.name}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[#5F665D]">
                          {member.specialization}
                        </p>
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-[#5F665D]">
                      {member.experience}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-[#2D332B]/10 pt-4">
                      <span className="text-xs text-[#5F665D]">
                        {member.isPlaceholder
                          ? 'Редактируемая заглушка'
                          : 'Заполнено для презентации'}
                      </span>
                      <button
                        type="button"
                        onClick={() => startEdit(member)}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#6F826E] transition-colors hover:text-[#596B58]"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Редактировать</span>
                      </button>
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#2D332B]/10 bg-[#EFEAE0]/75 p-8 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-semibold text-[#2D332B]">
              Хотите обсудить проект или задать вопрос?
            </h2>
            <p className="mt-2 text-sm text-[#5F665D]">
              Перейдите в раздел контактов или пройдите наш встроенный интерактивный тест.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('interactive')}
              className="cursor-pointer rounded-xl border border-[#2D332B]/18 bg-white px-5 py-3 text-sm font-medium text-[#2D332B] whitespace-nowrap transition-colors hover:bg-[#F9F7F3]"
            >
              Интерактив и тест
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contacts')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#6F826E] px-5 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#596B58]"
            >
              <span>Связаться с нами</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
