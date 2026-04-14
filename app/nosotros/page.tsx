"use client";
import React from "react";

export default function NosotrosPage() {
  return (
    <div className="min-h-screen bg-[#F5F5F7]">
      
      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=2000')" 
          }}
        ></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6">
            Conócenos
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto font-light">
            Impulsando la industria gastronómica con soluciones integrales y servicio de clase mundial.
          </p>
        </div>
      </header>

      {/* Intro Cards */}
      <section className="py-24 px-6 max-w-7xl mx-auto -mt-32 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white p-8 md:p-12 rounded-[24px] shadow-xl border border-slate-100 transition-transform hover:-translate-y-1 duration-300">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-primary">corporate_fare</span>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-black">Nosotros</h3>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              Somos un corporativo de servicios a la industria alimenticia y manufacturera dirigidos al mantenimiento de equipo de cocina industrial. Nuestra pasión por la excelencia nos define.
            </p>
          </div>
          <div className="bg-white p-8 md:p-12 rounded-[24px] shadow-xl border border-slate-100 transition-transform hover:-translate-y-1 duration-300">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-primary">engineering</span>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-black">Nuestro Trabajo</h3>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              Reconocidos como líderes en mantenimiento preventivo, correctivo y puesta en marcha. Aseguramos que su infraestructura opere al 100% de su capacidad.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 md:p-12 rounded-[24px] shadow-xl border border-slate-100 transition-transform hover:-translate-y-1 duration-300">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-primary">groups</span>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-black">Nuestro Equipo</h3>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              Personal certificado y en constante capacitación para garantizar la plena satisfacción de los clientes.
            </p>
          </div>
          <div className="bg-white p-8 md:p-12 rounded-[24px] shadow-xl border border-slate-100 transition-transform hover:-translate-y-1 duration-300">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-primary">public</span>
            </div>
            <h3 className="text-2xl font-bold mb-4 text-black">Ubicaciones</h3>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              Base en León y Querétaro, con cobertura en Aguascalientes, San Luis Potosí y Guadalajara.
            </p>
          </div>
        </div>
      </section>

      {/* Mision / Vision / Valores */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          {/* MISION */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-32">
            <div className="order-2 lg:order-1 space-y-6">
              <span className="text-primary font-bold tracking-widest uppercase text-sm block mb-4">Nuestro Propósito</span>
              <h2 className="text-5xl md:text-6xl font-bold text-black tracking-tight">MISIÓN</h2>
              <p className="text-slate-600 leading-relaxed text-lg font-medium">
                Nuestra Misión es seguir siendo una Empresa seria, dedicada y capacitada profesionalmente, para garantizar la plena satisfacción de los clientes, a través del personal calificado y la confianza para resolver las necesidades de sus equipos en tiempo y forma.
              </p>
            </div>
            <div className="order-1 lg:order-2">
              <img 
                alt="Misión COSIAM" 
                className="rounded-[24px] shadow-2xl object-cover aspect-[4/3] w-4/5 mx-auto md:w-1/2 lg:w-full block" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-TwEHtdsVIbFM6kN9ATWuqQZuhyJeLeIFWAxsYQOs4SPl-9xzclGE5hGNXjzPXtvN9blFGwvbtB3Di8LweaVm3dLoqVOQd4GC-1GTUCDcGpa5hkpwN5ZKnxe-sOEUbm-S0RwP3_o8BPEVHmoXm6QPZYn5gXu6BcQE_NvkTklbj31Ge70D9A6RtcYRZw1HlkABWSU2HKmXIyZ4ei_69kcMTo59mJyJddcpqP75SfNan1vdv0NoviRxpvpI7F71He1jmKziH6NE" 
              />
            </div>
          </div>

          {/* VISION */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-32">
            <div className="order-1">
              <img 
                alt="Visión COSIAM" 
                className="rounded-[24px] shadow-2xl object-cover aspect-[4/3] w-4/5 mx-auto md:w-1/2 lg:w-full block" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDC04-Q8rtbKPM11AWiFXF1ctSV4sxbyV3RsfD2BoqzkoO6YuSw136MOge7el1eduHZFkEJR8oMjRACrtbNVq5RIAzbylUhXN38fWSXJ2cpVi4YjBdNuFpSYiJ1OWPvuDKSKyqM-zG07B0wypW4ZniOGWSnij-Qj3cYwK93t3oZxSM1xCsXFeib8JKSNRuXMLmM1NCJQNbqeWfgbjjFDvbkUmOv89MT6GEDupqi0xqni4OMWU2tiZ8CImRz9aYYlbpSizZbSUc5" 
              />
            </div>
            <div className="order-2 space-y-6">
              <span className="text-primary font-bold tracking-widest uppercase text-sm block mb-4">Nuestro Futuro</span>
              <h2 className="text-5xl md:text-6xl font-bold text-black tracking-tight">VISIÓN</h2>
              <p className="text-slate-600 leading-relaxed text-lg font-medium">
                Ser una Empresa líder, innovadora y confiable para nuestros clientes, buscando siempre estar al día con el desarrollo de la globalización y la tecnología de punta en el sector gastronómico.
              </p>
            </div>
          </div>

          {/* VALORES */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-primary font-bold tracking-widest uppercase text-sm block mb-4">Nuestra Esencia</span>
              <h2 className="text-5xl md:text-6xl font-bold text-black tracking-tight">VALORES</h2>
              <ul className="space-y-4">
                {["Honestidad", "Puntualidad", "Calidad", "Amabilidad", "Respeto"].map((valor, idx) => (
                  <li key={idx} className="flex items-center gap-4 text-2xl font-medium text-black">
                    <span className="material-symbols-outlined text-primary">check_circle</span> {valor}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <img 
                alt="Valores COSIAM" 
                className="rounded-[24px] shadow-2xl object-cover aspect-[4/3] w-4/5 mx-auto md:w-1/2 lg:w-full block" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfs_X8R0ZyL-Ecj0tgFFTp71PMRsHFJ1B9oDnWfwNTUaeKbwK0KWOJx1xYzTkuKWo7sMMrqBP6lKwu9iUQPwoCZOSjNubRGCrlU_C17Hny07kqRrkkLqADFVUpVHCH6vKJQW1DRg77xqXAYEzwJTh-UaZA48A-LlFGbWLoUbpb2McYOJpDxr7rR_9W4jYBd7k8ksg39krHuMwF-tZooQRlb5VrhkEnrMveX8ATYSCuFfvoE9AJqp4Vh_nKNWpWecqoGWLaR8DG" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4 text-black">Certificaciones</h2>
          <p className="text-slate-500 max-w-2xl mx-auto mb-16 text-lg font-medium">
            Nuestro compromiso hacia la calidad e innovación nos ha llevado a colaborar con marcas líderes en el sector.
          </p>
          <div className="relative overflow-hidden w-full py-4">
            <div className="flex animate-scroll-left gap-12 items-center">
              {[
                { name: "Rational",  src:"/images/logos/rational.svg"},
                { name: "Zumex", src:"/images/logos/zumex.jpg"},
                { name: "Bunn", src:"/images/logos/bunn.png"},
                { name: "Middleby", src:"/images/logos/middleby.png"},
              ].map((logo, i) => (
                <div key={`cert-1-${i}`} className="flex-shrink-0 w-32 md:w-40 lg:w-48 h-12 md:h-16 flex justify-center items-center px-4">
                  <img 
                    alt={logo.name} 
                    className="max-h-full max-w-full object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 hover:scale-110" 
                    src={logo.src} 
                  />
                </div>
              ))}
              {/* Duplicate for seamless effect */}
              {[
                { name: "Rational", src:"/images/logos/rational.svg"},
                { name: "Zumex",  src:"/images/logos/zumex.jpg"},
                { name: "Bunn",  src:"/images/logos/bunn.png"},
                { name: "Middleby", src:"/images/logos/middleby.png"},
              ].map((logo, i) => (
                <div key={`cert-1-dup-${i}`} className="flex-shrink-0 w-32 md:w-40 lg:w-48 h-12 md:h-16 flex justify-center items-center px-4">
                  <img 
                    alt={logo.name} 
                    className="max-h-full max-w-full object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300 hover:scale-110" 
                    src={logo.src} 
                  />
                </div>
              ))}
            </div>
          </div>
          <p className="mt-16 text-sm text-slate-400 font-medium">
            Nos renovamos y preparamos cada año y todos los días para ofrecer un servicio de calidad y efectivo.
          </p>
        </div>
      </section>
    </div>
  );
}
