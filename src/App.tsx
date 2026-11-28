import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { CookieConsent } from './components/CookieConsent';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { NewsletterBox } from './components/NewsletterBox';
import { StickyFooterAd } from './components/StickyFooterAd';
import { ArticlePage } from './pages/ArticlePage';
import { CategoryPage } from './pages/CategoryPage';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  ContactPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/LegalAndInfoPages';
import { PlaybookPage } from './pages/PlaybookPage';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    if (path !== currentPath) {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('nairaledger_theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('nairaledger_theme', 'light');
      }
      return next;
    });
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    if (q.trim() && currentPath !== '/') {
      window.history.pushState({}, '', '/');
      setCurrentPath('/');
    }
  };

  const handleSearchSubmit = (q: string) => {
    setSearchQuery(q);
    if (currentPath !== '/') {
      navigate('/');
    }
  };

  const renderPage = () => {
    if (currentPath === '/' || currentPath === '') {
      return (
        <HomePage
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath.startsWith('/category/')) {
      const slug = currentPath.replace('/category/', '').split('/')[0];
      return <CategoryPage slug={slug} onNavigate={navigate} />;
    }

    if (currentPath.startsWith('/article/')) {
      const slug = currentPath.replace('/article/', '').split('/')[0];
      return <ArticlePage slug={slug} onNavigate={navigate} />;
    }

    if (currentPath === '/playbook') {
      return <PlaybookPage />;
    }

    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }

    if (currentPath === '/contact') {
      return <ContactPage />;
    }

    if (currentPath === '/privacy-policy') {
      return <PrivacyPolicyPage />;
    }

    if (currentPath === '/terms') {
      return <TermsPage />;
    }

    return (
      <HomePage
        searchQuery={searchQuery}
        onClearSearch={() => setSearchQuery('')}
        onNavigate={navigate}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917] dark:bg-[#111210] dark:text-[#F4F2ED] transition-colors">
      <Header
        currentPath={currentPath}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onSearchSubmit={handleSearchSubmit}
        onNavigate={navigate}
        onOpenSubscribe={() => setSubscribeOpen(true)}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <div className="flex-1">{renderPage()}</div>

      <Footer onNavigate={navigate} />

      <StickyFooterAd onNavigatePlaybook={() => navigate('/playbook')} />
      <CookieConsent onNavigatePrivacy={() => navigate('/privacy-policy')} />

      {/* User-triggered Subscribe Modal */}
      {subscribeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Subscribe to NairaLedger newsletter"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setSubscribeOpen(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-lg bg-[#FBF9F5] dark:bg-[#181A17] border border-stone-200 dark:border-stone-800 p-2 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSubscribeOpen(false)}
              aria-label="Close subscription dialog"
              className="absolute top-4 right-4 h-8 w-8 inline-flex items-center justify-center rounded-md text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <NewsletterBox />
          </div>
        </div>
      )}
    </div>
  );
}
