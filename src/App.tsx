import React, { useState, useRef } from 'react';
import { toPng, toJpeg } from 'html-to-image';
import { Download, Upload } from 'lucide-react';
import InvitationTemplate from './components/InvitationTemplate';

export interface Speaker {
  id: string;
  name: string;
  role: string;
  company: string;
  image: string;
}

function App() {
  const [dateLieu, setDateLieu] = useState('Jeudi 15 janvier à 19h, Paris 8ème');
  const [subject, setSubject] = useState("L'impact de l'IA dans\nle monde de la Finance");
  const [speakers, setSpeakers] = useState<Speaker[]>([
    {
      id: '1',
      name: 'Pierre-Eric Leibovici',
      role: 'Co-Founder & Partner',
      company: 'Daphni',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Pierre'
    },
    {
      id: '2',
      name: 'Benjamin Chemla',
      role: 'CEO & Cofounder',
      company: 'Shares',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Benjamin'
    },
    {
      id: '3',
      name: 'Valérie Bollore',
      role: 'IT Director Digital/Data/IA',
      company: 'BPCE',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Valerie'
    }
  ]);

  const invitationRef = useRef<HTMLDivElement>(null);

  const handleExport = async (format: 'png' | 'jpeg') => {
    if (!invitationRef.current) return;
    try {
      const dataUrl = format === 'png'
        ? await toPng(invitationRef.current, { cacheBust: true })
        : await toJpeg(invitationRef.current, { quality: 0.95, cacheBust: true });

      const link = document.createElement('a');
      link.download = `invitation-ai-salon.${format}`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Export error:', err);
    }
  };

  const updateSpeaker = (id: string, field: keyof Speaker, value: string) => {
    setSpeakers(speakers.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const handleImageUpload = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateSpeaker(id, 'image', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="app-container">
      <header>
        <div className="logo-text">AiSalon Editor</div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button className="btn-secondary" onClick={() => handleExport('png')}>
            <Download size={18} style={{ marginRight: '8px' }} /> Export PNG
          </button>
          <button className="btn-secondary" onClick={() => handleExport('jpeg')}>
            <Download size={18} style={{ marginRight: '8px' }} /> Export JPEG
          </button>
        </div>
      </header>

      <main>
        <section className="editor-panel">
          <div className="input-group">
            <label>Date et Lieu</label>
            <input
              type="text"
              value={dateLieu}
              onChange={(e) => setDateLieu(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Sujet</label>
            <textarea
              rows={3}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>

          <h3 style={{ marginTop: '1rem' }}>Intervenants</h3>
          {speakers.map((speaker) => (
            <div key={speaker.id} className="speaker-edit">
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div className="image-upload" onClick={() => document.getElementById(`file-${speaker.id}`)?.click()}>
                  <img src={speaker.image} alt={speaker.name} />
                  <div className="overlay"><Upload size={20} /></div>
                  <input
                    id={`file-${speaker.id}`}
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={(e) => handleImageUpload(speaker.id, e)}
                  />
                </div>
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <input
                    type="text"
                    placeholder="Nom"
                    value={speaker.name}
                    onChange={(e) => updateSpeaker(speaker.id, 'name', e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Rôle"
                    value={speaker.role}
                    onChange={(e) => updateSpeaker(speaker.id, 'role', e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Entreprise"
                    value={speaker.company}
                    onChange={(e) => updateSpeaker(speaker.id, 'company', e.target.value)}
                  />
                </div>
              </div>
            </div>
          ))}
        </section>

        <section className="preview-panel">
          <div ref={invitationRef}>
            <InvitationTemplate
              dateLieu={dateLieu}
              subject={subject}
              speakers={speakers}
            />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;