import { useTranslation } from 'react-i18next'
import type { TutorialIllustrationType } from '@/types/project'

export function StepIllustration({ type }: { type: TutorialIllustrationType }) {
  const { t } = useTranslation()

  return (
    <div className="overflow-hidden rounded-xl border border-[#E5E0D5] bg-[#FAF9F5]">
      <svg viewBox="0 0 280 150" className="h-auto w-full" role="img" aria-label={`${t('tutorial.step')} ${type}`}>
        <rect width="280" height="150" fill="#F7F5EE" />
        <line x1="20" y1="125" x2="260" y2="125" stroke="#8B5E3C" strokeWidth="2" />

        {type === 'site' && (
          <g>
            <rect x="65" y="70" width="150" height="55" fill="#E3EDE5" stroke="#1B4332" strokeWidth="1.5" strokeDasharray="5 3" />
            <line x1="65" y1="70" x2="215" y2="125" stroke="#2D6A4F" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="215" y1="70" x2="65" y2="125" stroke="#2D6A4F" strokeWidth="1" strokeDasharray="3 3" />
            {[65, 215].map((x) => (
              <rect key={x} x={x - 3} y="60" width="6" height="22" fill="#8B5E3C" />
            ))}
            <text x="140" y="45" textAnchor="middle" fontSize="10" fill="#1B4332" fontWeight="600">
              {t('tutorial.siteCheck')}
            </text>
          </g>
        )}

        {type === 'base' && (
          <g>
            <rect x="58" y="108" width="22" height="17" fill="#B8B7B0" stroke="#6E7771" />
            <rect x="200" y="108" width="22" height="17" fill="#B8B7B0" stroke="#6E7771" />
            <rect x="55" y="96" width="170" height="12" fill="#D4B187" stroke="#6F4E37" strokeWidth="1.5" />
            <rect x="115" y="84" width="50" height="8" rx="2" fill="#2D6A4F" />
            <circle cx="140" cy="88" r="2.5" fill="#FFFFFF" />
          </g>
        )}

        {type === 'frame' && (
          <g>
            {[65, 138, 210].map((x) => (
              <rect key={x} x={x} y="48" width="8" height="77" fill="#8B5E3C" />
            ))}
            <rect x="65" y="48" width="153" height="8" fill="#8B5E3C" />
            <polygon points="58,48 141,22 224,48" fill="none" stroke="#6F4E37" strokeWidth="4" />
          </g>
        )}

        {type === 'walls' && (
          <g>
            <rect x="65" y="48" width="150" height="77" fill="#D4B187" stroke="#6F4E37" strokeWidth="1.5" />
            {[64, 80, 96, 112].map((y) => (
              <line key={y} x1="65" y1={y} x2="215" y2={y} stroke="#8B5E3C" strokeWidth="1" />
            ))}
            <rect x="152" y="64" width="42" height="45" fill="#F7F5EE" stroke="#1B4332" strokeWidth="1.5" />
          </g>
        )}

        {type === 'roof' && (
          <g>
            <rect x="75" y="62" width="130" height="63" fill="#E6DFD3" stroke="#8B5E3C" strokeWidth="1.2" />
            <polygon points="50,65 140,26 230,65" fill="#A85139" stroke="#7B3624" strokeWidth="2" />
            <line x1="140" y1="26" x2="140" y2="18" stroke="#1B4332" strokeWidth="2" />
          </g>
        )}

        {type === 'doors' && (
          <g>
            <rect x="65" y="46" width="70" height="79" fill="#D4B187" stroke="#6F4E37" strokeWidth="1.5" />
            <rect x="135" y="46" width="80" height="79" fill="#E4EFE8" stroke="#1B4332" strokeWidth="2" />
            {[155, 175, 195].map((x) => (
              <line key={x} x1={x} y1="46" x2={x} y2="125" stroke="#5E6E66" strokeWidth="0.9" />
            ))}
            {[66, 86, 106].map((y) => (
              <line key={y} x1="135" y1={y} x2="215" y2={y} stroke="#5E6E66" strokeWidth="0.9" />
            ))}
            <rect x="86" y="62" width="32" height="58" fill="#8B5E3C" />
            <circle cx="112" cy="92" r="2.5" fill="#F3F1EA" />
          </g>
        )}

        {type === 'interior' && (
          <g>
            <rect x="65" y="46" width="150" height="79" fill="#F2E9DA" stroke="#6F4E37" strokeWidth="1.5" />
            <rect x="78" y="84" width="42" height="28" fill="#C8A27A" stroke="#6F4E37" />
            <line x1="140" y1="98" x2="198" y2="72" stroke="#8B5E3C" strokeWidth="4" />
            <circle cx="152" cy="70" r="4" fill="#1B4332" />
            <circle cx="172" cy="60" r="4" fill="#1B4332" />
          </g>
        )}

        {type === 'finish' && (
          <g>
            <rect x="72" y="56" width="136" height="69" fill="#D4B187" stroke="#1B4332" strokeWidth="1.5" />
            <polygon points="62,56 140,26 218,56" fill="#2D6A4F" stroke="#1B4332" strokeWidth="1.5" />
            <circle cx="215" cy="40" r="14" fill="#1B4332" />
            <path d="M 209 40 L 213 44 L 222 35" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  )
}
