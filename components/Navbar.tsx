"use client";
import React, { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  
  React.useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add('menu-open');
      document.body.style.overflow = 'hidden';
    } else {
      document.body.classList.remove('menu-open');
      document.body.style.overflow = '';
    }
    
    return () => {
      document.body.classList.remove('menu-open');
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const isActive = (path: string) => pathname === path;

  return (
    <>
      <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
        <header className="glass-nav flex items-center justify-between w-full max-w-[980px] px-4 md:px-6 lg:px-8 py-3 rounded-full">
          <div className="flex items-center">
            <Link href="/">
              <img src="/images/logo.png" alt="Grupo COSIAM Logo" className="h-8 w-auto object-contain" />
            </Link>
          </div>
          <nav className="hidden md:flex items-center md:gap-3 lg:gap-6 xl:gap-10">
            <Link className={`md:text-[13px] lg:text-[15px] transition-colors ${isActive('/') ? 'font-semibold text-primary' : 'font-medium text-black hover:text-primary'}`} href="/">Inicio</Link>
            <Link className={`md:text-[13px] lg:text-[15px] transition-colors ${isActive('/servicios') ? 'font-semibold text-primary' : 'font-medium text-black hover:text-primary'}`} href="/servicios">Servicios</Link>
            <Link className={`md:text-[13px] lg:text-[15px] transition-colors ${isActive('/productos') ? 'font-semibold text-primary' : 'font-medium text-black hover:text-primary'}`} href="/productos">Productos</Link>
            <Link className={`md:text-[13px] lg:text-[15px] transition-colors ${isActive('/nosotros') ? 'font-semibold text-primary' : 'font-medium text-black hover:text-primary'}`} href="/nosotros">Nosotros</Link>
            <Link className={`md:text-[13px] lg:text-[15px] transition-colors ${isActive('/contacto') ? 'font-semibold text-primary' : 'font-medium text-black hover:text-primary'}`} href="/contacto">Contacto</Link>
          </nav>
          <div className="flex items-center gap-4">
            <a href="https://wa.me/524772417743" target="_blank" rel="noopener noreferrer" className="hidden sm:block bg-primary text-white text-[12px] uppercase tracking-[0.1em] font-bold px-6 py-2 rounded-full hover:bg-red-700 transition-all">
              Cotizar
            </a>
            <button 
              onClick={toggleMenu}
              className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 focus:outline-none"
              aria-label="Toggle Menu"
            >
              <span className={`block w-6 h-0.5 bg-black transition-transform duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-black transition-opacity duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-black transition-transform duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </button>
          </div>
        </header>

        {/* Mobile Menu Overlay */}
        <div className={`fixed inset-0 bg-white/95 backdrop-blur-xl z-[60] flex flex-col items-center justify-center space-y-8 transition-transform duration-500 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden`}>
          <button 
            onClick={toggleMenu}
            className="absolute top-8 right-8 text-black focus:outline-none"
            aria-label="Close Menu"
          >
            <span className="material-icons-round text-3xl">close</span>
          </button>
          
          <div className="flex flex-col items-center space-y-6 text-2xl font-bold text-black">
            <Link onClick={toggleMenu} className={`transition-colors ${isActive('/') ? 'text-primary' : 'hover:text-primary'}`} href="/">Inicio</Link>
            <Link onClick={toggleMenu} className={`transition-colors ${isActive('/servicios') ? 'text-primary' : 'hover:text-primary'}`} href="/servicios">Servicios</Link>
            <Link onClick={toggleMenu} className={`transition-colors ${isActive('/productos') ? 'text-primary' : 'hover:text-primary'}`} href="/productos">Productos</Link>
            <Link onClick={toggleMenu} className={`transition-colors ${isActive('/nosotros') ? 'text-primary' : 'hover:text-primary'}`} href="/nosotros">Nosotros</Link>
            <Link onClick={toggleMenu} className={`transition-colors ${isActive('/contacto') ? 'text-primary' : 'hover:text-primary'}`} href="/contacto">Contacto</Link>
            <a onClick={toggleMenu} href="https://wa.me/524772417743" target="_blank" rel="noopener noreferrer" className="mt-4 bg-primary text-white text-lg uppercase tracking-widest font-bold px-10 py-4 rounded-full shadow-xl">
              Cotizar
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
