import React from "react";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";

export default function Home() {
  return (
    <div className="min-h-screen">
      <main>
        <section className="relative pt-32 pb-16 px-6 lg:px-12 bg-white">
          <div className="max-w-[1400px] mx-auto relative h-[500px] lg:h-[600px] overflow-hidden rounded-squircle shadow-xl group">
            <img
              alt="Cocina Industrial Minimalista"
              className="absolute inset-0 w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA55Z9jXMi4rJVmrUlz_-8dQrp6_BOHSDUKOVHW-zGYO7o6oN1Ru32eC2uS1xtdY3LMmAdwlxY303mF9QCeqiGQlXpmQ0gA_gY81f-U390pSKV0DWn-9fVlPmNDudNKWE_2BEeVvsCc4FkQa_1ycIgfGbZiZXasRC8yuxIP86yxzk858WO3krEs86i0p0XV3nc_NBIJH19Wsxfee5C7uy6AxT_0ipadZdgQ9pTN8DQhzTsF3igDvbVlJozwCgsToMHnzM8wnUyR"
            />
            <div className="absolute inset-0 hero-gradient-overlay"></div>
            <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-16 lg:px-24 max-w-4xl">
              <div className="space-y-4">
                <h1 className="text-3xl md:text-5xl font-extrabold text-black tracking-tight leading-tight">
                  Grupo COSIAM
                </h1>
                <h2 className="text-3xl md:text-6xl font-extrabold text-[#E30613] tracking-tight leading-tight">
                  Servicios a la Gastronomía
                </h2>
                <p className="text-sm md:text-lg text-[#4A586C] max-w-lg leading-relaxed font-medium pt-2 max-[450px]:hidden">
                  Maximizamos la vida útil de tus equipos y reducimos los costos de operación mediante un enfoque predictivo y tecnología de vanguardia.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-start gap-4 pt-8">
                  <a className="w-full sm:w-auto px-8 py-3 bg-[#E30613] hover:bg-red-700 text-white font-bold rounded-full transition-all text-center flex items-center justify-center gap-2 shadow-lg shadow-red-500/20" href="/servicios">
                    Nuestros Servicios
                    <span className="material-symbols-outlined text-white text-lg">arrow_forward</span>
                  </a>
                  <a className="w-full sm:w-auto px-8 py-3 bg-slate-900/5 backdrop-blur-md hover:bg-slate-900/10 text-dark-navy border border-slate-900/10 font-bold rounded-full transition-all text-center" href="nosotros">
                    Conócenos
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-black">Empresa líder en servicios industriales</h2>
              <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-8 rounded-3xl bg-[#F8FAFC] transition-all hover:shadow-2xl hover:-translate-y-1">
                <div className="w-16 h-16 bg-[#FEE2E2] rounded-2xl flex items-center justify-center mb-6 text-primary">
                  <span className="material-icons-round text-3xl">verified</span>
                </div>
                <h3 className="text-xl font-bold mb-4 text-black">Calidad Certificada</h3>
                <p className="text-[#4A586C] leading-relaxed">
                  Brindamos los mejores servicios respetando los estándares más altos para cumplir con las exigencias de nuestros clientes.
                </p>
              </div>
              <div className="p-8 rounded-3xl bg-[#F8FAFC] transition-all hover:shadow-2xl hover:-translate-y-1">
                <div className="w-16 h-16 bg-[#FEE2E2] rounded-2xl flex items-center justify-center mb-6 text-primary">
                  <span className="material-icons-round text-3xl">engineering</span>
                </div>
                <h3 className="text-xl font-bold mb-4 text-black">Técnicos Especializados</h3>
                <p className="text-[#4A586C] leading-relaxed">
                  Contamos con personal certificado que realiza el trabajo adecuado a tus necesidades bajo normativas de calidad internacionales.
                </p>
              </div>
              <div className="p-8 rounded-3xl bg-[#F8FAFC] transition-all hover:shadow-2xl hover:-translate-y-1">
                <div className="w-16 h-16 bg-[#FEE2E2] rounded-2xl flex items-center justify-center mb-6 text-primary">
                  <span className="material-icons-round text-3xl">trending_up</span>
                </div>
                <h3 className="text-xl font-bold mb-4 text-black">Optimización Total</h3>
                <p className="text-[#4A586C] leading-relaxed">
                  Extendemos la vida útil de tu equipo y sus componentes aplicando el mejor esquema de mantenimiento preventivo y correctivo.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-24 bg-white overflow-hidden" id="servicios">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-black">Comprometidos con la excelencia</h2>
                <p className="text-base md:text-lg text-[#4A586C]">Ofrecemos soluciones integrales para asegurar la continuidad de su operación.</p>
              </div>
              <a className="text-primary font-bold flex items-center hover:underline group" href="/servicios">
                Ver todos los servicios
                <span className="material-icons-round ml-2 group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
              </a>
            </div>
            <div className="grid md:grid-cols-12 gap-6">
              <div className="md:col-span-8 group relative rounded-3xl overflow-hidden aspect-[16/9] max-[500px]:aspect-[4/3] shadow-lg">
                <img
                  alt="Mantenimiento Preventivo"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuADGvZhL353OqBkRzjdnN3ORuYeg5fvCJHFQ84x8nJezIPmhFD385KgnCNGX74RYLm_232u_Uc5IrY2H30enTmU1GoyNlv_aPFJ9k_pyGTmc4WaNbcPIs8DwVmgZiwSUD1rkUG9Z1ALvU22WORyrnyBCnRjNQBI4moTC2ZHOVDqZbBqxxUcYm46sX5tcC6R_TMZ28dWMcHTLv-zcmnSvLfWJeJYMMeG-2ZhfAXno8JWZvpm7uNUem1ZXdmjqxWY-5-LVLCU3ZDV"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 p-8">
                  <h3 className="text-2xl font-bold text-white mb-2">Mantenimiento Preventivo</h3>
                  <p className="hidden md:block min-[500px]:block text-slate-200 max-w-lg mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 max-[500px]:!hidden">
                    Programación periódica de revisiones para evitar fallas costosas y asegurar el rendimiento óptimo de su cocina.
                  </p>
                  <Link href="/servicios#mantenimiento-preventivo" className="inline-block bg-white text-slate-900 px-6 py-2 rounded-full font-bold text-sm transition-all hover:bg-primary hover:text-white">
                    Saber más
                  </Link>
                </div>
              </div>
              <div className="md:col-span-4 group relative rounded-3xl overflow-hidden aspect-[16/9] md:aspect-auto max-[500px]:aspect-[4/3] shadow-lg">
                <img
                  alt="Mantenimiento Correctivo"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcxeT0gl8J_7m9eYamlym_oQaXW3AbrfRdLv9SgfJABXry3e49tiUK0JMhsaJxxW4LD1fAafVvErXdslRArRDz6JkjrePMr0TpZDF0uawob0QtNnqawxz-pcSCtDM7w3f2sP-EZ9igYqFnDQ0A6t0IcXiRc4oJxGeUahlx-Sn1zoQNQb57w1hik-5ft-LwcBYPgC6CupKa0vbg0vRylG_wGzsacnR-ynDwjGRjF77V4RHTU2z6eYBh_JWo_UbtGTkNwh0KDDcl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 p-8">
                  <h3 className="text-2xl font-bold text-white mb-2">Mantenimiento Correctivo</h3>
                  <button className="bg-white/20 backdrop-blur-md text-white border border-white/30 px-6 py-2 rounded-full font-bold text-sm mt-4 hover:bg-white hover:text-slate-900 transition-colors">Solicitar apoyo</button>
                </div>
              </div>
              <div className="md:col-span-4 group relative rounded-3xl overflow-hidden aspect-[16/9] md:aspect-auto max-[500px]:aspect-[4/3] shadow-lg">
                <img
                  alt="Venta de Refacciones"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCesqn6EShfkQk4jqEIht1gx7oZQEuj2traDA48NbrPbQoojYwEQJcRfTqcnBvx_u4wPQjPehoU5LxEZ2-hyVlAgBEIc42n5Hrvo0yht7R4jFRL2BggiRpuY7xkfDSuZCf3gEZgheNoVKWmt3TsNL5RGh9NEsHxzVveo6pG1Iqiu2GTrYBhdlsZtX9r5nOuSeqaknUPettjrNZjn26jbWeNl3bArvfqYu40PU07JWq3HPiNHjSTwlxZOAEkJ50q5RgXtAdY_grV"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 p-8">
                  <h3 className="text-2xl font-bold text-white mb-2">Refacciones Originales</h3>
                  <a className="inline-block bg-white/20 backdrop-blur-md text-white border border-white/30 px-6 py-2 rounded-full font-bold text-sm mt-4 hover:bg-white hover:text-slate-900 transition-colors" href="/productos">Ver catálogo</a>
                </div>
              </div>
              <div className="md:col-span-8 group relative rounded-3xl overflow-hidden aspect-[16/9] max-[500px]:aspect-[4/3] shadow-lg">
                <img
                  alt="Proyectos y Equipamiento"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCV1PDtQKW-lbM5BG2f8yoCv8qnARcJ6LTE-J-nRwNrQj87IAlg2-rYFgto5cEfdWMDUZS0-lEyP660iszJV57g8yONtz-1oQqgRW_JonInpJxO1Nt25FRF85Z3-obeR_6rnUAZd0Ex0bBQmSYuBknzuGl54_-Ao68yiv3wDpm0A3vCj78yfE2571It6n3TBg8kg1tFp8qf09VblFbDX6geVTD0HdRukN7rsRFUqoCJIkJ6U8aGi4xFLn_7s6BC9co4uT_uqcgG"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 p-8">
                  <h3 className="text-2xl font-bold text-white mb-2">Instalación y Proyectos</h3>
                  <p className="hidden md:block min-[500px]:block text-slate-200 max-w-lg mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 max-[500px]:!hidden">
                    Diseño e implementación de cocinas industriales llave en mano con las mejores marcas del mercado.
                  </p>
                  <button className="bg-white text-slate-900 px-6 py-2 rounded-full font-bold text-sm transition-all hover:bg-primary hover:text-white">Ver proyectos</button>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <span className="text-primary font-bold text-sm uppercase tracking-widest">Nuestra Red</span>
              <h2 className="text-3xl font-extrabold mt-2 text-black">Marcas y Clientes que Confían en Nosotros</h2>
            </div>
            {/* First Row: Industrial/Manufacturing (Scroll Left) */}
            <div className="relative overflow-hidden w-full mb-12 py-4">
              <div className="flex animate-scroll-left gap-12 items-center">
                {[
                  { name: "Inteva Products", src: "/images/logos/inteva.webp" },
                  { name: "EATON", src: "/images/logos/Eaton.png" },
                  { name: "Flex-N-Gate", src: "/images/logos/flexngate.png" },
                  { name: "Hitachi", src: "/images/logos/Hitachi.png" },
                  { name: "Oshkosh", src: "/images/logos/oshkosh.png" },
                  { name: "Ford", src: "/images/logos/ford.png" },
                ].map((logo, i) => (
                  <div key={`brand-1-${i}`} className="flex-shrink-0 w-32 md:w-40 lg:w-48 h-12 md:h-16 flex justify-center items-center px-4">
                    <img 
                      alt={logo.name} 
                      className="max-h-full max-w-full object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" 
                      src={logo.src} 
                    />
                  </div>
                ))}
                {/* Duplicate for seamless effect */}
                {[
                  { name: "Inteva Products", src: "/images/logos/inteva.webp" },
                  { name: "EATON", src: "/images/logos/Eaton.png" },
                  { name: "Flex-N-Gate", src: "/images/logos/flexngate.png" },
                  { name: "Hitachi", src: "/images/logos/Hitachi.png" },
                  { name: "Oshkosh", src: "/images/logos/oshkosh.png" },
                  { name: "Ford", src: "/images/logos/ford.png" },
                ].map((logo, i) => (
                  <div key={`brand-1-dup-${i}`} className="flex-shrink-0 w-32 md:w-40 lg:w-48 h-12 md:h-16 flex justify-center items-center px-4">
                    <img 
                      alt={logo.name} 
                      className="max-h-full max-w-full object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" 
                      src={logo.src} 
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Second Row: Clients/Hospitality/Services (Scroll Right) */}
            <div className="relative overflow-hidden w-full py-4">
              <div className="flex animate-scroll-right gap-12 items-center">
                {[
                  { name: "Live Aqua", src: "/images/logos/liveaqua.png" },
                  { name: "Hampton Inn", src: "/images/logos/hampton.svg" },
                  { name: "Hospital San José", src: "/images/logos/hospital.png" },
                  { name: "UVM", src: "/images/logos/uvm.png" },
                  { name: "HAL Aluminum México", src: "/images/logos/hal.png" },
                  { name: "Harbors", src: "/images/logos/harbors.png" },
                ].map((logo, i) => (
                  <div key={`brand-2-${i}`} className="flex-shrink-0 w-32 md:w-40 lg:w-48 h-12 md:h-16 flex justify-center items-center px-4">
                    <img 
                      alt={logo.name} 
                      className="max-h-full max-w-full object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" 
                      src={logo.src} 
                    />
                  </div>
                ))}
                {/* Duplicate for seamless effect */}
                {[
                  { name: "Live Aqua", src: "/images/logos/liveaqua.png" },
                  { name: "Hampton Inn", src: "/images/logos/hampton.svg" },
                  { name: "Hospital San José", src: "/images/logos/hospital.png" },
                  { name: "UVM", src: "/images/logos/uvm.png" },
                  { name: "HAL Aluminum México", src: "/images/logos/hal.png" },
                  { name: "Harbors", src: "/images/logos/harbors.png" },
                ].map((logo, i) => (
                  <div key={`brand-2-dup-${i}`} className="flex-shrink-0 w-32 md:w-40 lg:w-48 h-12 md:h-16 flex justify-center items-center px-4">
                    <img 
                      alt={logo.name} 
                      className="max-h-full max-w-full object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" 
                      src={logo.src} 
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-24 bg-secondary text-white overflow-hidden relative" id="contacto">
          <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-5xl font-extrabold mb-8 leading-tight">Hablemos de su próximo proyecto.</h2>
                <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed font-light">
                  Nuestra asesoría técnica le ayudará a tomar la mejor decisión para su infraestructura industrial.
                </p>
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shrink-0">
                      <span className="material-icons-round">phone_in_talk</span>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-bold uppercase">Llámanos</p>
                      <p className="text-lg md:text-xl font-bold">477 241 77 43</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center shrink-0">
                      <span className="material-icons-round">mail</span>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-bold uppercase">Correo</p>
                      <p className="text-lg md:text-xl font-bold break-all sm:break-normal">d.comercial@grupocosiam.com</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 sm:p-8 md:p-12 rounded-[2.5rem] w-full max-w-[550px] mx-auto lg:mx-0">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
