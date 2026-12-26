import { useTranslation } from 'react-i18next';
import { SITE_EMAIL, WHATSAPP_NUMBER } from '../data/site';
import { trackEvent } from '../lib/analytics';

interface SendStepProps {
  name: string;
  subject: string;
  /** Label and value pairs; empty values are left out. */
  fields: Array<[label: string, value: string]>;
  onEdit: () => void;
}

/** The site has no server: the visitor sends the prepared message from their own email or WhatsApp. */
export default function SendStep({ name, subject, fields, onEdit }: SendStepProps) {
  const { t } = useTranslation();
  const body = fields.filter(([, v]) => v.trim()).map(([label, v]) => `${label}: ${v.trim()}`).join('\n');
  const button = 'px-7 py-3.5 text-xs font-accent font-semibold uppercase tracking-[0.16em]';

  return (
    <div role="status" className="text-center py-10 flex flex-col items-center">
      <div className="relative mb-6 flex items-end justify-center">
        <div aria-hidden="true" className="absolute bottom-1 w-32 h-32 rounded-full bg-brand-accent border-2 border-brand-ink" />
        <img
          src="/manga/mascot-paperplane.webp"
          alt=""
          width={520}
          height={576}
          className="relative z-10 w-40 h-auto object-contain block select-none pointer-events-none"
        />
      </div>
      <h2 className="text-3xl md:text-4xl font-display uppercase text-brand-ink mb-3">{t('send.title')}</h2>
      <p className="font-sans text-sm md:text-base text-brand-secondary max-w-md leading-relaxed mb-8">
        {t('send.desc', { name })}
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {WHATSAPP_NUMBER && (
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('lead_send', { channel: 'whatsapp' })}
            className={`btn-lime ${button}`}
          >
            {t('send.whatsapp')}
          </a>
        )}
        <a
          href={`mailto:${SITE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}
          onClick={() => trackEvent('lead_send', { channel: 'email' })}
          className={`${WHATSAPP_NUMBER ? 'btn-outline' : 'btn-lime'} ${button}`}
        >
          {t('send.email')}
        </a>
        <button type="button" onClick={onEdit} className={`btn-outline ${button}`}>
          {t('send.edit')}
        </button>
      </div>
      <p className="font-sans text-sm text-brand-secondary mt-6">
        {t('send.manual')} <strong className="text-brand-ink select-all">{SITE_EMAIL}</strong>
      </p>
    </div>
  );
}
