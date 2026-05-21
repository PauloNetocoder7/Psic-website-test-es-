import React, { useState } from 'react';
import { 
  User, 
  Calendar, 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  ChevronDown, 
  ChevronUp,
  Check, 
  Menu, 
  X, 
  ArrowRight, 
  Award, 
  ShieldCheck, 
  Star,
  Users,
  Compass,
  MessageSquare,
  HelpCircle,
  Sparkles,
  Heart
} from 'lucide-react';

// Define the services data matching requirements exactly in Spanish
interface Service {
  id: string;
  emoji: string;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    id: "individual",
    emoji: "👤",
    title: "Terapia Individual",
    description: "Ofrecemos un espacio seguro y confidencial para explorar desafíos personales, gestionar el estrés y sanar de experiencias pasadas. Nuestro enfoque personalizado ayuda a los clientes a desarrollar herramientas prácticas para fomentar el autodescubrimiento y el bienestar emocional duradero."
  },
  {
    id: "teen",
    emoji: "🌱",
    title: "Terapia para Adolescentes",
    description: "Navegar por los años de la adolescencia moderna puede ser difícil tanto para los jóvenes como para sus familias. Ofrecemos asesoramiento empático para ayudar a los jóvenes a desarrollar habilidades de afrontamiento, mejorar la autoestima y gestionar el estrés académico o social."
  },
  {
    id: "family",
    emoji: "🏡",
    title: "Terapia Familiar",
    description: "Trabajamos con familias para fortalecer los lazos relacionales, resolver conflictos actuales y mejorar los patrones de comunicación. Nuestras sesiones están diseñadas para cultivar la comprensión mutua, el respeto y el apoyo entre todos los miembros."
  },
  {
    id: "trauma",
    emoji: "💫",
    title: "Tratamiento de Trauma y TEPT",
    description: "Experimentar un trauma puede hacer que te sientas estancado, desconectado o constantemente en estado de alerta. Utilizamos terapias basadas en evidencia y enfocadas en el trauma para ayudar a los clientes a procesar con seguridad recuerdos difíciles y recuperar el control."
  },
  {
    id: "anxiety",
    emoji: "🌊",
    title: "Apoyo para Ansiedad y Depresión",
    description: "La ansiedad crónica y los sentimientos de tristeza persistentes pueden hacer que la vida diaria parezca abrumadora. Enseñamos protocolos de afrontamiento científicos para ayudar a los clientes a liberarse de patrones de pensamiento negativos y recuperar la motivación y la paz."
  },
  {
    id: "grief",
    emoji: "🕊️",
    title: "Consejería para el Duelo y la Pérdida",
    description: "El duelo es un camino profundamente personal, sin un marco de tiempo establecido ni formas correctas de vivirlo. Ofrecemos una presencia amable y de apoyo para ayudar a los clientes a honrar su pérdida, procesar sentimientos complejos y navegar lentamente la vida tras un cambio significativo."
  }
];

// Define therapeutic approaches data in Spanish
interface Approach {
  title: string;
  subtitle: string;
  description: string;
}

const approaches: Approach[] = [
  {
    title: "Terapia Cognitivo-Conductual (TCC)",
    subtitle: "Orientada a la Acción y Empírica",
    description: "Un tratamiento basado en evidencia científica y orientado a la acción que se centra en la conexión entre pensamientos, emociones y comportamientos. Ayudamos a los clientes a identificar y modificar patrones cognitivos disfuncionales para lograr cambios positivos y tangibles en su vida diaria."
  },
  {
    title: "Terapia Basada en Mindfulness",
    subtitle: "Presencia y Arraigo Emocional",
    description: "Integrando la terapia cognitiva moderna con la atención plena y la conciencia del momento presente, enseñamos a los clientes a observar sus pensamientos y emociones sin juzgar. Está científicamente probado que esta práctica reduce el estrés, regula emociones intensas y fomenta la resiliencia mental."
  },
  {
    title: "Terapia de Aceptación y Compromiso (ACT)",
    subtitle: "Orientada a Valores y Crecimiento Consciente",
    description: "Un enfoque psicológico transformador que anima a los clientes a aceptar sus pensamientos y sentimientos internos en lugar de luchar contra ellos. Apoyamos a las personas a clarificar sus valores personales fundamentales y a comprometerse con acciones concretas que enriquecen su vida."
  }
];

