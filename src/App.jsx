import { useState } from 'react'
import { MotionConfig, motion, AnimatePresence } from 'framer-motion'
import {
  HeartPulse, PawPrint, ShieldCheck, Syringe, Scissors, Stethoscope,
  Clock, MapPin, Phone, MessageCircle, ChevronDown, AlertCircle, Dog, Cat
} from 'lucide-react'

const PACKAGES = {
  Perros: [
    { icon: Stethoscope, name: 'Consulta general', desc: 'Revisión física completa, peso, temperatura y plan preventivo.', price: '$400 MXN' },
    { icon: Syringe, name: 'Cuadro de vacunación', desc: 'Séxtuple, rabia y bordetella con cartilla de seguimiento.', price: 'Desde $380 MXN' },
    { icon: ShieldCheck, name: 'Desparasitación integral', desc: 'Protección interna y externa contra garrapatas y pulgas.', price: 'Desde $280 MXN' },
    { icon: Scissors, name: 'Baño y estética canina', desc: 'Baño medicado o cosmético, corte, uñas y limpieza de oídos.', price: 'Desde $350 MXN' },
  ],
  Gatos: [
    { icon: Stethoscope, name: 'Consulta felina', desc: 'Manejo amigable y tranquilo diseñado especialmente para gatos.', price: '$400 MXN' },
    { icon: Syringe, name: 'Vacunación triple felina', desc: 'Esquema anual contra rinotraqueitis, calicivirus y panleucopenia.', price: 'Desde $420 MXN' },
    { icon: ShieldCheck, name: 'Control de parásitos', desc: 'Pipeta y desparasitante seguro según edad y peso.', price: 'Desde $290 MXN' },
    { icon: Scissors, name: 'Esterilización segura', desc: 'Cirugía con anestesia inhalada, monitoreo y medicamentos.', price: 'Cotización por peso' },
  ],
}

const FAQS = [
  { q: '¿Atienden urgencias los fines de semana?', a: 'Sí, tenemos guardia de urgencias y estabilización para perros y gatos. Escríbenos directo por WhatsApp antes de salir.' },
  { q: '¿Se necesita cita para baño o vacuna?', a: 'Para estética recomendamos agendar con un día de anticipación; para consultas y vacunas puedes llegar o apartar por WhatsApp.' },
  { q: '¿Cuentan con laboratorio y rayos X?', a: 'Sí, realizamos biometría hemática, química sanguínea y estudios de imagen para diagnósticos rápidos.' },
]

