'use client';

import { useState } from 'react';
import { sendEmail } from '../app/actions/sendEmail';

export function ContactForm() {
  const [isPending, setIsPending] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  async function handleSubmit(formData: FormData) {
    setIsPending(true);
    setMessage(null);
    
    const result = await sendEmail(formData);
    
    setIsPending(false);
    
    if (result.error) {
      setMessage({ type: 'error', text: result.error });
    } else if (result.success) {
      setMessage({ type: 'success', text: result.success });
      // Reset form if success
      (document.getElementById('contact-form') as HTMLFormElement).reset();
    }
  }

  return (
    <form id="contact-form" action={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-semibold mb-2 text-slate-300">Nombre completo</label>
        <input 
          name="name"
          required
          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary placeholder-slate-400 transition-all" 
          placeholder="Nombre completo" 
          type="text" 
        />
      </div>
      <div>
        <label className="block text-sm font-semibold mb-2 text-slate-300">Correo corporativo</label>
        <input 
          name="email"
          type="email" 
          required
          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary placeholder-slate-400 transition-all" 
          placeholder="Correo corporativo" 
        />
      </div>
      <div>
        <label className="block text-sm font-semibold mb-2 text-slate-300">¿Cómo podemos apoyarle?</label>
        <textarea 
          name="message"
          required
          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-slate-900 focus:ring-2 focus:ring-primary/20 focus:border-primary placeholder-slate-400 transition-all" 
          placeholder="¿Cómo podemos apoyarle?" 
          rows={4}
        ></textarea>
      </div>

      {message && (
        <div className={`p-4 rounded-xl text-sm font-medium ${
          message.type === 'success' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'
        }`}>
          {message.text}
        </div>
      )}

      <button 
        disabled={isPending}
        className="w-full py-4 bg-primary hover:bg-red-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-red-500/20 disabled:opacity-50 disabled:cursor-not-allowed" 
        type="submit"
      >
        {isPending ? 'Enviando...' : 'Enviar mensaje'}
      </button>
    </form>
  );
}
