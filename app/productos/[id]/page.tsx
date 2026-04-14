"use client";
import React, { useState, useMemo } from "react";
import { useParams, notFound } from "next/navigation";
import { PRODUCTS } from "@/lib/products";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function ProductDetailPage() {
  const params = useParams();
  const id = params?.id as string;

  const product = useMemo(() => {
    return PRODUCTS.find((p) => p.id === id);
  }, [id]);

  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#fbfbfd]">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24">
            {/* Left Column: Breadcrumbs + Image Gallery */}
            <div className="flex flex-col gap-6">
              {/* Breadcrumbs */}
              <nav className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-black bg-[#0066cc]/12 px-4 py-2 rounded-full w-fit mb-2">
                <Link className="hover:text-primary transition-colors" href="/">Inicio</Link>
                <span className="material-symbols-outlined text-[12px] opacity-40">chevron_right</span>
                <Link className="hover:text-primary transition-colors" href="/productos">Productos</Link>
                <span className="material-symbols-outlined text-[12px] opacity-40">chevron_right</span>
                <span className="font-extrabold text-primary">{product.title}</span>
              </nav>

              <div className="aspect-square bg-white rounded-xl shadow-[0_30px_100px_rgba(0,0,0,0.15)] overflow-hidden flex items-center justify-center p-12 border border-gray-100">
                <img 
                  alt={product.title} 
                  className="w-full h-full object-contain transition-transform duration-500" 
                  src={product.images[activeImage] || product.image} 
                />
              </div>
              
              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-4">
                  {product.images.map((img, idx) => (
                    <div 
                      key={idx}
                      onClick={() => setActiveImage(idx)}
                      className={`aspect-square bg-white rounded-lg shadow-sm overflow-hidden p-4 cursor-pointer border-2 transition-all ${activeImage === idx ? 'border-primary' : 'border-transparent hover:border-gray-200'}`}
                    >
                      <img alt={`${product.title} Vista ${idx + 1}`} className="w-full h-full object-contain" src={img} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="flex flex-col justify-start">
              <div className="mb-4">
                <span className="inline-block px-4 py-1.5 rounded-full bg-red-50 text-primary text-[11px] font-extrabold uppercase tracking-widest border border-red-100">
                  {product.category}
                </span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-black text-gray-900 tracking-tighter mb-8 leading-tight">
                {product.title}
              </h1>
              <div className="space-y-8">
                <div>
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Composición Magistral</h3>
                  <p className="text-lg text-gray-600 leading-relaxed font-medium">
                    "{product.fullDescription}"
                  </p>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Especificaciones Clave</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                    {product.specs.map((spec, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                        <span className="text-sm font-semibold text-gray-700">{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-8 border-t border-gray-100 flex flex-col gap-4">
                  <a 
                    href="https://wa.me/524772417743"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-12 py-5 bg-primary text-white rounded-full font-bold text-sm tracking-wide shadow-xl shadow-primary/20 hover:bg-red-600 transition-all hover:scale-[1.02] active:scale-[0.98] text-center cursor-pointer"
                  >
                    Solicitar cotización personalizada
                  </a>
                  <p className="text-[10px] text-gray-400 font-medium text-center sm:text-left px-2">
                    * Un asesor técnico se pondrá en contacto con usted en menos de 24 horas.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <section className="max-w-[1400px] mx-auto px-6 mt-24">
          <div className="w-full bg-primary rounded-[2rem] md:rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row items-stretch shadow-2xl shadow-primary/20">
            <div className="flex-1 p-8 sm:p-12 lg:p-20 flex flex-col justify-center text-white text-left">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6 tracking-tight leading-tight">
                ¿Busca una solución personalizada?
              </h2>
              <p className="text-base sm:text-lg text-white/90 font-medium mb-10 max-w-xl">
                Nuestro equipo de expertos está listo para asesorarle en la mejor elección para su proyecto industrial o médico con soluciones a la medida.
              </p>
              <div className="flex">
                <a href="https://wa.me/524772417743" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-white text-primary px-10 py-4 rounded-full font-bold text-sm shadow-xl shadow-black/10 hover:bg-gray-50 transition-all hover:scale-105 active:scale-95 inline-block text-center uppercase tracking-wider cursor-pointer">
                  Contactar a un Asesor
                </a>
              </div>
            </div>
            <div className="hidden md:block w-full md:w-[45%] bg-red-900/10 relative min-h-[300px] md:min-h-[400px]">
              <img 
                alt="Asesora COSIAM" 
                className="absolute inset-0 w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpEUI2keSHLh9rWXOK0WrQvDNgIHC4MVHTog_I_kutcF7LKbwrR412xWcGj7n7lCG5gH5pw6Pc5C-U0-rbyutYOu8UxIkN1oWO3zlboewa8ggzEqfncj_eOLaLn9YG0PMztcNoS9IhycCoDk5yVLIukDiV1n1asJcnZWPtCZjxHJUEO8UGQQIfdZBVag1o4mOOsTObGyMGNTXoIsvm5e4VA2oaUZqwcj96eg6gtpdQJxzyrYikuh-8zOOEMicozRfh-tjjjKV1" 
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-primary/5 to-primary/40 md:to-transparent"></div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
