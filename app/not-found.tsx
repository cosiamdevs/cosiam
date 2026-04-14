import Link from "next/link";
import React from "react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-24 bg-white dark:bg-background-dark">
      <div className="max-w-2xl w-full text-center space-y-8 animate-fade-in-up">
        {/* Visual Element */}
        <div className="relative">
          <h1 className="text-[12rem] md:text-[16rem] font-extrabold text-slate-100 dark:text-slate-800/50 leading-none select-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="material-icons-round text-8xl md:text-9xl text-primary animate-bounce-subtle">
              search_off
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Página no encontrada
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
            Lo sentimos, la página que buscas no existe o ha sido movida a una nueva ubicación.
          </p>
        </div>

        <div className="pt-6">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary hover:bg-red-700 text-white font-bold rounded-full transition-all shadow-lg shadow-red-500/20 group"
          >
            <span className="material-icons-round text-xl group-hover:-translate-x-1 transition-transform">
              arrow_back
            </span>
            Regresar al inicio
          </Link>
        </div>

        {/* Decorative elements */}
        <div className="flex justify-center gap-4 pt-12">
          <div className="w-2 h-2 rounded-full bg-primary/20"></div>
          <div className="w-2 h-2 rounded-full bg-primary/40"></div>
          <div className="w-2 h-2 rounded-full bg-primary/20"></div>
        </div>
      </div>
    </div>
  );
}
