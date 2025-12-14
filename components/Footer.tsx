import React from 'react';
import { HardHat, Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-corporate-dark text-slate-400 py-12 border-t border-slate-800">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-white p-1.5 rounded-lg text-corporate-dark">
                <HardHat size={20} />
              </div>
              <span className="text-white font-serif font-bold text-lg">CONSTRUCCIONES ALJARAFE</span>
            </div>
            <p className="text-sm mb-6">
              Líderes en construcción, reformas y gestión inmobiliaria en Sevilla y el Aljarafe. Calidad, confianza y compromiso.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Empresa</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#nosotros" className="hover:text-corporate-gold transition-colors">Sobre Nosotros</a></li>
              <li><a href="#proyectos" className="hover:text-corporate-gold transition-colors">Proyectos Realizados</a></li>
              <li><a href="#" className="hover:text-corporate-gold transition-colors">Trabaja con nosotros</a></li>
              <li><a href="#" className="hover:text-corporate-gold transition-colors">Blog de Reformas</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Servicios</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-corporate-gold transition-colors">Reformas Integrales</a></li>
              <li><a href="#" className="hover:text-corporate-gold transition-colors">Obra Nueva</a></li>
              <li><a href="#" className="hover:text-corporate-gold transition-colors">Compra-Venta</a></li>
              <li><a href="#" className="hover:text-corporate-gold transition-colors">Certificados Energéticos</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-corporate-gold transition-colors">Aviso Legal</a></li>
              <li><a href="#" className="hover:text-corporate-gold transition-colors">Política de Privacidad</a></li>
              <li><a href="#" className="hover:text-corporate-gold transition-colors">Política de Cookies</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Construcciones Aljarafe S.L. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;