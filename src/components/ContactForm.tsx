import React, { useState } from 'react';
import { buildConsultationMessage, buildWhatsAppUrl } from '../utils/whatsapp';

const PRODUCT_CHECKBOXES = [
  'Gordyn Custom',
  'Blackout',
  'Vitrase',
  'Window Blinds',
  'Wallpaper & Wallfoam',
  'Pemasangan & Survei',
];

interface FormErrors {
  name?: string;
  customerPhone?: string;
  location?: string;
  message?: string;
}

/**
 * 1:1 Recreation of Manor Interiors' `#637E76` right-column Contact Form:
 * - Light display title + subtitle
 * - 2x2 48px transparent white-outlined inputs
 * - 92px transparent white-outlined Message textarea
 * - 2-column grid of 20x20 white-outlined checkboxes ("Kebutuhan produk Anda")
 * - Full-width 54px `#C69774` SUBMIT button launching WhatsApp consultation
 */
export const ContactForm: React.FC = () => {
  const [name, setName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [location, setLocation] = useState('');
  const [roomNote, setRoomNote] = useState('');
  const [selectedProducts, setSelectedProducts] = useState<string[]>(['Gordyn Custom']);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const toggleProduct = (item: string) => {
    setSelectedProducts((prev) =>
      prev.includes(item) ? prev.filter((p) => p !== item) : [...prev, item]
    );
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) {
      next.name = 'Mohon isi nama Anda.';
    }
    if (!customerPhone.trim()) {
      next.customerPhone = 'Mohon cantumkan nomor WhatsApp Anda.';
    } else if (!/^[0-9+\-\s()]{8,20}$/.test(customerPhone.trim())) {
      next.customerPhone = 'Format nomor WhatsApp belum sesuai.';
    }
    if (!location.trim()) {
      next.location = 'Mohon cantumkan area atau kecamatan lokasi Anda.';
    }
    if (!message.trim()) {
      next.message = 'Mohon tuliskan deskripsi singkat kebutuhan ruangan atau jendela Anda.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const chosenNeed =
      selectedProducts.length > 0 ? selectedProducts.join(', ') : 'Konsultasi Lainnya';
    const combinedMessage = roomNote.trim()
      ? `${message.trim()} (Ruangan/Jendela: ${roomNote.trim()})`
      : message.trim();

    const formatted = buildConsultationMessage({
      name,
      customerPhone,
      location,
      productNeed: chosenNeed,
      message: combinedMessage,
    });

    const whatsappUrl = buildWhatsAppUrl(formatted);
    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="m-contact-right">
      <h2 className="m-contact-right__title">
        Punya ruangan yang ingin dipercantik? Mari berdiskusi!
      </h2>
      <p className="m-contact-right__sub">
        Ceritakan kebutuhan gorden, blinds, atau dekorasi dinding Anda—pesan konsultasi akan
        tersusun otomatis ke WhatsApp Kayla Gordyn.
      </p>

      <form onSubmit={handleSubmit} noValidate id="whatsapp-consultation-form">
        <div className="m-form-grid-2">
          <div>
            <label htmlFor="consult-name" className="skip-link">
              Nama Lengkap
            </label>
            <input
              id="consult-name"
              name="name"
              type="text"
              placeholder="Nama Lengkap*"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              className="m-input"
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && (
              <p className="m-form-error" role="alert">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="consult-phone" className="skip-link">
              Nomor WhatsApp
            </label>
            <input
              id="consult-phone"
              name="customerPhone"
              type="tel"
              placeholder="Nomor WhatsApp* (mis. 0812xxxx)"
              value={customerPhone}
              onChange={(e) => {
                setCustomerPhone(e.target.value);
                if (errors.customerPhone)
                  setErrors((prev) => ({ ...prev, customerPhone: undefined }));
              }}
              className="m-input"
              aria-invalid={Boolean(errors.customerPhone)}
            />
            {errors.customerPhone && (
              <p className="m-form-error" role="alert">
                {errors.customerPhone}
              </p>
            )}
          </div>
        </div>

        <div className="m-form-grid-2">
          <div>
            <label htmlFor="consult-location" className="skip-link">
              Lokasi atau Kecamatan
            </label>
            <input
              id="consult-location"
              name="location"
              type="text"
              placeholder="Lokasi / Kecamatan* (mis. Mertoyudan)"
              value={location}
              onChange={(e) => {
                setLocation(e.target.value);
                if (errors.location) setErrors((prev) => ({ ...prev, location: undefined }));
              }}
              className="m-input"
              aria-invalid={Boolean(errors.location)}
            />
            {errors.location && (
              <p className="m-form-error" role="alert">
                {errors.location}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="consult-room" className="skip-link">
              Jenis Ruangan atau Jumlah Jendela
            </label>
            <input
              id="consult-room"
              name="roomNote"
              type="text"
              placeholder="Ruang Tamu / Kamar / Kantor (Opsional)"
              value={roomNote}
              onChange={(e) => setRoomNote(e.target.value)}
              className="m-input"
            />
          </div>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label htmlFor="consult-message" className="skip-link">
            Pesan atau Deskripsi Kebutuhan
          </label>
          <textarea
            id="consult-message"
            name="message"
            placeholder="Pesan atau perkiraan ukuran jendela & warna yang diinginkan*"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
            }}
            className="m-textarea"
            aria-invalid={Boolean(errors.message)}
          />
          {errors.message && (
            <p className="m-form-error" role="alert">
              {errors.message}
            </p>
          )}
        </div>

        <div>
          <p style={{ fontSize: '16px', fontWeight: 500, color: 'var(--ink-white)' }}>
            Apa yang bisa kami bantu untuk ruang Anda?
          </p>
          <div className="m-checkbox-grid">
            {PRODUCT_CHECKBOXES.map((option) => (
              <label key={option} className="m-checkbox-label">
                <input
                  type="checkbox"
                  className="m-checkbox-input"
                  checked={selectedProducts.includes(option)}
                  onChange={() => toggleProduct(option)}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </div>

        <button type="submit" className="m-submit-btn" id="submit-whatsapp-consultation">
          KIRIM VIA WHATSAPP
        </button>

        {submittedUrl && (
          <p
            role="status"
            style={{
              marginTop: '14px',
              padding: '10px 14px',
              border: '1px solid rgba(247, 247, 247, 0.45)',
              fontSize: '14px',
              color: 'var(--ink-white)',
            }}
          >
            Pesan konsultasi telah disiapkan. Jika WhatsApp belum terbuka otomatis,{' '}
            <a
              href={submittedUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'underline', fontWeight: 600 }}
            >
              klik di sini untuk membuka WhatsApp
            </a>
            .
          </p>
        )}
      </form>
    </div>
  );
};
