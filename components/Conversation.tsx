'use client';

import { useConversation } from '@elevenlabs/react';
import { useCallback } from 'react';

export function Conversation() {
  const conversation = useConversation({
    onConnect: () => console.log('Connected'),
    onDisconnect: () => console.log('Disconnected'),
    onMessage: (message) => console.log('Message:', message),
    onError: (error) => console.error('Error:', error),
  });

  const startConversation = useCallback(async () => {
    try {
      // Solicitar permiso del micrófono
      await navigator.mediaDevices.getUserMedia({ audio: true });

      // Iniciar la conversación con tu agente
      await conversation.startSession({
        agentId: 'agent_0601khwb90g5ephvkhwdr9sag486',
        connectionType: 'webrtc', 
      });
    } catch (error) {
      console.error('Failed to start conversation:', error);
    }
  }, [conversation]);

  const stopConversation = useCallback(async () => {
    await conversation.endSession();
  }, [conversation]);

  return (
    <div className="flex flex-col items-center w-full max-w-lg mx-auto bg-white/50 backdrop-blur-sm border border-slate-200 rounded-[2.5rem] p-8 shadow-xl">
      <div className="mb-8 text-center">
        <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-4 transition-all duration-500 ${
          conversation.status === 'connected' 
            ? 'bg-red-100 ring-4 ring-red-50 animate-pulse' 
            : 'bg-slate-100'
        }`}>
          <span className={`material-icons-round text-4xl ${
            conversation.status === 'connected' ? 'text-[#E30613]' : 'text-slate-400'
          }`}>
            {conversation.status === 'connected' ? 'settings_voice' : 'keyboard_voice'}
          </span>
        </div>
        <div className="space-y-1">
          <p className="text-sm font-bold uppercase tracking-wider text-slate-400">
            {conversation.status === 'connected' ? 'En línea' : 'Desconectado'}
          </p>
          <h3 className="text-xl font-bold text-slate-900">
            {conversation.status === 'connected' 
              ? (conversation.isSpeaking ? 'El agente está hablando...' : 'Te escuchamos...') 
              : 'Asistente de Voz IA'}
          </h3>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 w-full">
        <button 
          onClick={startConversation}
          disabled={conversation.status === 'connected'}
          className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-[#E30613] hover:bg-red-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-red-500/20 disabled:bg-slate-200 disabled:shadow-none disabled:text-slate-400 group"
        >
          <span className="material-icons-round text-xl">play_arrow</span>
          Iniciar Conversación
        </button>
        
        <button 
          onClick={stopConversation}
          disabled={conversation.status !== 'connected'}
          className="flex-1 flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl transition-all shadow-lg shadow-slate-900/10 disabled:bg-slate-200 disabled:shadow-none disabled:text-slate-400"
        >
          <span className="material-icons-round text-xl">stop</span>
          Terminar
        </button>
      </div>
      
      {conversation.status === 'connected' && (
        <div className="mt-6 flex items-center gap-2 text-[#E30613] font-medium animate-bounce">
          <div className="w-2 h-2 bg-[#E30613] rounded-full"></div>
          <span className="text-sm">Conversación activa</span>
        </div>
      )}
    </div>
  );
}