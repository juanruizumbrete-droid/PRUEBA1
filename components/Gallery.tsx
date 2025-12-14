import React, { useState } from 'react';
import { X } from 'lucide-react';
import { PROJECTS_GALLERY } from '../constants';

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="proyectos" className="py-20 bg-corporate-dark text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-corporate-gold font-semibold tracking-wider uppercase mb-2">Galería de Proyectos</h2>
          <h3 className="text-4xl font-serif font-bold">Nuestros Últimos Trabajos</h3>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            Descubra la calidad de nuestros acabados y la atención al detalle en cada reforma y obra nueva.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROJECTS_GALLERY.map((project, idx) => (
            <div 
              key={idx} 
              className="relative group overflow-hidden rounded-xl aspect-[4/5] cursor-pointer"
              onClick={() => setSelectedImage(project.url)}
            >
              <img 
                src={project.url} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-corporate-gold text-xs font-semibold uppercase tracking-wider mb-1">Proyecto Realizado</p>
                  <h4 className="text-lg font-bold leading-tight">{project.title}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-[70] bg-black/95 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
          <button 
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={40} />
          </button>
          <img 
            src={selectedImage} 
            alt="Proyecto ampliado" 
            className="max-w-full max-h-[90vh] object-contain rounded shadow-2xl"
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}
    </section>
  );
};

export default Gallery;