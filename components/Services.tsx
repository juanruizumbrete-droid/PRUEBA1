import React from 'react';
import { SERVICES } from '../constants';
import { ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('contacto');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="servicios" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-corporate-gold font-semibold tracking-wider uppercase mb-2">Nuestros Servicios</h2>
          <h3 className="text-4xl font-serif font-bold text-corporate-dark mb-4">Soluciones Integrales para su Inmueble</h3>
          <p className="text-slate-600">
            Cubrimos todas las necesidades del sector inmobiliario y de la construcción. Desde la búsqueda del terreno hasta la entrega de llaves.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-slate-100 group">
              <div className="w-14 h-14 bg-corporate-blue/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-corporate-blue transition-colors duration-300">
                <service.icon className="text-corporate-blue group-hover:text-white transition-colors duration-300" size={28} />
              </div>
              <h4 className="text-xl font-bold text-corporate-dark mb-3">{service.title}</h4>
              <p className="text-slate-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <a 
                href="#contacto" 
                onClick={handleScroll}
                className="inline-flex items-center text-corporate-gold font-semibold hover:text-corporate-goldLight transition-colors cursor-pointer"
              >
                Más información <ArrowRight size={16} className="ml-2" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;