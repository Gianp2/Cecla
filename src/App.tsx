import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CoursesSection } from './components/CoursesSection';
import { EnrollmentBanner } from './components/EnrollmentBanner';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HistorySection } from './components/HistorySection';
import { MotionProvider } from './components/MotionConfigWrapper';
import { scrollToSection } from './utils/navigation';

interface PrefillRequest {
  subject: string;
  message: string;
  nonce: number;
}

export default function App() {
  const [prefillRequest, setPrefillRequest] = useState<PrefillRequest | null>(
    null
  );

  const navigateToContactWithPrefill = (subject: string, message: string) => {
    setPrefillRequest({
      subject,
      message,
      nonce: Date.now(),
    });
    window.requestAnimationFrame(() => {
      scrollToSection('#contacto');
    });
  };

  const handleInquireCourse = (courseName: string) => {
    navigateToContactWithPrefill(
      `Consulta por el curso: ${courseName}`,
      `Hola, me gustaría recibir información actualizada sobre el curso "${courseName}" (vigencia, días y horarios de cursado, requisitos y fechas de inscripción). Muchas gracias.`
    );
  };

  const handleConsultEnrollment = () => {
    navigateToContactWithPrefill(
      'Consulta sobre inscripciones en CECLA N.º 111',
      'Hola, quisiera consultar sobre los cursos vigentes, fechas de inscripción disponibles y documentación requerida para inscribirme en CECLA N.º 111. Muchas gracias.'
    );
  };

  return (
    <MotionProvider>
      <div className="min-h-screen flex flex-col overflow-x-clip bg-white text-slate-900">
        <a
          href="#contenido-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#0B2559] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Saltar al contenido principal
        </a>

        <Header />

        <main id="contenido-principal" className="flex-1">
          <Hero />
          <AboutSection />
          <HistorySection />
          <CoursesSection onInquireCourse={handleInquireCourse} />
          <EnrollmentBanner onConsultEnrollment={handleConsultEnrollment} />
          <ContactSection prefillRequest={prefillRequest} />
        </main>

        <Footer />
        <FloatingWhatsAppButton />
      </div>
    </MotionProvider>
  );
}
