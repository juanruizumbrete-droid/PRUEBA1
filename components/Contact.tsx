import React, { useState } from 'react';
import { Phone, Mail, MapPin, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate network request
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-corporate-gold font-semibold tracking-wider uppercase mb-2">Contacto</h2>
            <h3 className="text-4xl font-serif font-bold text-corporate-dark mb-6">Hablemos de su proyecto</h3>
            <p className="text-slate-600 mb-10 text-lg">
              ¿Tiene una idea en mente o busca una propiedad? Solicite su presupuesto gratuito y sin compromiso. Nuestro equipo le atenderá en menos de 24 horas.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="bg-slate-100 p-3 rounded-full text-corporate-blue">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-corporate-dark text-lg">Teléfono</h4>
                  <p className="text-slate-600">+34 954 00 00 00</p>
                  <p className="text-slate-500 text-sm">Lunes a Viernes, 9:00 - 19:00</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-slate-100 p-3 rounded-full text-corporate-blue">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-corporate-dark text-lg">Email</h4>
                  <p className="text-slate-600">info@construccionesaljarafe.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-slate-100 p-3 rounded-full text-corporate-blue">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-corporate-dark text-lg">Ubicación</h4>
                  <p className="text-slate-600">Parque Empresarial PISA</p>
                  <p className="text-slate-600">Mairena del Aljarafe, 41927, Sevilla</p>
                </div>
              </div>
            </div>

            {/* Fake Map */}
            <div className="w-full h-64 bg-slate-200 rounded-xl overflow-hidden relative shadow-inner group cursor-pointer">
               <img 
                 src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1200&auto=format&fit=crop" 
                 alt="Mapa de ubicación" 
                 className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-500"
               />
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 p-3 rounded-lg shadow-lg flex items-center gap-2 backdrop-blur-sm">
                    <MapPin className="text-red-500 fill-current" />
                    <span className="font-bold text-slate-800">Oficina Principal</span>
                  </div>
               </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-slate-50 p-8 md:p-10 rounded-3xl shadow-lg border border-slate-100 relative overflow-hidden">
            {formStatus === 'success' ? (
              <div className="absolute inset-0 bg-white flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-500">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-500 mb-6">
                  <CheckCircle size={40} />
                </div>
                <h3 className="text-2xl font-bold text-corporate-dark mb-2">¡Mensaje Enviado!</h3>
                <p className="text-slate-600 mb-8">
                  Gracias por contactar con Construcciones Aljarafe. Hemos recibido su solicitud y nos pondremos en contacto con usted a la mayor brevedad posible.
                </p>
                <button 
                  onClick={() => setFormStatus('idle')}
                  className="text-corporate-blue font-semibold hover:underline"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <>
                <h4 className="text-2xl font-bold text-corporate-dark mb-6">Envíenos un mensaje</h4>
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Nombre completo</label>
                      <input 
                        required
                        type="text" 
                        id="name" 
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-corporate-gold focus:ring-2 focus:ring-corporate-gold/20 outline-none transition-all"
                        placeholder="Juan Pérez"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">Teléfono</label>
                      <input 
                        required
                        type="tel" 
                        id="phone" 
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-corporate-gold focus:ring-2 focus:ring-corporate-gold/20 outline-none transition-all"
                        placeholder="600 000 000"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Correo electrónico</label>
                    <input 
                      required
                      type="email" 
                      id="email" 
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-corporate-gold focus:ring-2 focus:ring-corporate-gold/20 outline-none transition-all"
                      placeholder="juan@ejemplo.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-2">Tipo de servicio</label>
                    <select 
                      id="service" 
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-corporate-gold focus:ring-2 focus:ring-corporate-gold/20 outline-none transition-all bg-white"
                    >
                      <option>Seleccione una opción</option>
                      <option>Reforma Integral</option>
                      <option>Obra Nueva</option>
                      <option>Compra de Inmueble</option>
                      <option>Venta de Inmueble</option>
                      <option>Otro</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Mensaje</label>
                    <textarea 
                      required
                      id="message" 
                      rows={4} 
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-corporate-gold focus:ring-2 focus:ring-corporate-gold/20 outline-none transition-all"
                      placeholder="Describa brevemente su proyecto..."
                    ></textarea>
                  </div>

                  <div className="flex items-start gap-2">
                    <input required type="checkbox" id="privacy" className="mt-1 text-corporate-gold focus:ring-corporate-gold rounded border-gray-300" />
                    <label htmlFor="privacy" className="text-sm text-slate-500">
                      He leído y acepto la <a href="#" className="text-corporate-blue hover:underline">política de privacidad</a>.
                    </label>
                  </div>

                  <button 
                    disabled={formStatus === 'submitting'}
                    type="submit" 
                    className="w-full bg-corporate-blue hover:bg-corporate-dark text-white font-bold py-4 rounded-lg transition-colors shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {formStatus === 'submitting' ? (
                      <span className="flex items-center gap-2">
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                        Enviando...
                      </span>
                    ) : 'Enviar Solicitud'}
                  </button>
                </form>
              </>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;