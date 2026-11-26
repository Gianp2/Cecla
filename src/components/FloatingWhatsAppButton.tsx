import { motion, useReducedMotion } from 'motion/react';
import { buildWhatsAppUrl } from '../data/contact';
import { INSTITUTIONAL_EASE } from './MotionConfigWrapper';
import { WhatsAppIcon } from './SocialIcons';

export function FloatingWhatsAppButton() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp a CECLA N.º 111"
      title="Consultar por WhatsApp"
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.3, ease: INSTITUTIONAL_EASE }}
      className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#12733B] text-white shadow-[0_10px_28px_-6px_rgba(18,115,59,0.55)] ring-2 ring-white/90 transition-all duration-200 hover:scale-105 hover:bg-[#0D5B2E] active:scale-95"
    >
      <WhatsAppIcon className="h-5 w-5" />
    </motion.a>
  );
}
