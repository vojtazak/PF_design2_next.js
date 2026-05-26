"use client";

import React, { useState, useEffect } from 'react';
import { db, auth, googleProvider, handleFirestoreError, OperationType } from '../../firebase';
import { collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot, query, orderBy } from 'firebase/firestore';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';

export default function AdminPage() {
  const [user, setUser] = useState<any>(null);
  const [workshops, setWorkshops] = useState<any[]>([]);
  const [templates, setTemplates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Login state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // Form state
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [spots, setSpots] = useState('');
  const [type, setType] = useState('');
  const [description, setDescription] = useState('');
  const [endDate, setEndDate] = useState('');
  const [templateName, setTemplateName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser && (currentUser.email === 'vojta.zaku@gmail.com' || currentUser.email === 'admin@playfight.cz')) {
        const qWorkshops = query(collection(db, 'workshops'), orderBy('createdAt', 'desc'));
        const unsubscribeWorkshops = onSnapshot(qWorkshops, (snapshot) => {
          setWorkshops(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
          setLoading(false);
        }, (error) => {
          handleFirestoreError(error, OperationType.LIST, 'workshops');
        });

        const qTemplates = query(collection(db, 'workshop_templates'), orderBy('createdAt', 'desc'));
        const unsubscribeTemplates = onSnapshot(qTemplates, (snapshot) => {
          setTemplates(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        }, (error) => {
          console.error("Error fetching templates:", error);
        });

        return () => {
          unsubscribeWorkshops();
          unsubscribeTemplates();
        };
      } else {
        setLoading(false);
      }
    });
    return () => unsubscribeAuth();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      let loginEmail = username;
      let loginPassword = password;

      // Map 'admin' to the required Firebase format
      if (username === 'admin') loginEmail = 'admin@playfight.cz';
      if (password === 'admin') loginPassword = 'admin123';

      await signInWithEmailAndPassword(auth, loginEmail, loginPassword);
    } catch (error) {
      console.error("Login failed:", error);
      alert("Přihlášení se nezdařilo. Zkontrolujte jméno a heslo, nebo zda je uživatel vytvořen ve Firebase.");
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const handleSubmitWorkshop = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const workshopData = {
        title,
        date,
        time,
        location,
        spots,
        type,
        description,
        endDate,
        organizerEmail: user?.email || '',
      };

      if (editingId) {
        await updateDoc(doc(db, 'workshops', editingId), workshopData);
        alert("Workshop upraven!");
      } else {
        await addDoc(collection(db, 'workshops'), {
          ...workshopData,
          createdAt: new Date()
        });
        alert("Workshop přidán!");
      }
      
      // Reset form
      setEditingId(null);
      setTitle(''); setDate(''); setTime(''); setLocation(''); setSpots(''); setType(''); setDescription(''); setEndDate('');
    } catch (error) {
      handleFirestoreError(error, editingId ? OperationType.UPDATE : OperationType.CREATE, 'workshops');
    }
  };

  const handleEditWorkshop = (workshop: any) => {
    setEditingId(workshop.id);
    setTitle(workshop.title || '');
    setDate(workshop.date || '');
    setTime(workshop.time || '');
    setLocation(workshop.location || '');
    setSpots(workshop.spots || '');
    setType(workshop.type || '');
    setDescription(workshop.description || '');
    setEndDate(workshop.endDate || '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setTitle(''); setDate(''); setTime(''); setLocation(''); setSpots(''); setType(''); setDescription(''); setEndDate('');
  };

  const handleSaveTemplate = async () => {
    if (!templateName || !title) {
      alert("Vyplňte alespoň Název šablony a Název workshopu.");
      return;
    }
    try {
      await addDoc(collection(db, 'workshop_templates'), {
        templateName,
        title,
        time,
        location,
        spots,
        type,
        description,
        organizerEmail: user?.email || '',
        createdAt: new Date()
      });
      setTemplateName('');
      alert("Šablona uložena!");
    } catch (error) {
      console.error("Error saving template:", error);
      alert("Chyba při ukládání šablony.");
    }
  };

  const handleUseTemplate = (template: any) => {
    setTitle(template.title || '');
    setTime(template.time || '');
    setLocation(template.location || '');
    setSpots(template.spots || '');
    setType(template.type || '');
    setDescription(template.description || '');
    setDate('');
    setEndDate('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteTemplate = async (id: string) => {
    if (confirm("Opravdu chcete smazat tuto šablonu?")) {
      try {
        await deleteDoc(doc(db, 'workshop_templates', id));
      } catch (error) {
        console.error("Error deleting template:", error);
      }
    }
  };

  const handleDeleteWorkshop = async (id: string) => {
    if (confirm("Opravdu chcete smazat tento workshop?")) {
      try {
        await deleteDoc(doc(db, 'workshops', id));
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `workshops/${id}`);
      }
    }
  };

  const handleSeedWorkshops = async () => {
    try {
      const futureDate = new Date();
      futureDate.setFullYear(futureDate.getFullYear() + 1); // 1 year in the future
      const futureIso = futureDate.toISOString().split('T')[0];

      const pastDate = new Date();
      pastDate.setFullYear(pastDate.getFullYear() - 1); // 1 year in the past
      const pastIso = pastDate.toISOString().split('T')[0];

      const placeholders = [
        {
          title: "Základy PlayFightu: Úvodní workshop",
          date: "12. Května 2026",
          time: "10:00 - 18:00",
          location: "Prostor 8, Praha",
          spots: "Poslední 3 místa",
          type: "Pro začátečníky",
          description: "Tento celodenní workshop je ideální pro ty, kteří se s PlayFightem setkávají poprvé. Naučíme se základní principy bezpečnosti, jak pracovat se svou silou a jak komunikovat své hranice. Čeká vás bezpečné prostředí, kde můžete prozkoumat svou hravost a zranitelnost.",
          endDate: futureIso,
          createdAt: new Date()
        },
        {
          title: "Hranice a Síla: Ukázka proběhlého",
          date: "1. Ledna 2024",
          time: "Celý víkend",
          location: "Centrum Lávka, Brno",
          spots: "Proběhlo",
          type: "Pro všechny",
          description: "Ukázka workshopu, který již proběhl a je archivován.",
          endDate: pastIso,
          createdAt: new Date()
        }
      ];
      for (const wp of placeholders) {
        await addDoc(collection(db, 'workshops'), wp);
      }
      alert("Ukázkové workshopy byly přidány!");
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'workshops');
    }
  };

  if (loading) return <div className="min-h-screen bg-bg-main text-white flex items-center justify-center">Načítání...</div>;

  if (!user) {
    return (
      <div className="min-h-screen bg-bg-main text-white flex flex-col items-center justify-center">
        <h1 className="text-3xl font-semibold text-brand-500 mb-6">Admin Přihlášení</h1>
        <form onSubmit={handleLogin} className="bg-bg-alt p-8 rounded-2xl border border-white/10 w-full max-w-sm space-y-4">
          <div>
            <label className="block text-sm text-white/70 mb-1">Email / Uživatelské jméno</label>
            <input 
              required 
              type="text"
              value={username} 
              onChange={e => setUsername(e.target.value)} 
              className="w-full bg-bg-main border border-white/10 rounded-lg px-4 py-2 text-white" 
            />
          </div>
          <div>
            <label className="block text-sm text-white/70 mb-1">Heslo</label>
            <input 
              required 
              type="password"
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              className="w-full bg-bg-main border border-white/10 rounded-lg px-4 py-2 text-white" 
            />
          </div>
          <button type="submit" className="w-full bg-brand-500 text-bg-main px-6 py-3 rounded-xl font-semibold mt-4">
            Přihlásit se
          </button>
        </form>
      </div>
    );
  }

  if (user.email !== 'vojta.zaku@gmail.com' && user.email !== 'admin@playfight.cz') {
    return (
      <div className="min-h-screen bg-bg-main text-white flex flex-col items-center justify-center">
        <h1 className="text-3xl font-semibold text-red-500 mb-6">Přístup odepřen</h1>
        <p className="mb-6">Nemáte administrátorská práva.</p>
        <button onClick={handleLogout} className="bg-white/10 px-6 py-3 rounded-xl font-semibold">
          Odhlásit se
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-main text-white p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-3xl font-semibold text-brand-500">Správa Workshopů</h1>
          <button onClick={handleLogout} className="bg-white/10 px-4 py-2 rounded-lg text-sm hover:bg-white/20 transition-colors">
            Odhlásit se
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Add Workshop Form */}
          <div className="bg-bg-alt p-6 rounded-2xl border border-white/10">
            <h2 className="text-xl font-semibold mb-6">{editingId ? 'Upravit workshop' : 'Přidat nový workshop'}</h2>
            
            {/* Templates Selector */}
            {templates.length > 0 && (
              <div className="mb-6 bg-bg-main p-4 rounded-xl border border-white/5 space-y-3">
                <h3 className="text-sm font-medium text-white/70">Použít předpřipravenou šablonu:</h3>
                <div className="flex flex-wrap gap-2">
                  {templates.map(t => (
                    <div key={t.id} className="flex items-center gap-1 bg-white/5 pl-3 pr-1 py-1 rounded-lg border border-white/10">
                      <button onClick={() => handleUseTemplate(t)} className="text-sm hover:text-brand-500 transition-colors">
                        {t.templateName}
                      </button>
                      <button onClick={() => handleDeleteTemplate(t.id)} className="text-white/40 hover:text-red-400 p-1 transition-colors" title="Smazat šablonu">
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmitWorkshop} className="space-y-4">
              <div>
                <label className="block text-sm text-white/70 mb-1">Název</label>
                <input required value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-bg-main border border-white/10 rounded-lg px-4 py-2 text-white" placeholder="např. Základy PlayFightu" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-white/70 mb-1">Datum</label>
                  <input required value={date} onChange={e => setDate(e.target.value)} className="w-full bg-bg-main border border-white/10 rounded-lg px-4 py-2 text-white" placeholder="např. 12. Května 2026" />
                </div>
                <div>
                  <label className="block text-sm text-white/70 mb-1">Čas</label>
                  <input required value={time} onChange={e => setTime(e.target.value)} className="w-full bg-bg-main border border-white/10 rounded-lg px-4 py-2 text-white" placeholder="např. 10:00 - 18:00" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm text-white/70 mb-1">Systémové datum konce (pro zařazení do proběhlých)</label>
                  <input required type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="w-full bg-bg-main border border-white/10 rounded-lg px-4 py-2 text-white" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-white/70 mb-1">Místo</label>
                <input required value={location} onChange={e => setLocation(e.target.value)} className="w-full bg-bg-main border border-white/10 rounded-lg px-4 py-2 text-white" placeholder="např. Prostor 8, Praha" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-white/70 mb-1">Obsazenost</label>
                  <input required value={spots} onChange={e => setSpots(e.target.value)} className="w-full bg-bg-main border border-white/10 rounded-lg px-4 py-2 text-white" placeholder="např. Poslední 3 místa" />
                </div>
                <div>
                  <label className="block text-sm text-white/70 mb-1">Typ</label>
                  <input required value={type} onChange={e => setType(e.target.value)} className="w-full bg-bg-main border border-white/10 rounded-lg px-4 py-2 text-white" placeholder="např. Pro začátečníky" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-white/70 mb-1">Popis</label>
                <textarea required value={description} onChange={e => setDescription(e.target.value)} rows={4} className="w-full bg-bg-main border border-white/10 rounded-lg px-4 py-2 text-white resize-none" placeholder="Detailní popis workshopu..."></textarea>
              </div>
              <div className="flex gap-4 mt-4">
                <button type="submit" className="flex-1 bg-brand-500 text-bg-main py-3 rounded-xl font-semibold hover:bg-brand-400 transition-colors">
                  {editingId ? 'Uložit změny' : 'Přidat Workshop'}
                </button>
                {editingId && (
                  <button type="button" onClick={cancelEdit} className="bg-white/10 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/20 transition-colors">
                    Zrušit
                  </button>
                )}
              </div>
            </form>

            <div className="mt-8 pt-6 border-t border-white/10">
              <h3 className="text-sm font-medium text-white/70 mb-3">Nebo uložit současný text jako novou šablonu:</h3>
              <div className="flex gap-2">
                <input 
                  value={templateName} 
                  onChange={e => setTemplateName(e.target.value)} 
                  className="flex-1 bg-bg-main border border-white/10 rounded-lg px-4 py-2 text-white text-sm" 
                  placeholder="Název šablony..." 
                />
                <button 
                  onClick={handleSaveTemplate} 
                  type="button" 
                  className="bg-white/10 text-white px-4 py-2 rounded-lg text-sm hover:bg-white/20 transition-colors whitespace-nowrap"
                >
                  Uložit šablonu
                </button>
              </div>
            </div>
          </div>

          {/* Existing Workshops */}
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Nadcházející workshopy</h2>
              <button 
                onClick={handleSeedWorkshops}
                className="bg-brand-500/10 text-brand-500 hover:bg-brand-500/20 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                Přidat ukázkové
              </button>
            </div>
            
            <div className="space-y-4 mb-12">
              {workshops.filter(w => !w.endDate || w.endDate >= new Date().toISOString().split('T')[0]).length === 0 ? (
                <p className="text-white/50">Žádné nadcházející workshopy.</p>
              ) : (
                workshops.filter(w => !w.endDate || w.endDate >= new Date().toISOString().split('T')[0]).map(workshop => (
                  <div key={workshop.id} className="bg-bg-alt p-4 rounded-xl border border-white/10 flex justify-between items-start flex-col sm:flex-row gap-3 sm:gap-0">
                    <div>
                      <h3 className="font-medium text-brand-500">{workshop.title}</h3>
                      <p className="text-sm text-white/70">{workshop.date} | {workshop.location}</p>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleEditWorkshop(workshop)}
                        className="text-brand-500 hover:text-brand-400 text-sm px-3 py-1 bg-brand-500/10 rounded-lg transition-colors"
                      >
                        Upravit
                      </button>
                      <button 
                        onClick={() => handleDeleteWorkshop(workshop.id)}
                        className="text-red-400 hover:text-red-300 text-sm px-3 py-1 bg-red-400/10 rounded-lg transition-colors"
                      >
                        Smazat
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Proběhlé workshopy (Archiv)</h2>
            </div>
            
            <div className="space-y-4">
              {workshops.filter(w => w.endDate && w.endDate < new Date().toISOString().split('T')[0]).length === 0 ? (
                <p className="text-white/50">Žádné proběhlé workshopy.</p>
              ) : (
                workshops.filter(w => w.endDate && w.endDate < new Date().toISOString().split('T')[0]).map(workshop => (
                  <div key={workshop.id} className="bg-bg-alt p-4 rounded-xl border border-white/10 opacity-70 flex justify-between items-start flex-col sm:flex-row gap-3 sm:gap-0">
                    <div>
                      <h3 className="font-medium text-brand-500">{workshop.title}</h3>
                      <p className="text-sm text-white/70">{workshop.date} | {workshop.location}</p>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleEditWorkshop(workshop)}
                        className="text-brand-500 hover:text-brand-400 text-sm px-3 py-1 bg-brand-500/10 rounded-lg transition-colors"
                      >
                        Upravit
                      </button>
                      <button 
                        onClick={() => handleDeleteWorkshop(workshop.id)}
                        className="text-red-400 hover:text-red-300 text-sm px-3 py-1 bg-red-400/10 rounded-lg transition-colors"
                      >
                        Smazat
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
