"use client";
import Navbar from "@/components/Navbar";

export default function ServiciosPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />
      <main className="pt-40 pb-20">
        <section className="max-w-[980px] mx-auto px-6 text-center mb-24">
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight mb-6 leading-tight text-slate-950">
            Nuestros <span className="text-primary font-bold">Servicios</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto font-normal leading-relaxed">
            Especialistas en la industria gastronómica y mantenimiento industrial, garantizando la continuidad operativa de su negocio.
          </p>
        </section>

        <section className="max-w-[1100px] mx-auto px-6 mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Mantenimiento Preventivo */}
            <div id="mantenimiento-preventivo" className="rounded-[2.5rem] bg-white p-7 md:p-10 shadow-sm border border-slate-100 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 group scroll-mt-32">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-[#FEE2E2] rounded-2xl flex items-center justify-center mb-6 text-primary transition-all duration-500">
                <span className="material-icons-round text-3xl">build_circle</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-slate-900">Mantenimiento Preventivo</h3>
              <p className="text-[14px] md:text-[15px] text-slate-500 leading-relaxed font-normal">
                Servicio preventivo a equipos de cocina, cámaras de refrigeración, sistemas de extracción e instalaciones.
              </p>
            </div>

            {/* Mantenimiento Correctivo */}
            <div className="rounded-[2.5rem] bg-white p-7 md:p-10 shadow-sm border border-slate-100 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 group">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-[#FEE2E2] rounded-2xl flex items-center justify-center mb-6 text-primary transition-all duration-500">
                <span className="material-icons-round text-3xl">engineering</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-slate-900">Mantenimiento Correctivo</h3>
              <p className="text-[14px] md:text-[15px] text-slate-500 leading-relaxed font-normal">
                Atención de urgencias por personal calificado y certificado con piezas originales y reparaciones garantizadas.
              </p>
            </div>

            {/* Instalación de Equipos */}
            <div className="rounded-[2.5rem] bg-white p-7 md:p-10 shadow-sm border border-slate-100 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 group">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-[#FEE2E2] rounded-2xl flex items-center justify-center mb-6 text-primary transition-all duration-500">
                <span className="material-icons-round text-3xl">precision_manufacturing</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-slate-900">Instalación de Equipos</h3>
              <p className="text-[14px] md:text-[15px] text-slate-500 leading-relaxed font-normal">
                Instalación de equipos de cocina, sistemas de extracción e inyección de aire, refrigeración y equipos especializados.
              </p>
            </div>

            {/* Pólizas de Mantenimiento */}
            <div className="rounded-[2.5rem] bg-white p-7 md:p-10 shadow-sm border border-slate-100 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 group">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-[#FEE2E2] rounded-2xl flex items-center justify-center mb-6 text-primary transition-all duration-500">
                <span className="material-icons-round text-3xl">verified_user</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-slate-900">Pólizas de Mantenimiento</h3>
              <p className="text-[14px] md:text-[15px] text-slate-500 leading-relaxed font-normal">
                Contratos de mantenimiento preventivo y correctivo con atención prioritaria para asegurar la operatividad constante.
              </p>
            </div>

            {/* Venta de Refacciones */}
            <div className="rounded-[2.5rem] bg-white p-7 md:p-10 shadow-sm border border-slate-100 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 group lg:col-span-2">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-[#FEE2E2] rounded-2xl flex items-center justify-center mb-6 text-primary transition-all duration-500">
                <span className="material-icons-round text-3xl">shopping_cart</span>
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-slate-900">Venta de Refacciones y Accesorios</h3>
              <p className="text-[14px] md:text-[15px] text-slate-500 leading-relaxed font-normal max-w-lg">
                Distribución de piezas originales y accesorios para las principales marcas de equipos industriales y gastronómicos del mercado.
              </p>
            </div>
          </div>
        </section>

        {/* 24/7 Section */}
        <section className="max-w-[1100px] mx-auto px-6 mb-24">
          <div className="relative w-full min-h-[400px] md:min-h-[500px] overflow-hidden rounded-[2.5rem] shadow-2xl">
            <div 
              className="absolute inset-0 bg-cover bg-center" 
              style={{ backgroundImage: `linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 60%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuBhD8ZKihDApj3Y1v7ttJHuczPFCRgsKPjf1WuaSm1leXkfyd9KFyBY8qolEWpiZZUQUEwhY6IXOcNZneKzweknUQHFvbMEF7kdc0ihBhJgxf8HsIkspYoTiursJDPpPeIc09iF13_zOZBifB4YtA_zwUBhmTt9UTzNBYAxza78n0cj861TvsMW9d6-n0c_Zoi4Me6jdZqrBTMvqlPWePQ0uJ5bwnP2FRObZvoR_ULyd-G-PKAlDVKHUUTHYmA3L34fj1L7EW-j")` }}
            ></div>
            <div className="relative h-full flex flex-col justify-center py-12 px-6 sm:px-12 md:px-24 max-w-3xl">
              <div className="flex items-center gap-3 mb-6">
                <span className="size-3 bg-primary rounded-full animate-pulse"></span>
                <span className="text-white/70 font-semibold tracking-widest text-xs uppercase">Disponibilidad Inmediata</span>
              </div>
              <h2 className="text-white text-3xl sm:text-4xl md:text-6xl font-bold leading-tight mb-6 tracking-tight">Atención <span className="text-primary">24/7</span></h2>
              <p className="hidden sm:block text-white/80 text-base sm:text-lg md:text-xl font-light mb-10 leading-relaxed max-[450px]:hidden">
                Sabemos que en la industria la operación no se detiene. Contamos con soporte técnico de emergencia disponible en cualquier momento para minimizar el impacto en su negocio.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-6 md:gap-10">
                <div className="flex items-center gap-4 group">
                  <div className="size-10 md:size-12 rounded-full border border-white/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    <span className="material-icons-round text-xl md:text-2xl">phone</span>
                  </div>
                  <div>
                    <p className="text-white/50 text-[10px] uppercase tracking-widest font-bold">Llámenos</p>
                    <p className="text-white text-base md:text-lg font-bold tracking-tight">477 241 77 43</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="size-10 md:size-12 rounded-full border border-white/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    <span className="material-icons-round text-xl md:text-2xl">mail</span>
                  </div>
                  <div>
                    <p className="text-white/50 text-[10px] uppercase tracking-widest font-bold">Escríbanos</p>
                    <p className="text-white text-base md:text-lg font-bold tracking-tight break-all sm:break-normal">d.operativo@grupocosiam.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="max-w-[980px] mx-auto px-6 mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight mb-4 text-slate-900">Excelencia en cada paso</h2>
            <div className="w-12 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="relative flex flex-wrap md:flex-row justify-center md:justify-between items-start gap-12 md:gap-4">
            <div className="hidden md:block absolute top-10 left-0 right-0 h-[1px] bg-slate-200 -z-10"></div>
            <div className="w-full sm:w-[calc(50%-1.5rem)] md:flex-1 text-center flex flex-col items-center">
              <div className="size-20 rounded-full bg-white border-2 border-slate-50 flex items-center justify-center text-primary font-bold mb-6 shadow-xl z-10">
                <span className="material-icons-round text-5xl">fact_check</span>
              </div>
              <h4 className="font-bold text-lg mb-2 text-slate-900">Diagnóstico</h4>
              <p className="text-sm text-slate-500 font-normal max-w-[180px]">Evaluación precisa del estado de sus equipos.</p>
            </div>
            <div className="w-full sm:w-[calc(50%-1.5rem)] md:flex-1 text-center flex flex-col items-center">
              <div className="size-20 rounded-full bg-white border-2 border-slate-50 flex items-center justify-center text-primary font-bold mb-6 shadow-xl z-10">
                <span className="material-icons-round text-5xl">description</span>
              </div>
              <h4 className="font-bold text-lg mb-2 text-slate-900">Propuesta</h4>
              <p className="text-sm text-slate-500 font-normal max-w-[180px]">Plan de acción con costos y tiempos definidos.</p>
            </div>
            <div className="w-full sm:w-[calc(50%-1.5rem)] md:flex-1 text-center flex flex-col items-center">
              <div className="size-20 rounded-full bg-white border-2 border-slate-50 flex items-center justify-center text-primary font-bold mb-6 shadow-xl z-10">
                <span className="material-icons-round text-5xl">handyman</span>
              </div>
              <h4 className="font-bold text-lg mb-2 text-slate-900">Ejecución</h4>
              <p className="text-sm text-slate-500 font-normal max-w-[180px]">Intervención técnica bajo estándares de calidad.</p>
            </div>
            <div className="w-full sm:w-[calc(50%-1.5rem)] md:flex-1 text-center flex flex-col items-center">
              <div className="size-20 rounded-full bg-white border-2 border-slate-50 flex items-center justify-center text-primary font-bold mb-6 shadow-xl z-10">
                <span className="material-icons-round text-5xl">verified</span>
              </div>
              <h4 className="font-bold text-lg mb-2 text-slate-900">Seguimiento</h4>
              <p className="text-sm text-slate-500 font-normal max-w-[180px]">Garantía y control de satisfacción post-servicio.</p>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-[980px] mx-auto px-6">
          <div className="bg-white rounded-[2.5rem] p-8 sm:p-12 md:p-16 text-center shadow-2xl border border-slate-50">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-6 tracking-tight text-slate-950">¿Desea cotizar un servicio?</h2>
            <p className="text-slate-500 text-lg md:text-xl font-normal mb-10 max-w-xl mx-auto">
              Estamos listos para atender sus necesidades técnicas. Solicite una cotización personalizada hoy mismo.
            </p>
            <div className="flex items-center justify-center">
              <a href="https://wa.me/524772417743" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-primary text-white font-bold py-4 px-8 sm:py-5 sm:px-14 rounded-2xl shadow-xl shadow-primary/20 hover:scale-105 transition-all text-center">
                Cotizar Ahora
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
