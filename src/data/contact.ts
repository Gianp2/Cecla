import type { ContactData } from '../types/institution';
import { SOCIAL_LINKS } from './social';

/**
 * Archivo editable de contacto, horarios, redes y ubicación de CECLA N.º 111.
 *
 * NOTAS INTERNAS DE MANTENIMIENTO (no se muestran en la web pública):
 * - Verificar si corresponde publicar "Cortada 17 Bis 615" o "Avenida 17 615".
 * - WhatsApp: configurado con la línea institucional (03471-489717). Reemplazar
 *   `whatsappNumber` si la institución habilita una línea móvil exclusiva (ej. 5493471XXXXXX).
 * - Horario: existe una mención pública de lunes a viernes de 18:00 a 23:00;
 *   activar en `officeHours.entries` con `confirmed: true` solo cuando la
 *   institución confirme los horarios oficiales de atención administrativa.
 */
export const CONTACT_DATA: ContactData = {
  sectionKicker: 'Contacto y ubicación',
  sectionTitle: 'Estamos para ayudarte',
  sectionSubtitle:
    'Acercate a nuestra sede o comunicate por los canales oficiales para atención administrativa, consultas y seguimiento.',
  institutionName: 'CECLA N.º 111',
  address: 'Cortada 17 Bis 615',
  locality: 'Las Parejas, Santa Fe, Argentina',
  phoneDisplay: '03471-489717',
  phoneHref: 'tel:+543471489717',
  whatsappNumber: '543471489717',
  email: 'cecla111_lasparejas@santafe.edu.ar',
  emailHref: 'mailto:cecla111_lasparejas@santafe.edu.ar',
  googleMapsShareUrl: 'https://share.google/DONBKzEp2C4AQz1js',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Cortada+17+bis+615,+Las+Parejas,+Santa+Fe,+Argentina&t=&z=16&ie=UTF8&iwloc=&output=embed',
  social: SOCIAL_LINKS,
  officeHours: {
    entries: [
      {
        days: 'Lunes a viernes',
        hours: '18:00 a 23:00',
        confirmed: false,
      },
    ],
  },
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMessage =
    'Hola, quisiera recibir información sobre las inscripciones y capacitaciones en CECLA N.º 111.';
  return `https://wa.me/${CONTACT_DATA.whatsappNumber}?text=${encodeURIComponent(
    customMessage || defaultMessage
  )}`;
}

export function buildWhatsAppCourseUrl(courseName: string): string {
  return buildWhatsAppUrl(
    `Hola, me gustaría inscribirme o recibir más información sobre el curso "${courseName}" en CECLA N.º 111.`
  );
}
