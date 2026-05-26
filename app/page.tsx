"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  Shield, 
  Heart, 
  Users, 
  ChevronDown, 
  CheckCircle2, 
  Menu, 
  X, 
  Calendar, 
  MapPin, 
  Clock,
  Briefcase,
  Mail,
  Quote,
  Mic,
  PlayCircle
} from 'lucide-react';

const isWorkshopFull = (spots?: string) => {
  if (!spots) return false;
  const s = spots.trim().toLowerCase();
  return s === "0" || s === "plno" || s === "plně obsazeno";
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="fixed w-full bg-bg-main/90 backdrop-blur-md z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-2xl font-semibold tracking-tight text-brand-500 hover:opacity-80 transition-opacity"
        >
          PlayFight<span className="text-white">.cz</span>
        </button>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/90">
          <a href="#o-metode" className="hover:text-brand-500 transition-colors">O metodě</a>
          <a href="#workshopy" className="hover:text-brand-500 transition-colors">Workshopy</a>
          <a href="#galerie" className="hover:text-brand-500 transition-colors">Galerie</a>
          <a href="#pro-firmy" className="hover:text-brand-500 transition-colors">Pro organizace</a>
          <a href="#tym" className="hover:text-brand-500 transition-colors">Tým</a>
          <a href="#workshopy" className="bg-brand-500 text-bg-main px-5 py-2.5 rounded-full hover:bg-brand-400 transition-colors font-semibold">
            Vybrat workshop
          </a>
        </div>
        <button className="md:hidden text-brand-500" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden absolute top-20 left-0 w-full bg-bg-main border-b border-white/10 px-6 py-4 flex flex-col gap-4 shadow-lg"
          >
            <a href="#o-metode" onClick={() => setIsOpen(false)} className="text-white/90 font-medium py-2">O metodě</a>
            <a href="#workshopy" onClick={() => setIsOpen(false)} className="text-white/90 font-medium py-2">Workshopy</a>
            <a href="#galerie" onClick={() => setIsOpen(false)} className="text-white/90 font-medium py-2">Galerie</a>
            <a href="#pro-firmy" onClick={() => setIsOpen(false)} className="text-white/90 font-medium py-2">Pro organizace</a>
            <a href="#tym" onClick={() => setIsOpen(false)} className="text-white/90 font-medium py-2">Tým</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isMediaOpen, setIsMediaOpen] = useState(false);

  const images = [
    "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=2000",
    "https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&q=80&w=2000",
    "https://images.unsplash.com/photo-1528715471531-08402cb4f68c?auto=format&fit=crop&q=80&w=2000"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0 bg-bg-main">
        {images.map((img, index) => (
          <motion.img
            key={img}
            src={img}
            initial={{ opacity: 0, scale: 1 }}
            animate={{ 
              opacity: currentImage === index ? 0.3 : 0,
              scale: currentImage === index ? 1.05 : 1
            }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-cover grayscale mix-blend-luminosity"
            referrerPolicy="no-referrer"
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-bg-main/40 via-bg-main/80 to-bg-main"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-semibold tracking-tight text-brand-500 leading-[1.1]"
        >
          Setkání v síle.<br/>
          <span className="text-white">Spojení v citlivosti.</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-8 text-lg md:text-xl text-white max-w-2xl mx-auto leading-relaxed"
        >
          PlayFight je bezpečný prostor pro vědomou práci s tělem a emocemi. 
          Objevte své hranice, probuďte vnitřní svobodu a zažijte opravdovost skrze pohyb.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#workshopy" className="w-full sm:w-auto bg-brand-500 text-bg-main px-8 py-4 rounded-full font-semibold hover:bg-brand-400 transition-colors flex items-center justify-center gap-2">
            Najít workshop <ArrowRight size={18} />
          </a>
          <button 
            onClick={() => setIsMediaOpen(true)}
            className="w-full sm:w-auto bg-white/5 text-white border border-white/20 px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
          >
            <Mic size={18} /> Média a Podcast
          </button>
          <a href="#o-metode" className="w-full sm:w-auto bg-transparent text-brand-500 border border-brand-500 px-8 py-4 rounded-full font-semibold hover:bg-brand-500/10 transition-colors flex items-center justify-center">
            Jak to probíhá?
          </a>
        </motion.div>
      </div>

      <AnimatePresence>
        {isMediaOpen && (
          <div 
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-bg-main/95 backdrop-blur-sm"
            onClick={() => setIsMediaOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-bg-alt border border-white/10 p-8 rounded-2xl max-w-lg w-full relative"
            >
              <button 
                onClick={() => setIsMediaOpen(false)}
                className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
              <h3 className="text-2xl font-bold mb-6 text-brand-500 tracking-tight">O PlayFightu v médiích</h3>
              <div className="space-y-4">
                <a href="https://open.spotify.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-bg-main hover:border-brand-500/50 transition-colors group">
                  <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-brand-500 group-hover:bg-brand-500/10 transition-colors shrink-0">
                     <Mic size={24} />
                  </div>
                  <div className="text-left">
                     <div className="font-semibold text-white group-hover:text-brand-500 transition-colors">Radio Wave: Fenomén PlayFight</div>
                     <div className="text-sm text-white/70 mt-1">Rozhovor o vědomém kontaktu a hranicích, pořad Balanc (45 min)</div>
                  </div>
                </a>
                <a href="https://open.spotify.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-bg-main hover:border-brand-500/50 transition-colors group">
                  <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-brand-500 group-hover:bg-brand-500/10 transition-colors shrink-0">
                     <PlayCircle size={24} />
                  </div>
                  <div className="text-left">
                     <div className="font-semibold text-white group-hover:text-brand-500 transition-colors">Podcast Život a Růst</div>
                     <div className="text-sm text-white/70 mt-1">Proč potřebujeme občas projevit vztek? A jak na to bezpečně.</div>
                  </div>
                </a>
                <a href="#" className="flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-bg-main hover:border-brand-500/50 transition-colors group">
                  <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-brand-500 group-hover:bg-brand-500/10 transition-colors shrink-0">
                     <Quote size={24} />
                  </div>
                  <div className="text-left">
                     <div className="font-semibold text-white group-hover:text-brand-500 transition-colors">Článek v časopise Respekt</div>
                     <div className="text-sm text-white/70 mt-1">Moderní formy terapie pohybem: Hravý zápas pomáhá manažerům i umělcům k vyhoření.</div>
                  </div>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Stats = () => {
  return (
    <section className="py-12 border-y border-white/10 bg-bg-alt">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        <div>
          <div className="text-3xl font-semibold text-brand-500">2017</div>
          <div className="text-sm text-white/70 mt-1">Od roku</div>
        </div>
        <div>
          <div className="text-3xl font-semibold text-brand-500">150+</div>
          <div className="text-sm text-white/70 mt-1">Proběhlých workshopů</div>
        </div>
        <div>
          <div className="text-3xl font-semibold text-brand-500">700+</div>
          <div className="text-sm text-white/70 mt-1">Účastníků</div>
        </div>
        <div>
          <div className="text-3xl font-semibold text-brand-500">3</div>
          <div className="text-sm text-white/70 mt-1">Zkušení facilitátoři</div>
        </div>
      </div>
    </section>
  );
};

const WhatIsPlayfight = () => {
  return (
    <section id="o-metode" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold text-brand-500 tracking-tight mb-6">
              Není to boj. Není to terapie.<br/><span className="text-white">Je to vědomé setkání.</span>
            </h2>
            <p className="text-lg text-white mb-8 leading-relaxed">
              PlayFight kombinuje hravost a fyzický kontakt s plnou pozorností a respektem k hranicím. 
              Je to metoda, která vám umožní bezpečně prozkoumat svou sílu, agresi i zranitelnost.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-500/10 flex items-center justify-center text-brand-500">
                  <Shield size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-medium text-brand-500 mb-2">Absolutní bezpečí</h3>
                  <p className="text-white/90">Jasná pravidla a zkušení facilitátoři zajišťují prostor, kde můžete jít do plné síly bez strachu ze zranění.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-500/10 flex items-center justify-center text-brand-500">
                  <Heart size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-medium text-brand-500 mb-2">Práce s emocemi</h3>
                  <p className="text-white/90">Fyzický kontakt přirozeně otevírá emoce. Učíme se je nepotlačovat, ale vědomě s nimi pracovat.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-500/10 flex items-center justify-center text-brand-500">
                  <Users size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-medium text-brand-500 mb-2">Autentická komunikace</h3>
                  <p className="text-white/90">Základem je upřímnost. Učíme se říkat "ne", vyjadřovat své potřeby a respektovat hranice druhých.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] bg-bg-alt rounded-2xl overflow-hidden border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000" 
                alt="Lidé při vědomém pohybu" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 opacity-80 hover:opacity-100"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-bg-alt border border-white/10 p-6 rounded-2xl shadow-xl max-w-xs hidden md:block">
              <p className="text-white font-medium italic">
                "Konečně jsem si dovolil projevit svou sílu, aniž bych měl pocit, že někomu ublížím."
              </p>
              <p className="text-brand-500 text-sm mt-4">— Martin, účastník workshopu</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import { collection, onSnapshot, query, orderBy, getDocFromServer, doc, updateDoc } from 'firebase/firestore';

async function testConnection(db: any) {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if(error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration. ");
    }
  }
}

const Workshops = () => {
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const [isSubmittingRegistration, setIsSubmittingRegistration] = useState(false);
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showPast, setShowPast] = useState(false);

  useEffect(() => {
    import('../firebase').then(({ db, handleFirestoreError, OperationType }) => {
      testConnection(db);
      const q = query(collection(db, 'workshops'), orderBy('createdAt', 'desc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
          const workshopsData = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          }));
          setEvents(workshopsData);
          setLoading(false);
        }, (error) => {
          handleFirestoreError(error, OperationType.LIST, 'workshops');
          setLoading(false);
        });

        return () => unsubscribe();
    });
  }, []);

  const today = new Date().toISOString().split('T')[0];
  const upcomingEvents = events.filter(e => !e.endDate || e.endDate >= today);
  const pastEvents = events.filter(e => e.endDate && e.endDate < today);
  const displayEvents = showPast ? pastEvents : upcomingEvents;

  return (
    <section id="workshopy" className="py-24 md:py-32 px-6 bg-bg-alt border-y border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4 text-brand-500">
              {showPast ? "Proběhlé workshopy" : "Nejbližší workshopy"}
            </h2>
            <p className="text-white text-lg">
              {showPast 
                ? "Podívejte se na workshopy, které již proběhly."
                : "Vyberte si termín a přijďte si PlayFight zažít na vlastní kůži. Předchozí zkušenosti nejsou potřeba."}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12 text-white/70">Načítání workshopů...</div>
        ) : displayEvents.length === 0 ? (
          <div className="text-center py-12 text-white/70">
            {showPast ? "Zatím nejsou k dispozici žádné proběhlé workshopy." : "Momentálně nejsou vypsány žádné workshopy."}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {displayEvents.map((event) => (
            <div key={event.id} className="bg-bg-main rounded-2xl p-8 border border-white/10 flex flex-col h-full hover:border-brand-500 transition-colors">
              <div className="inline-block px-3 py-1 bg-brand-500/10 text-brand-500 text-xs font-medium rounded-full mb-6 w-fit">
                {event.type}
              </div>
              <h3 className="text-xl font-medium mb-6 flex-grow text-white">{event.title}</h3>
              
              <div className="space-y-3 mb-8 text-white/80 text-sm">
                <div className="flex items-center gap-3">
                  <Calendar size={16} className="text-brand-500" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={16} className="text-brand-500" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin size={16} className="text-brand-500 shrink-0" />
                  <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.location || '')}`} target="_blank" rel="noopener noreferrer" className="hover:text-brand-500 hover:underline transition-colors text-left">
                    {event.location}
                  </a>
                </div>
              </div>

              <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/10">
                <span className={`text-sm font-medium ${isWorkshopFull(event.spots) ? 'text-red-400' : 'text-brand-500'}`}>
                  {isWorkshopFull(event.spots) ? 'Plně obsazeno' : (/^\d+$/.test(event.spots?.trim()) ? `Volná místa: ${event.spots}` : event.spots)}
                </span>
                <button 
                  onClick={() => setSelectedEvent(event)}
                  className="text-white font-medium hover:text-brand-500 transition-colors flex items-center gap-2"
                >
                  Detail <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
          </div>
        )}

        <div className="mt-12 flex justify-center">
          <button 
            onClick={() => setShowPast(!showPast)}
            className="border border-white/20 text-white hover:bg-white/5 px-8 py-3 rounded-full transition-colors font-medium whitespace-nowrap"
          >
            {showPast ? "Zobrazit aktuální workshopy" : "Zobrazit proběhlé workshopy"}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {selectedEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg-main/80 backdrop-blur-sm" onClick={() => { setSelectedEvent(null); setIsRegistering(false); }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-bg-alt border border-white/10 p-8 rounded-2xl max-w-lg w-full relative max-h-[90vh] overflow-y-auto"
            >
              <button onClick={() => { setSelectedEvent(null); setIsRegistering(false); }} className="absolute top-4 right-4 text-white/50 hover:text-white">
                <X size={24} />
              </button>
              
              {!isRegistering ? (
                <>
                  <div className="inline-block px-3 py-1 bg-brand-500/10 text-brand-500 text-xs font-medium rounded-full mb-4">
                    {selectedEvent.type}
                  </div>
                  <h3 className="text-2xl font-semibold text-brand-500 mb-4">{selectedEvent.title}</h3>
                  <p className="text-white/90 mb-6 leading-relaxed">{selectedEvent.description}</p>
                  
                  <div className="space-y-3 mb-8 text-white/80 text-sm bg-bg-main p-4 rounded-xl border border-white/5">
                    <div className="flex items-center gap-3">
                      <Calendar size={16} className="text-brand-500" />
                      <span>{selectedEvent.date}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock size={16} className="text-brand-500" />
                      <span>{selectedEvent.time}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin size={16} className="text-brand-500 shrink-0" />
                      <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedEvent.location || '')}`} target="_blank" rel="noopener noreferrer" className="hover:text-brand-500 hover:underline transition-colors text-left">
                        {selectedEvent.location}
                      </a>
                    </div>
                  </div>

                  <button 
                    onClick={() => !isWorkshopFull(selectedEvent.spots) && setIsRegistering(true)} 
                    disabled={isWorkshopFull(selectedEvent.spots)}
                    className={`w-full py-3 rounded-xl font-semibold transition-colors ${
                      isWorkshopFull(selectedEvent.spots) 
                        ? 'bg-white/10 text-white/40 cursor-not-allowed' 
                        : 'bg-brand-500 text-bg-main hover:bg-brand-400'
                    }`}
                  >
                    {isWorkshopFull(selectedEvent.spots) ? 'Plně obsazeno' : 'Přihlásit se na workshop'}
                  </button>
                </>
              ) : (
                <>
                  <h3 className="text-2xl font-semibold text-brand-500 mb-2">Přihláška</h3>
                  <p className="text-white/70 mb-6 text-sm">Vyplňte prosím údaje níže. Ozveme se vám s detaily k platbě.</p>
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    if (!selectedEvent) return;
                    setIsSubmittingRegistration(true);

                    const formData = new FormData(e.currentTarget);
                    const email = formData.get('email');
                    const subject = formData.get('subject');
                    const message = formData.get('message');

                    try {
                      const res = await fetch('/api/register', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          email,
                          subject,
                          message,
                          workshopTitle: selectedEvent.title,
                          workshopDate: selectedEvent.date,
                          organizerEmail: selectedEvent.organizerEmail
                        })
                      });

                      if (!res.ok) {
                        throw new Error('Failed to send email');
                      }

                      // Only update spots if email successfully sent? Or update regardless. Let's update regardless of email failure, or maybe only if success?
                      // Wait, we'll try to update spots regardless of email success, but after sending.
                      const { db } = await import('../firebase');
                      const updatedSpots = selectedEvent.spots.replace(/\d+/, (match: string) => {
                        const nextVal = parseInt(match, 10) - 1;
                        return nextVal > 0 ? nextVal.toString() : "0";
                      });
                      
                      if (updatedSpots !== selectedEvent.spots) {
                        await updateDoc(doc(db, 'workshops', selectedEvent.id), {
                          spots: updatedSpots
                        });
                      }

                      alert('Děkujeme za přihlášku! Brzy se vám ozveme.');
                      setIsRegistering(false);
                      setSelectedEvent(null);
                    } catch (error) {
                      console.error('Registration failed:', error);
                      alert('Při odesílání přihlášky došlo k chybě. Omlouváme se, zkuste to prosím znovu.');
                    } finally {
                      setIsSubmittingRegistration(false);
                    }
                  }}>
                    <div className="mb-4 text-left">
                      <label className="block text-sm font-medium text-white/80 mb-2">Váš e-mail *</label>
                      <input type="email" name="email" required disabled={isSubmittingRegistration} className="w-full bg-bg-main border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors disabled:opacity-50" placeholder="např. jan.novak@email.cz" />
                    </div>
                    <div className="mb-4 text-left">
                      <label className="block text-sm font-medium text-white/80 mb-2">Předmět</label>
                      <input type="text" name="subject" defaultValue={`Přihláška: ${selectedEvent.title}`} required disabled={isSubmittingRegistration} className="w-full bg-bg-main border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors disabled:opacity-50" />
                    </div>
                    <div className="mb-6 text-left">
                      <label className="block text-sm font-medium text-white/80 mb-2">Zpráva</label>
                      <textarea rows={5} name="message" defaultValue={`Dobrý den,\n\nmám zájem o účast na workshopu ${selectedEvent.title} v termínu ${selectedEvent.date}.\n\nS pozdravem,\n`} required disabled={isSubmittingRegistration} className="w-full bg-bg-main border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-colors resize-none disabled:opacity-50"></textarea>
                    </div>
                    <div className="flex gap-4">
                      <button type="button" disabled={isSubmittingRegistration} onClick={() => setIsRegistering(false)} className="w-1/3 bg-transparent border border-white/20 text-white py-3 rounded-xl font-semibold hover:bg-white/5 transition-colors disabled:opacity-50">
                        Zpět
                      </button>
                      <button type="submit" disabled={isSubmittingRegistration} className="w-2/3 bg-brand-500 text-bg-main py-3 rounded-xl font-semibold hover:bg-brand-400 transition-colors disabled:opacity-50">
                        {isSubmittingRegistration ? 'Odesílám...' : 'Odeslat'}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    { id: 1, src: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800", alt: "PlayFight moment 1" },
    { id: 2, src: "https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&q=80&w=800", alt: "PlayFight moment 2" },
    { id: 3, src: "https://images.unsplash.com/photo-1528715471531-08402cb4f68c?auto=format&fit=crop&q=80&w=800", alt: "PlayFight moment 3" },
    { id: 4, src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800", alt: "PlayFight moment 4" },
    { id: 5, src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&q=80&w=800", alt: "PlayFight moment 5" },
    { id: 6, src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800", alt: "PlayFight moment 6" },
  ];

  return (
    <section id="galerie" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4 text-brand-500">
            Ohlédnutí za minulými workshopy
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            Prohlédněte si momenty z našich setkání. Atmosféra, emoce, kontakt a bezpečí.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {galleryImages.map((img) => (
            <motion.div
              key={img.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer relative group border border-white/10"
              onClick={() => setSelectedImage(img.src)}
            >
              <img
                src={img.src}
                alt={img.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-brand-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <div 
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-bg-main/95 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-white/50 hover:text-white bg-bg-alt p-2 rounded-full cursor-pointer z-50 transition-colors border border-white/10"
            >
              <X size={24} />
            </button>
            <motion.img
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedImage}
              alt="Detail fotografie"
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[90vh] rounded-xl shadow-2xl object-contain cursor-default border border-white/10"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

const ForOrganizations = () => {
  return (
    <section id="pro-firmy" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-bg-alt rounded-3xl p-8 md:p-16 shadow-sm border border-white/10 flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 text-brand-500 font-medium mb-4">
              <Briefcase size={20} />
              <span>Pro organizace a firmy</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-semibold text-brand-500 tracking-tight mb-6">
              Budujte zdravější týmovou dynamiku
            </h2>
            <p className="text-lg text-white mb-8 leading-relaxed">
              PlayFight je inovativní teambuilding, který učí zaměstnance zdravě komunikovat hranice, 
              zvládat konfliktní situace a budovat vzájemnou důvěru na hlubší úrovni než běžné aktivity.
            </p>
            <ul className="space-y-4 mb-10">
              {['Prevence vyhoření a práce se stresem', 'Zlepšení firemní kultury a komunikace', 'Bezpečné uvolnění napětí v týmu'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-white/90">
                  <CheckCircle2 size={20} className="text-brand-500 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button className="bg-brand-500 text-bg-main px-8 py-4 rounded-full font-semibold hover:bg-brand-400 transition-colors">
              Poptat workshop pro firmu
            </button>
          </div>
          <div className="flex-1 w-full">
            <div className="aspect-video md:aspect-square bg-bg-main rounded-2xl overflow-hidden border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1000" 
                alt="Týmová spolupráce" 
                className="w-full h-full object-cover grayscale opacity-80"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const testimonials = [
    {
      id: 1,
      text: "PlayFight mi pomohl uvědomit si, jak moc se v životě držím zpátky. Tady jsem mohl bezpečně pustit svou sílu ven a zjistit, že to nikoho neničí, naopak.",
      author: "Martin",
      role: "Účastník víkendového intenzivu"
    },
    {
      id: 2,
      text: "Konečně jsem našla prostor, kde se můžu setkat s mužskou i ženskou energií v naprosté čistotě a respektu. Je to hluboce léčivé.",
      author: "Lenka",
      role: "Účastnice úvodního workshopu"
    },
    {
      id: 3,
      text: "Jako manažer jsem zvyklý mít vše pod kontrolou. PlayFight mě naučil pustit hlavu, důvěřovat tělu a komunikovat své hranice mnohem jasněji.",
      author: "Tomáš",
      role: "Účastník firemního teambuildingu"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 md:py-32 px-6 bg-bg-main">
      <div className="max-w-4xl mx-auto text-center">
        <Quote className="mx-auto text-brand-500/20 mb-8" size={48} />
        <div className="relative min-h-[280px] md:min-h-[200px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="absolute w-full"
            >
              <p className="text-xl md:text-3xl text-white font-medium leading-relaxed mb-8">
                "{testimonials[currentIndex].text}"
              </p>
              <div className="text-brand-500 font-semibold text-lg">
                {testimonials[currentIndex].author}
              </div>
              <div className="text-white/60 text-sm mt-1">
                {testimonials[currentIndex].role}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex justify-center gap-3 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${i === currentIndex ? 'bg-brand-500 w-8' : 'bg-white/20 hover:bg-white/40 w-2.5'}`}
              aria-label={`Přejít na recenzi ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Team = () => {
  const [selectedMember, setSelectedMember] = useState<any>(null);
  const team = [
    {
      name: "Tomáš Wortner",
      role: "Zakladatel & Facilitátor",
      desc: "Věnuje se PlayFightu od jeho počátků. Propojuje práci s tělem s hlubokým psychologickým přesahem.",
      bio: "Tomáš přinesl PlayFight do ČR. Má za sebou stovky hodin facilitace a výcviky v somatické psychoterapii. Jeho přístup je klidný, uzemněný a dává velký důraz na bezpečí a integraci zážitků do běžného života. Věří, že skrze hravý fyzický kontakt můžeme léčit stará zranění a objevovat svou autentickou sílu."
    },
    {
      name: "Honza Hanák",
      role: "Facilitátor",
      desc: "Specializuje se na mužské kruhy a práci s vědomou agresí v bezpečném rámci.",
      bio: "Honza se dlouhodobě věnuje mužským kruhům a práci se stíny. V PlayFightu se zaměřuje na to, jak bezpečně uvolnit potlačenou agresi a transformovat ji v životní sílu. Jeho workshopy jsou dynamické a pomáhají účastníkům najít pevný střed v náročných situacích."
    },
    {
      name: "Stefanie Jörgler",
      role: "Facilitátorka",
      desc: "Přináší do PlayFightu jemnost, práci se zranitelností a zkušenosti z taneční terapie.",
      bio: "Stefanie propojuje PlayFight s taneční a pohybovou terapií. Učí účastníky, jak zůstat v kontaktu se svými pocity i během fyzického střetu. Její specialitou je práce se zranitelností a otevírání prostoru pro ty, kteří mají z fyzického kontaktu obavy."
    }
  ];

  return (
    <section id="tym" className="py-24 md:py-32 px-6 bg-bg-alt border-y border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-brand-500 tracking-tight mb-4">
            Kdo vás provede
          </h2>
          <p className="text-lg text-white">
            Jsme zkušení facilitátoři. Držíme bezpečný prostor, abyste vy mohli jít do hloubky.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-12">
          {team.map((member, i) => (
            <div key={i} className="text-center">
              <div 
                onClick={() => setSelectedMember({ ...member, img: `https://i.pravatar.cc/300?img=${i + 11}` })}
                className="w-48 h-48 mx-auto bg-bg-main rounded-full mb-6 overflow-hidden border border-white/10 cursor-pointer group"
              >
                <img 
                  src={`https://i.pravatar.cc/300?img=${i + 11}`} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 opacity-90 group-hover:opacity-100 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-xl font-medium text-brand-500 mb-1">{member.name}</h3>
              <p className="text-brand-500/80 font-medium text-sm mb-4">{member.role}</p>
              <p className="text-white/90 leading-relaxed">{member.desc}</p>
              <button 
                onClick={() => setSelectedMember({ ...member, img: `https://i.pravatar.cc/300?img=${i + 11}` })}
                className="mt-4 text-sm text-brand-500 hover:text-brand-400 font-medium"
              >
                Číst více
              </button>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedMember && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg-main/80 backdrop-blur-sm" onClick={() => setSelectedMember(null)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-bg-alt border border-white/10 p-8 rounded-2xl max-w-md w-full relative text-center"
            >
              <button onClick={() => setSelectedMember(null)} className="absolute top-4 right-4 text-white/50 hover:text-white">
                <X size={24} />
              </button>
              <div className="w-32 h-32 mx-auto bg-bg-main rounded-full mb-6 overflow-hidden border border-white/10">
                <img src={selectedMember.img} alt={selectedMember.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-2xl font-semibold text-brand-500 mb-1">{selectedMember.name}</h3>
              <p className="text-brand-500/80 font-medium text-sm mb-6">{selectedMember.role}</p>
              <p className="text-white/90 leading-relaxed text-left">{selectedMember.bio}</p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

const FAQ = () => {
  const faqs = [
    {
      q: "Musím mít dobrou fyzickou kondici?",
      a: "Vůbec ne. PlayFight se přizpůsobuje vašim možnostem. Není to sportovní výkon, ale zkoumání vlastního těla a hranic. Respektujeme jakákoliv fyzická omezení."
    },
    {
      q: "Je to bezpečné? Mám strach ze zranění.",
      a: "Bezpečí je naší absolutní prioritou. Máme jasně daná pravidla, učíme se vnímat signály těla a facilitátoři neustále hlídají průběh. Zranění jsou u nás extrémně vzácná."
    },
    {
      q: "Hodím se tam, když nemám rád/a konflikty?",
      a: "Právě pro vás může být PlayFight nejvíce transformující. Učíme se, že konflikt (střet energií) nemusí být destruktivní, ale může být hravý, bezpečný a spojující."
    }
  ];

  return (
    <section className="py-24 md:py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-brand-500 tracking-tight mb-12 text-center">
          Časté otázky a obavy
        </h2>
        <div className="space-y-6">
          {faqs.map((faq, i) => (
            <details key={i} className="group bg-bg-alt rounded-2xl p-6 cursor-pointer border border-white/10">
              <summary className="flex justify-between items-center font-medium text-lg text-brand-500 list-none">
                {faq.q}
                <span className="transition group-open:rotate-180">
                  <ChevronDown size={20} className="text-brand-500" />
                </span>
              </summary>
              <p className="text-white mt-4 leading-relaxed pr-8">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-bg-dark text-white/70 py-16 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-2xl font-semibold tracking-tight text-brand-500 mb-6 hover:opacity-80 transition-opacity text-left"
          >
            PlayFight<span className="text-white">.cz</span>
          </button>
          <p className="max-w-sm mb-8 text-white/90">
            Vědomá práce s tělem, emocemi a hranicemi. Bezpečný prostor pro vaši sílu i zranitelnost.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-brand-500 transition-colors"><Mail size={20} /></a>
          </div>
        </div>
        <div>
          <h4 className="text-brand-500 font-medium mb-6">Navigace</h4>
          <ul className="space-y-4">
            <li><a href="#o-metode" className="hover:text-brand-500 transition-colors">O metodě</a></li>
            <li><a href="#workshopy" className="hover:text-brand-500 transition-colors">Workshopy</a></li>
            <li><a href="#galerie" className="hover:text-brand-500 transition-colors">Galerie</a></li>
            <li><a href="#pro-firmy" className="hover:text-brand-500 transition-colors">Pro organizace</a></li>
            <li><a href="#tym" className="hover:text-brand-500 transition-colors">Náš tým</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-brand-500 font-medium mb-6">Kontakt</h4>
          <ul className="space-y-4">
            <li>info@playfight.cz</li>
            <li>+420 123 456 789</li>
            <li className="pt-4">
              <a href="#" className="text-sm underline hover:text-brand-500 transition-colors">Obchodní podmínky</a>
            </li>
            <li>
              <a href="#" className="text-sm underline hover:text-brand-500 transition-colors">Ochrana osobních údajů</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 text-sm text-center md:text-left">
        © {new Date().getFullYear()} PlayFight.cz. Všechna práva vyhrazena.
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-bg-main font-sans selection:bg-brand-500 selection:text-bg-main text-white">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <WhatIsPlayfight />
        <Workshops />
        <Gallery />
        <ForOrganizations />
        <Testimonials />
        <Team />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
