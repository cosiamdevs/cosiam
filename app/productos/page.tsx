"use client";
import React, { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/lib/products";
import Link from "next/link";

export default function ProductosPage() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category) 
        : [...prev, category]
    );
  };

  const filteredProducts = useMemo(() => {
    if (selectedCategories.length === 0) return PRODUCTS;
    return PRODUCTS.filter(product => selectedCategories.includes(product.category));
  }, [selectedCategories]);

  return (
    <div className="min-h-screen bg-[#fbfbfd]">
      <Navbar />
      <main className="pb-20">
        {/* Hero Section */}
        <section className="relative h-[500px] md:h-[600px] w-full overflow-hidden bg-black mb-12 md:mb-16">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10"></div>
            <img 
              alt="Cocinando con equipos profesionales" 
              className="w-full h-full object-cover opacity-70 grayscale-[0.2]" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCpEUI2keSHLh9rWXOK0WrQvDNgIHC4MVHTog_I_kutcF7LKbwrR412xWcGj7n7lCG5gH5pw6Pc5C-U0-rbyutYOu8UxIkN1oWO3zlboewa8ggzEqfncj_eOLaLn9YG0PMztcNoS9IhycCoDk5yVLIukDiV1n1asJcnZWPtCZjxHJUEO8UGQQIfdZBVag1o4mOOsTObGyMGNTXoIsvm5e4VA2oaUZqwcj96eg6gtpdQJxzyrYikuh-8zOOEMicozRfh-tjjjKV1" 
            />
          </div>
          <div className="relative z-20 max-w-[1400px] mx-auto h-full px-6 flex flex-col justify-center items-start pt-16 md:pt-0">
            <div className="max-w-3xl">
              <span className="inline-block text-primary font-bold tracking-[0.2em] uppercase text-[10px] md:text-xs mb-4 drop-shadow-md">Calidad Garantizada</span>
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white tracking-tighter mb-6 drop-shadow-lg leading-tight md:leading-none">
                Equipos de Alta <br className="hidden md:block"/>Gama COSIAM.
              </h1>
              <p className="text-base md:text-xl text-white/90 font-medium leading-relaxed mb-10 max-w-xl drop-shadow-md">
                Descubre soluciones gastronómicas y tecnológicas de vanguardia. Rendimiento excepcional para cocinas profesionales.
              </p>
            </div>
          </div>
        </section>

        {/* Products Filter & Grid Section */}
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col lg:flex-row gap-8 lg:gap-12 mb-12" id="catalogo">
          {/* Sidebar Filter */}
          <aside className="w-full lg:w-64 shrink-0">
            <div className="lg:sticky lg:top-[120px] lg:h-auto overflow-y-auto lg:pr-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px] lg:hidden">filter_alt</span>
                Filtrar por Categoría
              </h3>
              <div className="flex flex-wrap lg:flex-col gap-4 lg:gap-6">
                <div className="flex flex-wrap lg:flex-col gap-x-6 gap-y-4 items-center lg:items-start">
                  {PRODUCT_CATEGORIES.map((category) => (
                    <label key={category} className="flex items-center gap-3 group cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={selectedCategories.includes(category)}
                        onChange={() => handleCategoryChange(category)}
                        className="rounded border-gray-300 text-primary focus:ring-primary/20 w-4 h-4 cursor-pointer"
                      />
                      <span className={`text-sm font-medium transition-colors whitespace-nowrap ${selectedCategories.includes(category) ? 'text-primary font-bold' : 'text-gray-700 group-hover:text-primary'}`}>
                        {category}
                      </span>
                    </label>
                  ))}
                </div>
                {selectedCategories.length > 0 && (
                  <button 
                    onClick={() => setSelectedCategories([])}
                    className="text-xs font-bold text-primary hover:underline lg:pt-2 lg:mt-4 flex items-center gap-1 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[14px]">close</span>
                    Limpiar filtros
                  </button>
                )}
              </div>
            </div>
            <div className="h-px bg-gray-100 w-full my-8 lg:hidden"></div>
          </aside>

          {/* Product Grid Area */}
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
              <p className="text-sm text-gray-500 font-medium order-2 sm:order-1">
                Mostrando <span className="text-black font-bold">{filteredProducts.length}</span> productos {selectedCategories.length > 0 ? 'filtrados' : 'destacados'}
              </p>
              <div className="flex items-center gap-2 order-1 sm:order-2">
                <span className="text-xs font-bold text-gray-400">Filtrado por:</span>
                <span className="text-sm font-black text-primary uppercase tracking-tight">
                  {selectedCategories.length === 0 
                    ? "Todos" 
                    : selectedCategories.length === 1 
                      ? selectedCategories[0] 
                      : "Varios"}
                </span>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8">
                {filteredProducts.map((product, idx) => (
                  <div key={idx} className="product-card bg-white p-5 md:p-6 rounded-2xl border border-gray-100 shadow-md flex flex-col h-full transition-all duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-2 hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)] group relative">
                    <span className="material-symbols-outlined absolute top-4 right-4 text-gray-300 transition-colors duration-300 group-hover:text-secondary" style={{ fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}>verified</span>
                    <div className="w-full aspect-square bg-gray-50 rounded-xl overflow-hidden mb-6 flex items-center justify-center p-6 md:p-8">
                      <img alt={product.title} className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110" src={product.image} />
                    </div>
                    <div className="flex flex-col flex-1">
                      <div>
                        <span className="inline-block px-3 py-1 rounded-full bg-red-50 text-primary text-[10px] font-bold uppercase tracking-wider mb-2 border border-red-100/50">
                          {product.category}
                        </span>
                      </div>
                      <h3 className="text-lg md:text-xl font-bold mb-2 tracking-tight text-black">{product.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed mb-6 md:mb-8 flex-1">
                        {product.description}
                      </p>
                      <div className="mt-auto">
                        <Link 
                          href={`/productos/${product.id}`}
                          className="w-full py-3 px-4 rounded-full bg-white border border-primary text-primary text-[13px] md:text-sm font-bold hover:bg-primary hover:text-white transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-primary/20 cursor-pointer inline-block text-center"
                        >
                          Ver Especificaciones
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-20 text-center bg-white rounded-3xl border border-dashed border-gray-200 px-6">
                <span className="material-symbols-outlined text-gray-300 text-6xl mb-4">search_off</span>
                <p className="text-gray-500 font-medium">No se encontraron productos en estas categorías.</p>
                <button 
                  onClick={() => setSelectedCategories([])}
                  className="mt-4 text-primary font-bold hover:underline cursor-pointer"
                >
                  Ver todos los productos
                </button>
              </div>
            )}
          </div>
        </div>

        {/* CTA Section */}
        <section className="max-w-[1400px] mx-auto px-6 mb-24 transition-all overflow-hidden">
          <div className="w-full bg-primary rounded-[2rem] md:rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row items-stretch shadow-2xl shadow-primary/20">
            <div className="flex-1 p-8 sm:p-12 lg:p-20 flex flex-col justify-center text-white text-left">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6 tracking-tight leading-tight">
                ¿Busca una solución personalizada?
              </h2>
              <p className="text-base sm:text-lg text-white/90 font-medium mb-10 max-w-xl">
                Nuestro equipo de expertos está listo para asesorarle en la mejor elección para su proyecto industrial o médico con soluciones a la medida.
              </p>
              <div className="flex">
                <a href="https://wa.me/524772417743" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-white text-primary px-10 py-4 rounded-full font-bold text-sm shadow-xl shadow-black/10 hover:bg-gray-50 transition-all hover:scale-105 active:scale-95 inline-block text-center uppercase tracking-wider">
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
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-l from-transparent via-primary/5 to-primary/40 md:to-transparent"></div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
