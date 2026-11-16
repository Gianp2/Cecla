import type { ContactData } from '../types/institution';

/**
 * Archivo editable de contacto, horarios, redes y ubicación.
 */
export const CONTACT_DATA: ContactData = {
  sectionKicker: 'Contacto y ubicación',
  sectionTitle: 'Estamos para ayudarte',
  sectionSubtitle:
    'Comunicate con CECLA N.º 111 para consultar sobre cursos vigentes, requisitos o atención presencial.',
  institutionName: 'CECLA N.º 111',
  address: 'Cortada 17 bis 615',
  addressNote: 'Las Parejas, Santa Fe',
  locality: 'Las Parejas, Santa Fe, Argentina',
  phoneDisplay: '03471-489717',
  phoneHref: 'tel:+543471489717',
  phoneSourceNote: 'Línea institucional registrada',
  email: 'cecla111_lasparejas@santafe.edu.ar',
  emailHref: 'mailto:cecla111_lasparejas@santafe.edu.ar',
  googleMapsShareUrl: 'https://share.google/DONBKzEp2C4AQz1js',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Cortada+17+bis+615,+Las+Parejas,+Santa+Fe,+Argentina&t=&z=16&ie=UTF8&iwloc=&output=embed',
  social: {
    instagramUrl:
      'https://www.instagram.com/cecla_111?dlrf=MWZ5NXV5dXd5NmFjeg==',
    instagramHandle: '@cecla_111',
    facebookUrl: 'https://www.facebook.com/share/1JKzN4WBJF/',
    facebookLabel: 'CECLA N.º 111',
  },
  officeHours: {
    statusNote: 'Confirmar días y horarios de secretaría por teléfono o correo.',
    entries: [
      {
        days: 'Lunes a viernes',
        hours: 'Horario a confirmar con la institución',
        confirmed: false,
      },
    ],
  },
};
