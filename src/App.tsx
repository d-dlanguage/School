import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  DEFAULT_CONTACT_SLOTS,
  DEFAULT_TEAM_SLOTS,
} from './data/siteContent';
import {
  ContactChannelSlot,
  EnrollmentPrefill,
  PageId,
  PlatformKey,
  TeamMemberSlot,
} from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { EnglishPage } from './pages/EnglishPage';
import { ArabicPage } from './pages/ArabicPage';
import { FormatsPage } from './pages/FormatsPage';
import { InteractivePage } from './pages/InteractivePage';
import { AboutPage } from './pages/AboutPage';
import { ContactsPage } from './pages/ContactsPage';

const VALID_PAGES: PageId[] = [
  'home',
  'english',
  'arabic',
  'formats',
  'interactive',
  'about',
  'contacts',
];

function getInitialPage(): PageId {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPage);
  const [prefill, setPrefill] = useState<EnrollmentPrefill | null>(null);

  const [teamSlots, setTeamSlots] = useState<TeamMemberSlot[]>(() =>
    readStorage('dd_team_slots_v2', DEFAULT_TEAM_SLOTS)
  );
  const [contactSlots, setContactSlots] = useState<ContactChannelSlot[]>(() =>
    readStorage('dd_contact_slots_v2', DEFAULT_CONTACT_SLOTS)
  );
  const [embeds, setEmbeds] = useState<Partial<Record<PlatformKey, string>>>(() =>
    readStorage('dd_edtech_embeds', {})
  );

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialPage();
      setCurrentPage(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId, nextPrefill?: EnrollmentPrefill) => {
    if (nextPrefill) {
      setPrefill(nextPrefill);
    }
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      if (window.location.hash !== `#${page}`) {
        window.history.pushState(null, '', `#${page}`);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleUpdateTeamSlots = (slots: TeamMemberSlot[]) => {
    setTeamSlots(slots);
    try {
      localStorage.setItem('dd_team_slots_v2', JSON.stringify(slots));
    } catch {
      // ignore storage errors
    }
  };

  const handleResetTeamSlots = () => {
    setTeamSlots(DEFAULT_TEAM_SLOTS);
    try {
      localStorage.removeItem('dd_team_slots_v2');
    } catch {
      // ignore
    }
  };

  const handleUpdateContactSlots = (slots: ContactChannelSlot[]) => {
    setContactSlots(slots);
    try {
      localStorage.setItem('dd_contact_slots_v2', JSON.stringify(slots));
    } catch {
      // ignore
    }
  };

  const handleResetContactSlots = () => {
    setContactSlots(DEFAULT_CONTACT_SLOTS);
    try {
      localStorage.removeItem('dd_contact_slots_v2');
    } catch {
      // ignore
    }
  };

  const handleSaveEmbed = (key: PlatformKey, url: string) => {
    const next = { ...embeds, [key]: url };
    setEmbeds(next);
    try {
      localStorage.setItem('dd_edtech_embeds', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleRemoveEmbed = (key: PlatformKey) => {
    const next = { ...embeds };
    delete next[key];
    setEmbeds(next);
    try {
      localStorage.setItem('dd_edtech_embeds', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'english':
        return <EnglishPage onNavigate={handleNavigate} />;
      case 'arabic':
        return <ArabicPage onNavigate={handleNavigate} />;
      case 'formats':
        return <FormatsPage onNavigate={handleNavigate} />;
      case 'interactive':
        return (
          <InteractivePage
            onNavigate={handleNavigate}
            embeds={embeds}
            onSaveEmbed={handleSaveEmbed}
            onRemoveEmbed={handleRemoveEmbed}
          />
        );
      case 'about':
        return (
          <AboutPage
            onNavigate={handleNavigate}
            teamSlots={teamSlots}
            onUpdateTeamSlots={handleUpdateTeamSlots}
            onResetTeamSlots={handleResetTeamSlots}
          />
        );
      case 'contacts':
        return (
          <ContactsPage
            prefill={prefill}
            onClearPrefill={() => setPrefill(null)}
            onNavigate={handleNavigate}
            teamSlots={teamSlots}
            contactSlots={contactSlots}
            onUpdateContactSlots={handleUpdateContactSlots}
            onResetContactSlots={handleResetContactSlots}
          />
        );
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F9F7F3] text-[#2D332B]">
      <Header currentPage={currentPage} onNavigate={(page) => handleNavigate(page)} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer
        onNavigate={(page) => handleNavigate(page)}
        contactSlots={contactSlots}
      />
    </div>
  );
}