// Define FAQs data in Spanish
interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    question: "¿Cómo sé si la terapia es adecuada para mí?",
    answer: "La terapia puede ser útil para cualquier persona que esté atravesando transiciones de vida, dificultades en sus relaciones, estrés crónico o problemas de salud mental. Si te sientes estancado, abrumado o simplemente deseas comprenderte mejor, nuestras sesiones ofrecen un entorno estructurado y profesional para adquirir conciencia de ti mismo y desarrollar herramientas prácticas para un cambio positivo."
  },
  {
    question: "¿Ofrecen sesiones de terapia en línea (teleconsulta)?",
    answer: "Sí, ofrecemos sesiones de terapia virtual totalmente seguras y confidenciales. Nuestra plataforma de telemedicina garantiza exactamente el mismo nivel de atención de alta calidad que nuestras opciones presenciales, todo desde la privacidad y comodidad de tu propio espacio."
  },
  {
    question: "¿Cuánto dura habitualmente la terapia?",
    answer: "La duración de la terapia es altamente personalizada y depende de tus objetivos y desafíos únicos. Algunos clientes encuentran muy útil un enfoque a corto plazo centrado en soluciones (de 8 a 12 sesiones), mientras que otros eligen un trabajo más profundo a largo plazo para procesar traumas complejos o lograr un crecimiento duradero. Evaluamos regularmente el progreso juntos para alinearnos con tus necesidades."
  },
  {
    question: "¿Aceptan seguros médicos o reembolsos?",
    answer: "Trabajamos principalmente de forma privada y fuera de convenio para garantizar el más alto nivel de confidencialidad y flexibilidad terapéutica. Sin embargo, podemos proporcionarte un recibo detallado o un estado de cuenta mensual con todas las especificaciones necesarias para que lo presentes a tu compañía de seguros y consultes la posibilidad de un reembolso parcial o total. Recomendamos contactar con tu aseguradora de antemano."
  },
  {
    question: "¿Qué ocurre en la primera sesión de valoración o consulta?",
    answer: "Durante nuestra consulta inicial y sesión de acogida, nos enfocamos en comprender qué te trae por aquí, explorar tu historia personal y definir juntos las metas que esperas alcanzar. Se trata de un diálogo colaborativo, amable e informativo para determinar si existe una buena sintonía terapéutica y delinear tu plan de atención personalizado."
  }
];

