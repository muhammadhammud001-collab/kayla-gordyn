import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_TEMPLATES } from '../utils/whatsapp';

interface ManorPrimaryButtonProps {
  label: string;
  href?: string;
  to?: string;
  whatsappMessage?: string;
  fullWidth?: boolean;
  onDark?: boolean;
  id?: string;
  onClick?: () => void;
}

const ArrowBox: React.FC = () => (
  <span className="btn-manor-primary__box" aria-hidden="true">
    <span className="btn-manor-primary__arrow-clone">
      <ArrowRight size={15} strokeWidth={1.9} />
    </span>
    <span className="btn-manor-primary__arrow-main">
      <ArrowRight size={15} strokeWidth={1.9} />
    </span>
  </span>
);

export const ManorPrimaryButton: React.FC<ManorPrimaryButtonProps> = ({
  label,
  href,
  to,
  whatsappMessage,
  fullWidth = false,
  onDark = false,
  id,
  onClick,
}) => {
  const classes = [
    'btn-manor-primary',
    fullWidth ? 'btn-manor-primary--full' : '',
    onDark ? 'btn-manor-primary--on-dark' : '',
  ]
    .filter(Boolean)
    .join(' ');

  if (to) {
    return (
      <Link to={to} className={classes} id={id} onClick={onClick}>
        <span className="btn-manor-primary__label">{label}</span>
        <ArrowBox />
      </Link>
    );
  }

  const targetHref = href ?? buildWhatsAppUrl(whatsappMessage ?? WHATSAPP_TEMPLATES.general);

  return (
    <a
      href={targetHref}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
      id={id}
      onClick={onClick}
    >
      <span className="btn-manor-primary__label">{label}</span>
      <ArrowBox />
    </a>
  );
};

interface ManorSecondaryLinkProps {
  label: string;
  to?: string;
  href?: string;
  id?: string;
}

export const ManorSecondaryLink: React.FC<ManorSecondaryLinkProps> = ({
  label,
  to,
  href,
  id,
}) => {
  const content = (
    <>
      <span>{label}</span>
      <span className="btn-manor-secondary__icon" aria-hidden="true">
        <ArrowUpRight size={18} strokeWidth={1.8} />
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className="btn-manor-secondary" id={id}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href ?? '#'}
      target="_blank"
      rel="noopener noreferrer"
      className="btn-manor-secondary"
      id={id}
    >
      {content}
    </a>
  );
};

interface WhatsAppCTAButtonProps {
  message?: string;
  label?: string;
  fullWidth?: boolean;
  onDark?: boolean;
  id?: string;
}

export const WhatsAppCTAButton: React.FC<WhatsAppCTAButtonProps> = ({
  message = WHATSAPP_TEMPLATES.general,
  label = 'Konsultasi via WhatsApp',
  fullWidth = false,
  onDark = false,
  id,
}) => {
  return (
    <ManorPrimaryButton
      label={label}
      whatsappMessage={message}
      fullWidth={fullWidth}
      onDark={onDark}
      id={id}
    />
  );
};

export const FloatingWhatsAppButton: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 280);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={buildWhatsAppUrl(WHATSAPP_TEMPLATES.general)}
      target="_blank"
      rel="noopener noreferrer"
      className={`m-floating-wa ${visible ? 'm-floating-wa--visible' : ''}`.trim()}
      aria-label="Konsultasi langsung dengan Kayla Gordyn melalui WhatsApp"
      id="floating-whatsapp-cta"
    >
      <span className="m-floating-wa__dot" aria-hidden="true">
        <MessageCircle size={14} strokeWidth={2.2} />
      </span>
      <span>Chat WhatsApp</span>
    </a>
  );
};
