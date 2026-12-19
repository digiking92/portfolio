import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Mail, MapPin, X } from 'lucide-react';
import { BRAND, CONTACT } from '../data/ctopData';
import EnquiryForm from './EnquiryForm';

export type ContactIntent = 'message' | 'book';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: ContactIntent;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Request a diagnosis">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/70 backdrop-blur-md" />
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-surface border border-line shadow-2xl">
            <button type="button" onClick={onClose} className="absolute top-5 right-5 p-2.5 rounded-full bg-fg/10 text-muted hover:text-fg cursor-pointer z-10" aria-label="Close">
              <X className="w-5 h-5" />
            </button>
            <div className="grid md:grid-cols-12">
              <div className="md:col-span-5 bg-bg-elevated p-8 md:p-10 border-b md:border-b-0 md:border-r border-line">
                <p className="brand-label text-brand-green mb-4">Start with a diagnosis</p>
                <h2 className="text-3xl font-display font-extrabold text-fg leading-tight">{CONTACT.headline}</h2>
                <p className="text-muted text-sm leading-relaxed mt-4">{CONTACT.body}</p>
                <div className="mt-8 space-y-4 text-sm">
                  <a href={`mailto:${BRAND.email}`} className="flex items-center gap-3 text-fg hover:text-brand-green break-all"><Mail className="w-4 h-4 text-brand-green shrink-0" />{BRAND.email}</a>
                  <p className="flex items-center gap-3 text-muted"><MapPin className="w-4 h-4 text-brand-green shrink-0" />{BRAND.location}</p>
                </div>
              </div>
              <div className="md:col-span-7 p-6 sm:p-8 md:p-10">
                <EnquiryForm compact />
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
