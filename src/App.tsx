import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CoursesSection } from './components/CoursesSection';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HistorySection } from './components/HistorySection';
import { MotionProvider } from './components/MotionConfigWrapper';

export default function App() {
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
          <CoursesSection />
          <ContactSection />
        </main>

        <Footer />
        <FloatingWhatsAppButton />
      </div>
    </MotionProvider>
  );
}
