import React from 'react';
import { ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2531&auto=format&fit=crop" 
          alt="Reforma de lujo en salón moderno" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-corporate-dark/90 to-corporate-blue/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center md:text-left">
        <div className="max-w-3xl">
          <div className="inline-block px-3 py-1 mb-6 border border-corporate-gold/50 rounded-full bg-corporate-dark/50 backdrop-blur-sm">
            <span className="text-corporate-gold text-sm font-semibold tracking-wider uppercase">Calidad y Compromiso en Sevilla</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight">
            Reformamos, construimos <br/> y damos valor a <span className="text-corporate-gold">tu hogar</span>.
          </h1>
          
          <p className="text-lg md:text-xl text-slate-200 mb-10 max-w-2xl font-light">
            Más de 15 años transformando espacios en el Aljarafe. Especialistas en reformas integrales, obra nueva y gestión inmobiliaria premium.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a 
              href="#contacto" 
              onClick={(e) => handleScroll(e, 'contacto')}
              className="bg-corporate-gold hover:bg-corporate-goldLight text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-corporate-gold/20 cursor-pointer"
            >
              Solicitar Presupuesto
              <ChevronRight size={20} />
            </a>
            <a 
              href="#servicios" 
              onClick={(e) => handleScroll(e, 'servicios')}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-lg font-semibold text-lg transition-all cursor-pointer"
            >
              Ver Servicios
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center p-2">
            <div className="w-1 h-3 bg-corporate-gold rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;