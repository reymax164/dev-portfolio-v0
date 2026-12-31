import { useEffect, useRef, useState } from 'react';
import { Award, ChevronDown, ExternalLink, X } from 'lucide-react';
import { certifications } from '../../data/portfolioData';
import type { Certification } from '../../types/portfolio';

export function CertificationsSection() {
  const [showAll, setShowAll] = useState(false);
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const visibleCertifications = showAll ? certifications : certifications.slice(0, 4);

  useEffect(() => {
    if (!selectedCert) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [selectedCert]);

  const closeModal = () => setSelectedCert(null);

  return (
    <section id="certifications" className="section-shell bg-slate-950 text-white">
      <div className="site-container">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <header data-reveal>
            <span className="section-kicker text-emerald-300">Credentials & training</span>
            <h2 className="section-title text-white">Proof of <span className="section-title--serif text-emerald-300">continued growth.</span></h2>
            <p className="section-copy text-slate-400">Certifications and recognitions across cloud, development, cybersecurity, and technology competitions.</p>
            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-bold text-slate-300">
              <Award className="size-4 text-emerald-300" /> {certifications.length} verified credentials
            </div>
          </header>

          <div data-reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {visibleCertifications.map((certification, index) => (
                <button
                  key={certification.id}
                  type="button"
                  onClick={(event) => {
                    triggerRef.current = event.currentTarget;
                    setSelectedCert(certification);
                  }}
                  className={`group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 text-left transition-transform hover:-translate-y-1 ${index === 0 && showAll ? 'sm:col-span-2' : ''}`}
                >
                  <div className={`${index === 0 && showAll ? 'aspect-[2/1]' : 'aspect-[4/3]'} overflow-hidden bg-slate-800`}>
                    <img src={certification.imageUrl} alt="" className="size-full object-cover opacity-75 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/15 to-transparent" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-emerald-300">{certification.issuer} · {certification.date}</p>
                    <div className="mt-2 flex items-end justify-between gap-4">
                      <h3 className="text-lg leading-snug font-bold text-white">{certification.title}</h3>
                      <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 transition-colors group-hover:bg-emerald-400 group-hover:text-slate-950"><ExternalLink className="size-4" /></span>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {certifications.length > 4 && (
              <button
                type="button"
                onClick={() => setShowAll((current) => !current)}
                className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-emerald-300"
                aria-expanded={showAll}
              >
                {showAll ? 'Show featured credentials' : `View all ${certifications.length} credentials`}
                <ChevronDown className={`size-4 transition-transform ${showAll ? 'rotate-180' : ''}`} />
              </button>
            )}
          </div>
        </div>
      </div>

      {selectedCert && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-slate-950/85 p-4 backdrop-blur-md" onMouseDown={closeModal}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-title"
            className="surface-card max-h-[92vh] w-full max-w-4xl overflow-hidden bg-white"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 p-5 sm:p-6 dark:border-slate-800">
              <div>
                <h3 id="certificate-title" className="text-xl font-bold text-slate-950 dark:text-white">{selectedCert.title}</h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{selectedCert.issuer} · {selectedCert.date}</p>
              </div>
              <button ref={closeButtonRef} type="button" onClick={closeModal} className="grid size-10 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200" aria-label="Close certificate preview">
                <X className="size-5" />
              </button>
            </div>
            <div className="max-h-[74vh] overflow-auto bg-slate-100 p-3 sm:p-6 dark:bg-slate-950">
              <img src={selectedCert.imageUrl} alt={`${selectedCert.title} certificate`} className="mx-auto max-h-[68vh] w-auto max-w-full rounded-lg object-contain shadow-xl" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
