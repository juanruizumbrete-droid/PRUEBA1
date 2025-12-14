import React, { useState } from 'react';
import { PROPERTIES } from '../constants';
import { Property } from '../types';
import { MapPin, Layout, ArrowUpRight, X, Check } from 'lucide-react';

const RealEstate: React.FC = () => {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const openProperty = (property: Property) => {
    setSelectedProperty(property);
    document.body.style.overflow = 'hidden';
  };

  const closeProperty = () => {
    setSelectedProperty(null);
    document.body.style.overflow = 'unset';
  };

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    if (selectedProperty) closeProperty();
    
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inmuebles" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <h2 className="text-corporate-gold font-semibold tracking-wider uppercase mb-2">Viviendas en Venta</h2>
            <h3 className="text-4xl font-serif font-bold text-corporate-dark">Oportunidades Destacadas</h3>
          </div>
          <a 
            href="#contacto" 
            onClick={(e) => handleScroll(e, 'contacto')}
            className="hidden md:flex items-center gap-2 text-corporate-blue font-semibold hover:underline mt-4 md:mt-0 cursor-pointer"
          >
            Ver todas las propiedades <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROPERTIES.map((property) => (
            <div key={property.id} className="bg-slate-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group flex flex-col h-full">
              <div className="relative h-64 overflow-hidden cursor-pointer" onClick={() => openProperty(property)}>
                <img 
                  src={property.imageUrl} 
                  alt={property.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-semibold shadow-md ${property.type === 'Venta' ? 'bg-corporate-gold text-white' : 'bg-corporate-blue text-white'}`}>
                  {property.type}
                </div>
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-4">
                  <span className="text-white font-bold text-xl">{property.price}</span>
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <h4 
                  className="text-xl font-bold text-corporate-dark mb-2 line-clamp-1 cursor-pointer hover:text-corporate-gold transition-colors"
                  onClick={() => openProperty(property)}
                >
                  {property.title}
                </h4>
                
                <div className="flex items-center text-slate-500 mb-4 text-sm">
                  <MapPin size={16} className="mr-1 text-corporate-gold" />
                  {property.location}
                </div>
                
                <div className="border-t border-slate-200 pt-4 flex items-center text-slate-600 text-sm font-medium mb-4">
                  <Layout size={16} className="mr-2 text-corporate-blue" />
                  {property.specs}
                </div>

                <div className="mt-auto">
                  <button 
                    onClick={() => openProperty(property)}
                    className="block w-full text-center border border-corporate-dark text-corporate-dark py-2 rounded-lg hover:bg-corporate-dark hover:text-white transition-colors font-medium"
                  >
                    Ver Detalles
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <a 
            href="#contacto" 
            onClick={(e) => handleScroll(e, 'contacto')}
            className="inline-flex items-center gap-2 text-corporate-blue font-semibold cursor-pointer"
          >
            Ver todas las propiedades <ArrowUpRight size={18} />
          </a>
        </div>
      </div>

      {/* Property Modal */}
      {selectedProperty && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity" onClick={closeProperty}></div>
          
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative z-10 shadow-2xl animate-in fade-in zoom-in duration-300">
            <button 
              onClick={closeProperty}
              className="absolute top-4 right-4 bg-white/80 hover:bg-white p-2 rounded-full text-slate-800 transition-colors z-20"
            >
              <X size={24} />
            </button>

            <div className="flex flex-col md:flex-row">
              {/* Image Side */}
              <div className="w-full md:w-1/2 h-64 md:h-auto relative">
                 <img 
                  src={selectedProperty.imageUrl} 
                  alt={selectedProperty.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4">
                   <span className="bg-corporate-gold text-white px-4 py-2 rounded-lg font-bold text-xl shadow-lg">
                     {selectedProperty.price}
                   </span>
                </div>
              </div>

              {/* Info Side */}
              <div className="w-full md:w-1/2 p-8 bg-white">
                <div className="mb-6">
                  <span className={`text-xs font-bold uppercase tracking-wider py-1 px-2 rounded mb-2 inline-block ${selectedProperty.type === 'Venta' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>
                    En {selectedProperty.type}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-corporate-dark mb-2">
                    {selectedProperty.title}
                  </h3>
                  <div className="flex items-center text-slate-500">
                    <MapPin size={18} className="mr-1 text-corporate-gold" />
                    {selectedProperty.location}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-slate-50 rounded-xl">
                  {selectedProperty.features.slice(0, 4).map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-slate-700">
                      <Check size={16} className="text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="mb-8">
                  <h4 className="font-bold text-corporate-dark mb-2">Descripción</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {selectedProperty.description}
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                   <a 
                     href="#contacto" 
                     onClick={(e) => handleScroll(e, 'contacto')}
                     className="bg-corporate-blue hover:bg-corporate-dark text-white text-center py-3 rounded-lg font-semibold transition-colors cursor-pointer"
                   >
                     Contactar por este inmueble
                   </a>
                   <a 
                     href={`https://wa.me/34600000000?text=Hola, estoy interesado en: ${selectedProperty.title}`} 
                     target="_blank" 
                     rel="noreferrer"
                     className="bg-green-50 hover:bg-green-100 text-green-700 border border-green-200 text-center py-3 rounded-lg font-semibold transition-colors"
                   >
                     Consultar por WhatsApp
                   </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default RealEstate;