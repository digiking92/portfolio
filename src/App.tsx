import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Footer from './components/Footer';
import ContactModal, { type ContactIntent } from './components/ContactModal';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import WorkPage from './pages/WorkPage';
import ContactPage from './pages/ContactPage';

export type OpenContact = (intent?: ContactIntent) => void;

export default function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [contactTab, setContactTab] = useState<ContactIntent>('book');

  const handleOpenContact: OpenContact = (intent = 'book') => {
    setContactTab(intent);
    setIsContactModalOpen(true);
  };
  const handleCloseContact = () => setIsContactModalOpen(false);

  return (
    <ThemeProvider>
      <BrowserRouter>
          <div className="min-h-screen bg-bg text-fg font-sans selection:bg-brand-green/25 selection:text-fg transition-colors duration-300">
            <Header onContactClick={handleOpenContact} />
            <main>
              <Routes>
                <Route path="/" element={<HomePage onContactClick={handleOpenContact} />} />
                <Route path="/about" element={<AboutPage onContactClick={handleOpenContact} />} />
                <Route
                  path="/services"
                  element={<ServicesPage onContactClick={handleOpenContact} />}
                />
                <Route path="/work" element={<WorkPage onContactClick={handleOpenContact} />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route
                  path="*"
                  element={
                    <section className="section-navy pt-40 pb-28 px-6 text-center">
                      <h1 className="text-4xl sm:text-6xl font-display font-extrabold text-white">This page does not exist.</h1>
                      <p className="mt-4 text-white/70">The buyer path should never end in a dead end. Start again from home.</p>
                      <Link to="/" className="mt-8 inline-flex px-7 py-4 bg-brand-yellow text-brand-navy font-bold text-sm uppercase tracking-wider rounded-md">Back to home</Link>
                    </section>
                  }
                />
              </Routes>
            </main>
            <Footer onContactClick={handleOpenContact} />
            <ContactModal
              isOpen={isContactModalOpen}
              onClose={handleCloseContact}
              initialTab={contactTab}
            />
          </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
