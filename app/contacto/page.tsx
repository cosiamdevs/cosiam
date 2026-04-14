"use client";
import React from "react";

export default function ContactoPage() {
  return (
    <div className="min-h-screen bg-[#F5F5F7] text-slate-900 transition-colors duration-300">
      
      {/* Hero Section */}
      <header className="relative pt-16 overflow-hidden h-[500px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Customer Support Background" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOPPTY6So7knISPakM0S9glIrrARymNpxY4IJ6L9ax8wrX7EsQywp3Yze5ADFaEhU3Cep9JuwwmQbBMAFtH8JjUD30h737VPnKespzrlG_myp9djgnATrhvHqfNbFMbyT0tdHvuEQF1FetRO6IDOKMIamb0g2qdlkHAJOqVmoSgji-V2MdffJ9jikHC8Tcg2NfGa2kJPkTIT7elYEZHco48EkjtnOqwobl4BpyG1YchrLBY6HftnSJdrjwXdW1GLDClMjz74mN"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
            ¿En qué te podemos ayudar?
          </h1>
          <p className="mt-4 text-xl text-white/80 max-w-2xl mx-auto font-light">
            Nuestro equipo de expertos está listo para brindarte el soporte que tu negocio necesita.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 -mt-20 relative z-20 pb-20">
        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {[
            { icon: "headset_mic", title: "Soporte Técnico", desc: "Comprometidos con nuestro servicio te brindamos el mejor soporte técnico especializado." },
            { icon: "support_agent", title: "Atención a Clientes", desc: "Cotiza los equipos y servicios que tenemos a tu disposición para tu negocio." },
            { icon: "engineering", title: "Proyectos", desc: "Te ayudamos a cumplir tus objetivos con proyectos integrales a tu medida." },
            { icon: "verified", title: "Garantías", desc: "Consulta las condiciones de garantía de tus equipos y asegura tu inversión." },
            { icon: "help_outline", title: "Dudas", desc: "Estamos disponibles para cualquier duda que puedas tener acerca de nuestros servicios." },
            { icon: "shopping_cart", title: "Refacciones", desc: "Adquiere refacciones originales para tus equipos con entrega garantizada." }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-[24px] shadow-xl border border-slate-100 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <span className="material-icons-round text-primary text-3xl">{item.icon}</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-black">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Contact Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {/* Soporte Técnico Section */}
          <section className="bg-white rounded-[24px] p-6 md:p-14 shadow-xl border border-slate-100 flex flex-col h-full transition-transform hover:-translate-y-1 duration-300">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 md:mb-12 gap-6 sm:gap-4">
              <div className="flex items-center gap-4 md:gap-6">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary text-2xl md:text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>build</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-black">Soporte Técnico</h2>
              </div>
              <div className="bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-sm">schedule</span>
                <span className="text-primary text-[10px] md:text-[11px] font-bold tracking-widest uppercase">Servicio 24/7</span>
              </div>
            </div>
            
            <div className="space-y-6 md:space-y-10 flex-grow">
              <div>
                <h4 className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.15em] text-slate-400 mb-4 md:mb-6">Llámanos ahora</h4>
                <a 
                  className="group flex items-center justify-between bg-[#F5F5F7] p-4 md:p-6 rounded-2xl hover:bg-gray-100 transition-all border border-slate-100 overflow-hidden" 
                  href="tel:4772417744"
                >
                  <div className="flex items-center gap-3 md:gap-5 min-w-0">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm shrink-0">
                      <span className="material-symbols-outlined text-primary text-xl">call</span>
                    </div>
                    <span className="text-lg md:text-xl font-semibold text-black truncate">477-241-77-44</span>
                  </div>
                  <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors shrink-0">chevron_right</span>
                </a>
              </div>
              <div>
                <h4 className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.15em] text-slate-400 mb-4 md:mb-6">Envíanos un correo</h4>
                <a 
                  className="flex items-center gap-3 md:gap-5 bg-[#F5F5F7] p-4 md:p-6 rounded-2xl hover:bg-gray-100 transition-all border border-slate-100 overflow-hidden" 
                  href="mailto:d.operativo@grupocosiam.com"
                >
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm shrink-0">
                    <span className="material-symbols-outlined text-primary text-xl">mail</span>
                  </div>
                  <span className="text-base md:text-lg font-medium text-black truncate">d.operativo@grupocosiam.com</span>
                </a>
              </div>
            </div>
            <div className="mt-16 pt-8 border-t border-slate-100">
              <p className="text-sm text-slate-500 leading-relaxed">Atención especializada para emergencias industriales y comerciales.</p>
            </div>
          </section>

          {/* Atención a Clientes Section */}
          <section className="bg-white rounded-[24px] p-6 md:p-14 shadow-xl border border-slate-100 flex flex-col h-full transition-transform hover:-translate-y-1 duration-300">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-6 mb-8 md:mb-12">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-primary text-2xl md:text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>help</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-black">Atención a Clientes</h2>
            </div>

            <div className="space-y-6 md:space-y-10 flex-grow">
              <div>
                <h4 className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.15em] text-slate-400 mb-4 md:mb-6">Contacto Directo</h4>
                <div className="space-y-4">
                  <a 
                    className="group flex items-center justify-between bg-[#F8FFF9] p-4 md:p-6 rounded-2xl hover:bg-green-50 transition-all border border-green-100 overflow-hidden" 
                    href="https://wa.me/4772417743"
                  >
                    <div className="flex items-center gap-3 md:gap-5 min-w-0">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm shrink-0">
                        <span className="material-symbols-outlined text-green-500 text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>chat</span>
                      </div>
                      <div className="min-w-0">
                        <span className="block text-lg md:text-xl font-semibold text-black truncate">477-241-77-43</span>
                        <span className="text-[9px] md:text-[10px] font-bold text-green-600 uppercase tracking-wider truncate">Whatsapp Corporativo</span>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-green-400 group-hover:translate-x-1 transition-transform shrink-0">chevron_right</span>
                  </a>
                  <a 
                    className="group flex items-center gap-3 md:gap-5 bg-[#F5F5F7] p-4 md:p-6 rounded-2xl hover:bg-gray-100 transition-all border border-slate-100 overflow-hidden" 
                    href="tel:4777645508"
                  >
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm shrink-0">
                      <span className="material-symbols-outlined text-primary text-xl">call</span>
                    </div>
                    <span className="text-lg md:text-xl font-semibold text-black truncate">477-764-55-08</span>
                  </a>
                </div>
              </div>
              <div>
                <h4 className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.15em] text-slate-400 mb-4 md:mb-6">Correo para Cotizaciones</h4>
                <a 
                  className="flex items-center gap-3 md:gap-5 bg-[#F5F5F7] p-4 md:p-6 rounded-2xl hover:bg-gray-100 transition-all border border-slate-100 overflow-hidden" 
                  href="mailto:d.comercial@grupocosiam.com"
                >
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm shrink-0">
                    <span className="material-symbols-outlined text-primary text-xl">mail</span>
                  </div>
                  <span className="text-base md:text-lg font-medium text-black truncate">d.comercial@grupocosiam.com</span>
                </a>
              </div>
            </div>
            <div className="mt-8 md:mt-16 pt-6 md:pt-8 border-t border-slate-100 flex items-center gap-2">
              <span className="material-symbols-outlined text-slate-400 text-lg">schedule</span>
              <p className="text-xs md:text-sm text-slate-500">Lunes - Viernes: 9:00 AM - 6:00 PM</p>
            </div>
          </section>
        </div>

        {/* Location Section */}
        <section className="mt-20">
          <h2 className="text-3xl font-bold mb-8 text-center text-black">Nuestra Ubicación</h2>
          <div className="rounded-[24px] overflow-hidden shadow-2xl border-4 border-white h-[360px]">
            <iframe 
              allowFullScreen={true} 
              className="grayscale-0" 
              height="100%" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade" 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.411621379104!2d-101.6219468!3d21.1360061!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x842bc02e604084f7%3A0xc6c42a66e4479e00!2sBlvd.%20Jos%C3%A9%20Mar%C3%ADa%20Morelos%20425%2C%20San%20Pablo%2C%2037207%20Le%C3%B3n%2C%20Gto.!5e0!3m2!1sen!2smx!4v1700000000000!5m2!1sen!2smx" 
              style={{ border: 0 }} 
              width="100%"
            ></iframe>
          </div>
          <div className="mt-6 text-center">
            <p className="text-slate-600 font-medium">Blvd José María Morelos #425 Interior 7, San Pablo, 37207 León de los Aldama, Gto. Dentro de Plaza la Cima</p>
          </div>
        </section>
      </main>
    </div>
  );
}