export default function App() {
  const [pet, setPet] = useState('Perros')
  const [openFaq, setOpenFaq] = useState(0)

  const handleBook = (serviceName) => {
    const msg = `Hola Huellas del Norte, quiero agendar *${serviceName}* para mi ${pet === 'Perros' ? 'perro' : 'gato'}.`
    window.open(`https://wa.me/528440000000?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="demo-banner">
        Sitio de demostración interactivo — Diseño web para clínicas veterinarias en Saltillo
      </div>

      <header className="navbar">
        <div className="container nav-inner">
          <a href="#inicio" className="brand">
            <span className="brand-icon"><PawPrint size={20} /></span>
            <span>Huellas del Norte</span>
          </a>
          <nav className="nav-links" aria-label="Navegación principal">
            <a href="#servicios">Servicios</a>
            <a href="#urgencias">Urgencias</a>
            <a href="#faq">Preguntas</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <button className="btn btn-accent" onClick={() => handleBook('consulta veterinaria')}>Agendar cita</button>
        </div>
      </header>

      <main id="inicio">
        <section className="hero">
          <div className="container hero-grid">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="eyebrow"><AlertCircle size={15} /> Urgencias y consulta en Saltillo</span>
              <h1>Cuidado médico <span>cariñoso</span> para tu mejor amigo.</h1>
              <p>Medicina preventiva, vacunación, cirugía y estética con trato amable, seguimiento por WhatsApp y diagnóstico claro.</p>
              <div className="hero-actions">
                <button className="btn btn-accent" onClick={() => handleBook('consulta veterinaria')}>
                  <MessageCircle size={18} /> Agendar por WhatsApp
                </button>
                <a href="#servicios" className="btn btn-teal">Ver paquetes</a>
              </div>
            </motion.div>

            <motion.div className="hero-card" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.1 }}>
              <div className="hero-card-row"><HeartPulse color="#0d9488" size={24} /><div><strong>Urgencias 24/7</strong><span>Estabilización y atención prioritaria</span></div></div>
              <div className="hero-card-row"><Syringe color="#ea580c" size={24} /><div><strong>Cartilla digital</strong><span>Recordatorios de vacunas por WhatsApp</span></div></div>
              <div className="hero-card-row"><ShieldCheck color="#0d9488" size={24} /><div><strong>Veterinarios certificados</strong><span>Experiencia en perros, gatos y cachorros</span></div></div>
            </motion.div>
          </div>
        </section>

        <section id="servicios" className="section">
          <div className="container" style={{ textAlign: 'center' }}>
            <div className="section-head">
              <h2>Servicios para tu mascota</h2>
              <p>Elige si vienes con perro o gato para ver los cuidados y precios base.</p>
            </div>

            <div className="pet-toggle" role="tablist" aria-label="Tipo de mascota">
              <button role="tab" aria-selected={pet === 'Perros'} className={`pet-btn ${pet === 'Perros' ? 'active' : ''}`} onClick={() => setPet('Perros')}>
                <Dog size={18} /> Perros
              </button>
              <button role="tab" aria-selected={pet === 'Gatos'} className={`pet-btn ${pet === 'Gatos' ? 'active' : ''}`} onClick={() => setPet('Gatos')}>
                <Cat size={18} /> Gatos
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={pet}
                className="cards-grid"
                style={{ textAlign: 'left' }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                {PACKAGES[pet].map((item) => {
                  const Icon = item.icon
                  return (
                    <article key={item.name} className="card">
                      <span className="card-icon"><Icon size={20} /></span>
                      <h3>{item.name}</h3>
                      <p style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>{item.desc}</p>
                      <span className="price">{item.price}</span>
                      <button className="btn btn-teal" style={{ marginTop: 6, padding: '9px 14px', fontSize: '0.88rem' }} onClick={() => handleBook(item.name)}>
                        Apartar por WhatsApp
                      </button>
                    </article>
                  )
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        <section id="urgencias" className="section">
          <div className="container">
            <div className="urgent-banner">
              <div>
                <h2 style={{ fontSize: '1.9rem', marginBottom: 6 }}>¿Tu mascota tiene una urgencia?</h2>
                <p style={{ color: '#ccfbf1' }}>Avísanos en camino para tener al equipo médico listo al llegar.</p>
              </div>
              <button className="btn btn-accent" onClick={() => handleBook('URGENCIA veterinaria')}>
                <MessageCircle size={18} /> Llamar / WhatsApp urgencias
              </button>
            </div>
          </div>
        </section>

        <section id="faq" className="section">
          <div className="container">
            <div className="section-head"><h2>Preguntas frecuentes</h2></div>
            <div className="faq-list">
              {FAQS.map((f, i) => (
                <div key={f.q} className="faq-item">
                  <button className="faq-q" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                    <span>{f.q}</span>
                    <ChevronDown size={18} style={{ transform: openFaq === i ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div className="faq-a" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                        {f.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="section">
          <div className="container">
            <div className="card" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
              <div style={{ display: 'flex', gap: 12 }}><MapPin color="var(--primary)" /><div><strong>Ubicación</strong><div style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>Blvd. Luis Donaldo Colosio, Saltillo, Coah.</div></div></div>
              <div style={{ display: 'flex', gap: 12 }}><Clock color="var(--primary)" /><div><strong>Horario</strong><div style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>Consulta: 9:00–20:00 h · Urgencias 24/7</div></div></div>
              <div style={{ display: 'flex', gap: 12 }}><Phone color="var(--primary)" /><div><strong>WhatsApp</strong><div style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>+52 844 000 0000 (muestra)</div></div></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p><strong>Huellas del Norte</strong> · Saltillo, Coahuila · Sitio de demostración creado en React + Framer Motion</p>
        </div>
      </footer>

      <a className="wa-float" href="https://wa.me/528440000000" target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp">
        <MessageCircle size={26} />
      </a>
    </MotionConfig>
  )
}