export default function App() {
  // Navigation states
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Accordion active index state
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);

  // Contact form submission state
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const toggleFaq = (index: number) => {
    if (activeFaqIndex === index) {
      setActiveFaqIndex(null);
    } else {
      setActiveFaqIndex(index);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setContactSubmitting(false);
      setContactSuccess(true);
      // Clear form
      setContactData({ name: '', email: '', phone: '', message: '' });
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-brand-black text-brand-text font-sans relative overflow-x-hidden luxury-noise selection:bg-brand-gold/30 selection:text-white">
      
      {/* Top Disclaimer Banner */}
      <div className="sticky top-0 z-[100] w-full bg-amber-100 text-amber-950 font-semibold px-4 py-2.5 border-b border-amber-200 shadow-md flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-center transition-all duration-300">
        <span>SITIO DE PRUEBA PARA PSICÓLOGOS</span>
      </div>

      {/* Navigation Bar */}
      <nav className="sticky top-[38px] z-50 w-full bg-brand-black/90 backdrop-blur-md border-b border-brand-border/60 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex items-center justify-between">
          
          {/* Logo / Brand Name */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full border border-brand-gold flex items-center justify-center text-brand-gold text-[10px] tracking-tighter uppercase font-serif group-hover:scale-105 duration-300 shadow-gold-glow">
              Ψ
            </div>
            <span className="font-serif font-semibold text-lg lg:text-xl tracking-tight text-white group-hover:text-brand-gold transition-colors duration-300 flex items-center gap-2">
              <span>Sitio de Prueba <span className="text-brand-gold font-normal lg:font-light">para Psicólogos</span></span>
              <span className="flex items-center gap-1.5 ml-1 select-none">
                <img src="https://flagcdn.com/w40/es.png" alt="Spain Flag" className="w-5 h-3.5 object-cover rounded-[2px] opacity-90 border border-white/5" referrerPolicy="no-referrer" />
              </span>
            </span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-8 font-sans text-sm uppercase tracking-widest font-medium">
            <a href="#about" className="text-brand-muted hover:text-white transition-colors duration-200 text-xs">Nosotros</a>
            <a href="#services" className="text-brand-muted hover:text-white transition-colors duration-200 text-xs">Servicios</a>
            <a href="#approach" className="text-brand-muted hover:text-white transition-colors duration-200 text-xs">Enfoque</a>
            <a href="#faq" className="text-brand-muted hover:text-white transition-colors duration-200 text-xs">FAQ</a>
            <a href="#contact" className="text-brand-muted hover:text-white transition-colors duration-200 text-xs text-brand-gold hover:underline underline-offset-4 font-semibold">Contacto</a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white hover:text-brand-gold p-1 focus:outline-none transition-colors duration-300 cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-[70px] left-0 w-full bg-brand-charcoal border-b border-brand-border py-8 px-6 flex flex-col gap-6 shadow-2xl animate-fade-in">
            <a 
              href="#about" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-brand-text hover:text-brand-gold uppercase tracking-widest text-sm font-medium transition-colors"
            >
              Nosotros
            </a>
            <a 
              href="#services" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-brand-text hover:text-brand-gold uppercase tracking-widest text-sm font-medium transition-colors"
            >
              Servicios
            </a>
            <a 
              href="#approach" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-brand-text hover:text-brand-gold uppercase tracking-widest text-sm font-medium transition-colors"
            >
              Enfoque
            </a>
            <a 
              href="#faq" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-brand-text hover:text-brand-gold uppercase tracking-widest text-sm font-medium transition-colors"
            >
              FAQ
            </a>
            <a 
              href="#contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-brand-gold font-semibold uppercase tracking-widest text-sm transition-colors"
            >
              Contacto
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 md:pt-36 md:pb-44 flex items-center justify-center border-b border-brand-border/40 overflow-hidden bg-brand-black">
        
        {/* Background Image with Dark Gradient Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://i.ibb.co/xtTB6YrY/Whats-App-Image-2026-05-19-at-20-54-18.jpg" 
            alt="Sfondo caldo e raffinato" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-75 filter brightness-95 contrast-100"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-black/70 via-brand-black/40 to-brand-black/90" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black/60 via-transparent to-brand-black/60" />
        </div>

        {/* Subtle decorative gold light flare */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[600px] md:h-[600px] bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none z-0" />

        <div className="max-w-5xl mx-auto px-6 md:px-12 text-center relative z-10 flex flex-col items-center">
          
          <div className="inline-flex items-center gap-2 border border-brand-gold/30 px-3.5 py-1.5 mb-8 bg-brand-charcoal/50 backdrop-blur-sm">
            <Sparkles size={14} className="text-brand-gold animate-pulse" />
            <span className="text-brand-gold uppercase tracking-widest text-[9.5px] font-semibold">Guía Clínica Basada en Evidencia Científica</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-white mb-6 max-w-4xl leading-[1.12]">
            Mereces Sentirte Mejor — <span className="italic font-normal text-brand-gold block mt-2 sm:inline sm:mt-0">Y Puedes Lograrlo.</span>
          </h1>
          
          <p className="font-sans text-brand-text/90 text-lg md:text-xl lg:text-2xl font-light leading-relaxed max-w-3xl mb-12">
            Terapia empática y basada en la evidencia para individuos, adolescentes y familias. Guiada por profesionales calificados.
          </p>

          <div className="flex justify-center w-full max-w-xs">
            <a 
              href="#about"
              className="w-full px-8 py-4 bg-white text-black font-semibold text-xs tracking-widest uppercase hover:bg-brand-gold hover:border-brand-gold transition-all duration-300 gold-glow-button border border-white flex items-center justify-center gap-2 cursor-pointer shadow-gold-glow"
            >
              Descubre más <ArrowRight size={14} />
            </a>
          </div>

          {/* Quick validation markers below hero */}
          <div className="mt-20 flex flex-wrap justify-center items-center gap-x-10 gap-y-4 text-xs font-mono text-brand-muted border-t border-brand-border/40 pt-8 w-full">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-brand-gold" /> Psicólogos Clínicos Autorizados
            </span>
            <span className="flex items-center gap-1.5">
              <LockIcon size={14} /> Plataformas Seguras y Confidenciales
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={14} className="text-brand-gold" /> Programación Flexible de Sesiones
            </span>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 md:py-32 border-b border-brand-border bg-brand-charcoal/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            
            {/* Left Column: Visual Brand Statement */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="relative mb-6 group overflow-hidden border border-brand-border p-2 bg-brand-charcoal shadow-2xl">
                <div className="absolute top-4 left-4 z-10 bg-brand-black/90 border border-brand-gold/30 px-3 py-1 text-[9px] uppercase font-mono tracking-widest font-semibold text-brand-gold">
                  Nuestra Guía Profesional
                </div>
                <img 
                  src="https://i.ibb.co/B2Dkrq1k/Whats-App-Image-2026-05-19-at-20-37-56.jpg" 
                  alt="Incontro clinico terapeutico" 
                  referrerPolicy="no-referrer"
                  className="w-full h-64 md:h-80 object-cover filter brightness-90 contrast-105 hover:brightness-100 transition-all duration-700 ease-out"
                />
              </div>

              <div className="relative mb-8 group overflow-hidden border border-brand-border p-2 bg-brand-charcoal shadow-2xl">
                <div className="absolute top-4 left-4 z-10 bg-brand-black/90 border border-brand-gold/30 px-3 py-1 text-[9px] uppercase font-mono tracking-widest font-semibold text-brand-gold">
                  Espacio de Terapia y Ambiente
                </div>
                <img 
                  src="https://i.ibb.co/6cLZLN0f/Whats-App-Image-2026-05-19-at-20-36-08.jpg" 
                  alt="Stanza di consultazione psicoterapeutica" 
                  referrerPolicy="no-referrer"
                  className="w-full h-64 md:h-80 object-cover filter brightness-90 contrast-105 hover:brightness-100 transition-all duration-700 ease-out"
                />
              </div>

              <div className="w-12 h-px bg-brand-gold mb-6" />
              <span className="text-brand-gold uppercase tracking-widest text-xs font-semibold mb-3">Nuestra Práctica Central</span>
              <h2 className="font-serif text-3xl md:text-4.5xl leading-tight text-white mb-6">
                Redefiniendo el cuidado terapéutico con una metodología de alto nivel y centrada en el paciente.
              </h2>
              <p className="text-brand-muted text-base font-light leading-relaxed mb-8">
                Creemos que una atención psicológica excepcional es un componente fundamental para una vida plena. Al eliminar las barreras tradicionales y aprovechar la investigación empírica, diseñamos caminos pensados para promover un crecimiento clínico y una sanación duraderas.
              </p>
              
              <div className="bg-brand-charcoal/80 p-6 border border-brand-border/80 flex items-start gap-4 shadow-xl">
                <span className="text-2xl text-brand-gold pt-1">💡</span>
                <div>
                  <h4 className="font-serif text-white font-medium mb-1">Nuestra Promesa Universal</h4>
                  <p className="text-xs text-brand-muted leading-relaxed">
                    Utilizamos exclusivamente métodos reconocidos y guiados por la evidencia científica, personalizados según tu estructura biológica, psicológica y social.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Key details */}
            <div className="lg:col-span-7 bg-brand-charcoal p-8 md:p-12 border border-brand-border shadow-2xl relative">
              
              <div className="absolute top-0 right-12 -translate-y-1/2 bg-brand-black border border-brand-border px-4 py-1.5 text-brand-gold text-[10px] uppercase font-mono tracking-widest font-semibold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold inline-block animate-pulse"></span>
                Declaración Oficial del Centro
              </div>

              <span className="text-xs text-brand-gold font-mono tracking-widest uppercase block mb-2">Descripción General del Centro</span>
              <h3 className="font-serif text-2xl md:text-3xl text-white font-medium mb-6">
                Bienvenidos a "Sitio de Prueba para Psicólogos"
              </h3>
              
              <p className="text-brand-text/90 text-base md:text-lg leading-relaxed font-light mb-8">
                Somos un equipo de profesionales de la salud mental calificados y dedicados a ofrecer terapia empática y basada en la evidencia. Nuestros terapeutas poseen títulos avanzados en Psicología Clínica y Trabajo Social, con una amplia experiencia apoyando a individuos, adolescentes y familias a afrontar los desafíos de la vida.
              </p>

              <hr className="border-brand-border mb-8" />

              {/* Robust Key Metrics Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                <div className="border-l-2 border-brand-gold pl-5">
                  <div className="text-2xl md:text-3.5xl font-serif text-white font-bold mb-1">15+ Años</div>
                  <div className="text-xs uppercase tracking-wider text-brand-muted font-medium">Experiencia Combinada</div>
                </div>

                <div className="border-l-2 border-brand-gold pl-5">
                  <div className="text-2xl md:text-3.5xl font-serif text-white font-bold mb-1">5.000+</div>
                  <div className="text-xs uppercase tracking-wider text-brand-muted font-medium">Sesiones Realizadas</div>
                </div>

                <div className="border-l-2 border-brand-gold pl-5">
                  <div className="text-2xl md:text-3.5xl font-serif text-white font-bold mb-1">Global</div>
                  <div className="text-xs uppercase tracking-wider text-brand-muted font-medium">Consultas en Línea Flexibles</div>
                </div>
                
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 md:py-32 border-b border-brand-border bg-brand-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="w-12 h-px bg-brand-gold mx-auto mb-6" />
            <span className="text-brand-gold uppercase tracking-widest text-[11px] font-mono block mb-3 font-semibold">Nuestras Especialidades</span>
            <h2 className="font-serif text-3xl md:text-4.5xl text-white mb-6 font-semibold">
              Especialidades Basadas en Evidencia Científica
            </h2>
            <p className="text-brand-muted text-base md:text-lg font-light leading-relaxed">
              Ofrecemos tratamientos clínicos altamente personalizados y dirigidos a tus etapas específicas de la vida. Nuestras intervenciones están respaldadas por la ciencia y se llevan a cabo con el máximo cuidado.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div 
                key={service.id}
                className="bg-brand-charcoal p-8 border border-brand-border gold-glow-card relative group flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 bg-brand-black border border-brand-border/80 flex items-center justify-center text-3xl mb-8 group-hover:border-brand-gold/60 transition-colors duration-300">
                    {service.emoji}
                  </div>
                  
                  <h3 className="font-serif text-lg md:text-xl text-white font-medium mb-3 group-hover:text-brand-gold transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-xs md:text-sm text-brand-muted leading-relaxed mb-6 font-light">
                    {service.description}
                  </p>
                </div>

                <a 
                  href="#contact"
                  className="mt-4 flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-brand-gold group-hover:underline underline-offset-4 font-semibold text-left w-fit cursor-pointer"
                >
                  Solicitar disponibilidad <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Therapeutic Approach Section */}
      <section id="approach" className="py-24 md:py-32 border-b border-brand-border bg-brand-charcoal/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column Description */}
            <div className="lg:col-span-4 sticky top-28">
              <div className="w-12 h-px bg-brand-gold mb-6" />
              <span className="text-brand-gold uppercase tracking-widest text-xs font-mono block mb-3 font-semibold">Enfoque Terapéutico</span>
              <h2 className="font-serif text-3xl md:text-4.5xl text-white leading-tight mb-6 font-semibold">
                Métodos clínicos centrados en el equilibrio duradero.
              </h2>
              <p className="text-brand-muted text-sm md:text-base font-light leading-relaxed mb-8">
                Nuestra consulta rechaza los enfoques preestablecidos y estandarizados. Utilizamos una metodología integradora, combinando diferentes modalidades basadas en la evidencia para tratar a los clientes de manera integral.
              </p>
              
              <div className="flex flex-col gap-4 border-t border-brand-border pt-8 font-serif italic text-brand-gold text-sm">
                <span>"La validez empírica constituye nuestra base. La empatía completa nuestra sanación."</span>
              </div>
            </div>

            {/* Right Column: Method Details */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              {approaches.map((appr, idx) => (
                <div 
                  key={idx}
                  className="bg-brand-charcoal hover:bg-brand-charcoal/80 p-8 md:p-10 border border-brand-border hover:border-brand-gold/40 transition-all duration-300 relative group"
                >
                  <div className="absolute top-8 right-8 font-serif text-5xl md:text-6xl text-brand-border group-hover:text-brand-gold/10 font-bold select-none transition-colors duration-300">
                    0{idx + 1}
                  </div>
                  
                  <span className="text-brand-gold font-mono text-[10px] uppercase tracking-widest font-semibold block mb-2">
                    {appr.subtitle}
                  </span>
                  
                  <h3 className="font-serif text-xl md:text-2xl text-white font-medium mb-4">
                    {appr.title}
                  </h3>
                  
                  <p className="text-brand-text/90 text-sm md:text-base leading-relaxed font-light max-w-2xl">
                    {appr.description}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 md:py-32 border-b border-brand-border bg-brand-charcoal/20">
        <div className="max-w-4xl mx-auto px-6">
          
          <div className="text-center mb-16">
            <div className="w-12 h-px bg-brand-gold mx-auto mb-6" />
            <span className="text-brand-gold uppercase tracking-widest text-[11px] font-mono block mb-3 font-semibold">Preguntas Comunes</span>
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-6 font-semibold">
              Preguntas Frecuentes
            </h2>
            <p className="text-brand-muted text-sm md:text-base font-light max-w-xl mx-auto">
              Respuestas para aclarar parámetros estructurales, reembolsos de seguros, videoconsultas y qué esperar en las primeras sesiones clínicas.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaqIndex === index;
              return (
                <div 
                  key={index}
                  className={`border border-brand-border transition-all duration-300 ${isOpen ? 'bg-brand-charcoal border-brand-gold/30 shadow-gold-glow' : 'bg-brand-charcoal/40 hover:bg-brand-charcoal/80'}`}
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full text-left px-6 py-5 md:py-6 flex items-center justify-between gap-4 font-serif text-base md:text-lg text-white font-medium hover:text-brand-gold transition-colors focus:outline-none cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <span className="text-brand-gold flex-shrink-0 transition-transform duration-300">
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </span>
                  </button>

                  {/* Pure JS/CSS accordion simulation */}
                  <div 
                    className="overflow-hidden transition-all duration-300"
                    style={{ 
                      maxHeight: isOpen ? '400px' : '0px',
                      opacity: isOpen ? '1' : '0'
                    }}
                  >
                    <div className="px-6 pb-6 pt-1 text-xs md:text-sm text-brand-text/80 leading-relaxed font-light border-t border-brand-border/40">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 md:py-32 border-b border-brand-border bg-brand-black">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="w-12 h-px bg-brand-gold mx-auto mb-6" />
            <span className="text-brand-gold uppercase tracking-widest text-xs font-mono block mb-3 font-semibold">Primer Contacto</span>
            <h2 className="font-serif text-3xl md:text-4xl text-white leading-tight mb-6">
              Comienza tu camino hacia el bienestar hoy mismo.
            </h2>
            <p className="text-brand-muted text-sm md:text-base font-light leading-relaxed">
              Envía un mensaje o ponte en contacto directo con nuestro equipo de atención. Revisamos todas las solicitudes dentro de un día hábil clínico.
            </p>
          </div>
            
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start justify-center">
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center text-brand-gold flex-shrink-0">
                  <MapPin size={16} />
                </div>
                <div>
                  <h4 className="font-serif text-white text-sm font-medium">Dirección del Consultorio</h4>
                  <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                    123 Wellness Avenue, Suite 200,<br />New York, NY 10011 (Dirección Demo)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center text-brand-gold flex-shrink-0">
                  <Phone size={16} />
                </div>
                <div>
                  <h4 className="font-serif text-white text-sm font-medium">Número de Teléfono</h4>
                  <p className="text-xs text-brand-muted mt-1">
                    (555) 000-1234
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center text-brand-gold flex-shrink-0">
                  <Mail size={16} />
                </div>
                <div>
                  <h4 className="font-serif text-white text-sm font-medium">Correo Electrónico Principal</h4>
                  <p className="text-xs text-brand-muted mt-1 hover:text-brand-gold transition-colors">
                    contact@testwebsite4psychologists.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full border border-brand-border flex items-center justify-center text-brand-gold flex-shrink-0">
                  <Clock size={16} />
                </div>
                <div>
                  <h4 className="font-serif text-white text-sm font-medium">Horario Clínico</h4>
                  <p className="text-xs text-brand-muted mt-1">
                    Lunes – Viernes, 9:00 – 18:00
                  </p>
                </div>
              </div>
            </div>

          </div>

          <div className="mt-12 p-5 border-l-2 border-brand-gold/60 bg-brand-charcoal/20 text-[11px] text-brand-muted tracking-wide leading-relaxed font-mono text-center mx-auto max-w-xl">
            Todas las comunicaciones enviadas a través de este canal digital están estrictamente protegidas y reguladas por los parámetros de cumplimiento para el procesamiento seguro de datos de salud.
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="bg-brand-black py-12 md:py-20 border-t border-brand-border/40">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          
          {/* Brand Info */}
          <div className="text-center md:text-left">
            <div className="font-serif font-bold text-lg tracking-wider text-white uppercase mb-2 flex flex-wrap items-center gap-2 justify-center md:justify-start">
              <span>Ψ SITIO DE PRUEBA <span className="text-brand-gold font-light font-serif">PARA PSICÓLOGOS</span></span>
              <span className="flex items-center gap-1.5 ml-1 select-none">
                <img src="https://flagcdn.com/w40/es.png" alt="Spain Flag" className="w-5 h-3.5 object-cover rounded-[2px] opacity-90 border border-white/5" referrerPolicy="no-referrer" />
              </span>
            </div>
            <p className="text-[11px] text-brand-muted max-w-sm leading-relaxed mx-auto md:mx-0 font-light">
              Este es un sitio web de demostración creado con fines únicamente ilustrativos. Todos los servicios clínicos indicados, descripciones y parámetros comerciales son ficticios.
            </p>
          </div>

          {/* Repeat Navigation Links */}
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 font-mono text-[10px] uppercase tracking-widest font-medium text-brand-muted">
            <a href="#about" className="hover:text-white transition-colors">Nosotros</a>
            <a href="#services" className="hover:text-white transition-colors">Servicios</a>
            <a href="#approach" className="hover:text-white transition-colors">Enfoque</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
            <a href="#contact" className="hover:text-brand-gold transition-colors text-brand-gold">Contacto</a>
          </div>

        </div>

        {/* Real Bottom License bar */}
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-8 border-t border-brand-border/40 text-center flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11.5px] text-brand-muted font-light">
            © 2025 Sitio de Prueba para Psicólogos — Solo Sitio Demo. Toda la información proporcionada es ficticia.
          </p>
          <p className="text-[11.5px] text-brand-muted/80 flex items-center gap-1 font-mono">
            Inspirado en excelentes centros clínicos <Heart size={10} className="text-brand-gold inline" /> Representación centrada en el paciente
          </p>
        </div>
      </footer>

    </div>
  );
}

// Custom lock icon to preserve look
function LockIcon({ size }: { size: number }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
      className="text-brand-gold"
    >
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}
