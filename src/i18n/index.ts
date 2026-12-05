import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './locales/en.json'
import es from './locales/es.json'
import pt from './locales/pt.json'

export const SUPPORTED_LANGUAGES = [
  { code: 'pt', label: 'Português', flag: '🇧🇷' },
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
] as const

export type LangCode = 'pt' | 'en' | 'es'

function detectInitialLang(): LangCode {
  try {
    const stored = localStorage.getItem('farmplans3d:lang')
    if (stored === 'en' || stored === 'es' || stored === 'pt') return stored
    const browser = navigator.language.slice(0, 2).toLowerCase()
    if (browser === 'es') return 'es'
    if (browser === 'en') return 'en'
  } catch {
    // ignore
  }
  return 'pt'
}

i18n.use(initReactI18next).init({
  resources: {
    pt: { translation: pt },
    en: { translation: en },
    es: { translation: es },
  },
  lng: detectInitialLang(),
  fallbackLng: 'pt',
  interpolation: { escapeValue: false },
})

if (typeof document !== 'undefined') {
  document.documentElement.lang = i18n.language
  i18n.on('languageChanged', (lng) => {
    document.documentElement.lang = lng
  })
}

export default i18n
