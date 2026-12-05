import { Globe } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import i18n, { SUPPORTED_LANGUAGES, type LangCode } from '@/i18n'

export function LanguageSwitcher() {
  const { i18n: i18nInstance } = useTranslation()
  const current = (i18nInstance.language?.slice(0, 2) || 'pt') as LangCode

  function handleChange(code: LangCode) {
    i18n.changeLanguage(code)
    try {
      localStorage.setItem('farmplans3d:lang', code)
    } catch {
      // ignore
    }
  }

  return (
    <div
      className="inline-flex items-center gap-0.5 rounded-lg border border-[#E5E0D5] bg-[#F3F1EA] p-0.5"
      role="group"
      aria-label="Language selector"
    >
      <Globe className="mx-1.5 hidden h-3.5 w-3.5 text-[#55615B] sm:block" />
      {SUPPORTED_LANGUAGES.map((lang) => (
        <button
          key={lang.code}
          type="button"
          onClick={() => handleChange(lang.code)}
          title={lang.label}
          className={[
            'cursor-pointer rounded-md px-2 py-1 text-[11px] font-semibold tracking-wide transition-colors',
            current === lang.code
              ? 'bg-white text-[#1B4332] shadow-xs'
              : 'text-[#55615B] hover:text-[#18201C]',
          ].join(' ')}
        >
          {lang.code.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
