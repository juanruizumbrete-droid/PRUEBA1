import React, { useState, useEffect } from 'react';
import { Menu, X, HardHat } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    // Remove hash if present to get ID
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      // scrollIntoView respects scroll-padding-top defined in CSS
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-lg ${isScrolled ? 'bg-corporate-blue text-white' : 'bg-white text-corporate-blue'}`}>
            <HardHat size={24} />
          </div>
          <div className="flex flex-col">
            <span className={`font-serif text-xl font-bold leading-none ${isScrolled ? 'text-corporate-dark' : 'text-white'}`}>
              CONSTRUCCIONES
            </span>
            <span className={`text-xs font-semibold tracking-widest ${isScrolled ? 'text-corporate-gold' : 'text-gray-200'}`}>
              ALJARAFE
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.href} 
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className={`text-sm font-medium transition-colors hover:text-corporate-gold cursor-pointer ${
                isScrolled ? 'text-slate-700' : 'text-white/90'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a 
            href="#contacto"
            onClick={(e) => handleNavClick(e, '#contacto')}
            className="bg-corporate-gold hover:bg-corporate-goldLight text-white px-5 py-2 rounded-full font-medium text-sm transition-all transform hover:scale-105 shadow-lg cursor-pointer"
          >
            Pedir Presupuesto
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-corporate-gold"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} className={isScrolled ? 'text-slate-800' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100">
          <div className="flex flex-col py-4">
            {NAV_ITEMS.map((item) => (
              <a 
                key={item.href} 
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="px-6 py-3 text-slate-700 hover:bg-slate-50 hover:text-corporate-gold font-medium border-b border-slate-50 last:border-0 cursor-pointer"
              >
                {item.label}
              </a>
            ))}
            <div className="p-4">
               <a 
                href="#contacto"
                onClick={(e) => handleNavClick(e, '#contacto')}
                className="block w-full text-center bg-corporate-blue text-white px-5 py-3 rounded-lg font-medium cursor-pointer"
              >
                Solicitar Presupuesto
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;