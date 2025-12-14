import React from 'react';
import { Award, Users, ShieldCheck, CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="nosotros" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Image Grid */}
          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=800&auto=format&fit=crop" 
                alt="Arquitecto revisando planos" 
                className="rounded-2xl shadow-lg w-full h-64 object-cover"
              />
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop" 
                alt="Obra en construcción" 
                className="rounded-2xl shadow-lg w-full h-64 object-cover mt-8"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-corporate-gold font-semibold tracking-wider uppercase mb-2">Sobre Nosotros</h2>
            <h3 className="text-4xl font-serif font-bold text-corporate-dark mb-6">
              Construyendo confianza desde 2008 en el Aljarafe.
            </h3>
            <p className="text-slate-600 mb-6 text-lg leading-relaxed">
              En <strong>Construcciones Aljarafe</strong>, no solo levantamos muros, creamos hogares. Nacimos con la vocación de ofrecer un servicio integral que combine la excelencia técnica de la construcción con la visión estética de las reformas modernas.
            </p>
            <p className="text-slate-600 mb-8 text-lg leading-relaxed">
              Nuestro equipo multidisciplinar está formado por arquitectos, aparejadores, interioristas y jefes de obra con amplia experiencia en el sector. Nos enorgullece ser un referente de calidad en la provincia de Sevilla.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <div className="bg-blue-50 p-2 rounded-lg text-corporate-blue">
                   <Award size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-corporate-dark">Calidad Premium</h4>
                  <p className="text-sm text-slate-500">Materiales de primera y acabados perfectos.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-amber-50 p-2 rounded-lg text-corporate-gold">
                   <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-corporate-dark">Garantía Total</h4>
                  <p className="text-sm text-slate-500">Compromiso y seguridad en cada proyecto.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-slate-100 p-2 rounded-lg text-slate-700">
                   <Users size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-corporate-dark">Trato Personal</h4>
                  <p className="text-sm text-slate-500">Asesoramiento cercano y constante.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-green-50 p-2 rounded-lg text-green-600">
                   <CheckCircle2 size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-corporate-dark">Plazos Cumplidos</h4>
                  <p className="text-sm text-slate-500">Planificación estricta y sin sorpresas.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;