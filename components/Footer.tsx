import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
             <Link href="/">
            <img
              alt="Grupo COSIAM Logo"
              className="h-12 mb-8 object-contain"
              src="/images/logo.png"
            />
             </Link>
            <p className="mb-6 leading-relaxed">
              Líderes en soluciones técnicas para la industria alimenticia en México, comprometidos con la eficiencia y el éxito de nuestros clientes.
            </p>
            <div className="flex space-x-4">
              <a className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all" href="https://www.linkedin.com/company/grupo-cosiam-sa-de-cv/" target="_blank" rel="noopener noreferrer">
                <span className="sr-only">LinkedIn</span>
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path>
                </svg>
              </a>
              <a className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all" href="https://www.facebook.com/p/Grupo-Cosiam-100087435507235/" target="_blank" rel="noopener noreferrer">
                <span className="sr-only">Facebook</span>
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.249h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path>
                </svg>
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold text-lg mb-8 uppercase tracking-widest text-sm">Navegación</h4>
            <ul className="space-y-4">
              <li><Link className="hover:text-primary transition-colors" href="/">Inicio</Link></li>
              <li><Link className="hover:text-primary transition-colors" href="/servicios">Servicios</Link></li>
              <li><Link className="hover:text-primary transition-colors" href="/productos">Productos</Link></li>
              <li><Link className="hover:text-primary transition-colors" href="/nosotros">Nosotros</Link></li>
              <li><Link className="hover:text-primary transition-colors" href="/contacto">Contacto</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-lg mb-8 uppercase tracking-widest text-sm">Soporte</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="material-icons-round text-primary text-sm mt-1 mr-3">schedule</span>
                <span>Lun - Vie: 9AM - 6PM<br />Emergencias 24/7</span>
              </li>
              <li className="flex items-start">
                <span className="material-icons-round text-primary text-sm mt-1 mr-3">location_on</span>
                <span>Blvd José María Morelos #425, Int 7, San Pablo, León, Gto. Plaza La Cima</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-lg mb-8 uppercase tracking-widest text-sm">Contacto</h4>
            <ul className="space-y-4">
              <li className="flex items-center">
                <span className="material-icons-round text-primary mr-3">phone</span>
                <span>477 241 77 43</span>
              </li>
              <li className="flex items-center">
                <span className="material-icons-round text-primary mr-3">mail_outline</span>
                <span>d.operativo@grupocosiam.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium">
          <p>© 2024 Grupo COSIAM S.A. de C.V. Todos los derechos reservados.</p>
          <p>Desarrollado por <a href="https://blackcherrydevs.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline transition-all">Blackcherry</a></p>
          <div className="flex space-x-6">
            <Link className="hover:text-white transition-colors" href="/aviso-de-privacidad">Aviso de Privacidad</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
