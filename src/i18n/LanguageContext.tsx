import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { en } from './en';
import { vi } from './vi';
import type { Language, TranslationCatalog } from './types';

const STORAGE_KEY = 'rowea-lang';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationCatalog;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const CATALOGS: Record<Language, TranslationCatalog> = { en, vi };

/**
 * Detects initial language strictly on first visit when no saved user choice exists.
 * Vietnamese browser preferences resolve to 'vi'; English and all other locales default to 'en'.
 */
export function detectBrowserLanguage(): Language {
  if (typeof navigator === 'undefined') {
    return 'en';
  }
  const candidates =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language];

  for (const locale of candidates) {
    if (typeof locale === 'string' && locale.trim().toLowerCase().startsWith('vi')) {
      return 'vi';
    }
  }
  return 'en';
}

export function LanguageProvider({
  children,
  initialLanguage = 'en',
}: {
  children: ReactNode;
  initialLanguage?: Language;
}) {
  const [language, setLanguageState] = useState<Language>(initialLanguage);

  useEffect(() => {
    let resolved: Language = initialLanguage;

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'vi') {
        resolved = saved;
      } else {
        resolved = detectBrowserLanguage();
      }
    } catch {
      resolved = detectBrowserLanguage();
    }

    setLanguageState(resolved);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = resolved;
    }
  }, [initialLanguage]);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures in restricted browser modes
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next;
    }
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: CATALOGS[language],
    }),
    [language, setLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
