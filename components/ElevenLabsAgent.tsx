'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useConversation } from '@elevenlabs/react';

export function ElevenLabsAgent() {
  const [isMobile, setIsMobile] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [textInput, setTextInput] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // ElevenLabs SDK Hook
  const conversation = useConversation({
    onConnect: () => console.log('Connected to ElevenLabs'),
    onDisconnect: () => console.log('Disconnected from ElevenLabs'),
    onMessage: (message) => console.log('Message:', message),
    onError: (error) => console.error('ElevenLabs Error:', error),
  });

  // Check screen size for dynamic layout
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const startConversation = useCallback(async () => {
    try {
      // Request mic permission
      await navigator.mediaDevices.getUserMedia({ audio: true });

      // Start session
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

  const handleSendText = async (e: React.FormEvent) => {
    e.preventDefault();
    const message = textInput.trim();
    if (!message) return;
    
    setTextInput('');
    
    try {
      // If not connected, start the session first
      if (conversation.status !== 'connected') {
        await startConversation();
        // The startSession should wait for connection, but we can verify status
      }
      
      // Send the text message
      await conversation.sendUserMessage(message);
    } catch (error) {
      console.error('Failed to send text message:', error);
    }
  };

  const toggleView = () => {
    if (conversation.status === 'connected') {
      // If connected, clicking the button might be to stop/mic action, but if minimized we expand
      setIsMinimized(false);
    } else {
      // Toggle minimized state on desktop
      if (!isMobile) {
        setIsMinimized(!isMinimized);
      } else {
        startConversation();
      }
    }
  };

  // Render Compact view for Mobile OR Minimized Desktop
  if (isMobile || isMinimized) {
    return (
      <div className="fixed bottom-5 right-5 z-[9999] flex flex-col items-end gap-3 agent-bubble-container animate-fade-in-up">
        {/* Mobile Helper Label (only when disconnected) */}
        {conversation.status === 'disconnected' && (
          <div 
            onClick={() => setIsMinimized(false)}
            className="bg-white/95 backdrop-blur-sm border border-slate-200/60 px-4 py-2 rounded-2xl shadow-lg mr-2 mb-1 animate-bounce-subtle cursor-pointer hover:bg-slate-50 transition-colors"
          >
            <p className="text-[11px] font-bold text-secondary leading-tight">
              Soy tu asistente,<br />da clic para iniciar
            </p>
          </div>
        )}
        
        {/* Connection status indicator */}
        {conversation.status === 'connected' && (
          <div className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold text-red-600 shadow-sm border border-red-100 animate-pulse">
            EN LÍNEA
          </div>
        )}
        
        <button
          onClick={() => {
            if (isMinimized) {
              setIsMinimized(false);
            } else if (conversation.status === 'connected') {
              stopConversation();
            } else {
              startConversation();
            }
          }}
          className={`relative group w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg active:scale-95 ${
            conversation.status === 'connected' 
              ? 'bg-red-600 text-white ring-4 ring-red-100' 
              : 'bg-white text-secondary hover:bg-slate-50 border border-slate-200'
          }`}
          title={isMinimized ? 'Abrir Asistente' : (conversation.status === 'connected' ? 'Terminar' : 'Iniciar Asistente')}
        >
          {conversation.status === 'connecting' ? (
            <div className="w-5 h-5 border-2 border-slate-300 border-t-red-600 rounded-full animate-spin"></div>
          ) : conversation.status === 'connected' ? (
            <span className="material-icons-round text-2xl animate-pulse">mic</span>
          ) : (
            <img src="/images/logo.png" alt="Cosiam" className="w-8 h-auto object-contain" />
          )}
          
          {/* Pulsing indicator when idle */}
          {conversation.status === 'disconnected' && (
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
          )}
        </button>
      </div>
    );
  }

  // Render Full view for Desktop
  return (
    <div className="fixed bottom-10 right-10 z-[9999] flex flex-col items-end agent-bubble-container animate-fade-in-up transform transition-all duration-500">
      <div className="relative group">
        {/* Main Bubble Card with Animated Borders */}
        <div className="relative p-[3px] rounded-[30px] overflow-hidden">
          {/* Layer 1: Blue animated border */}
          <div className="absolute inset-[-100%] bg-[conic-gradient(#001A70_0deg,#001A70_120deg,transparent_120deg,transparent_360deg)] animate-border-rotate opacity-60"></div>
          {/* Layer 2: Red animated border */}
          <div className="absolute inset-[-100%] bg-[conic-gradient(transparent_0deg,transparent_180deg,#E30613_180deg,#E30613_300deg,transparent_300deg,transparent_360deg)] animate-border-rotate opacity-60 [animation-duration:3s]"></div>
          
          <div className="bg-white/95 backdrop-blur-md border border-slate-200/60 rounded-[28px] shadow-[0_20px_50px_rgba(0,0,0,0.12)] p-6 w-[320px] relative">
          {/* Close button - MINIMIZES instead of closing */}
          <button 
            onClick={() => setIsMinimized(true)}
            className="absolute top-4 right-4 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
            title="Minimizar"
          >
            <span className="material-icons-round text-lg">close</span>
          </button>

          {/* Header */}
          <div className="flex items-center gap-2 mb-4">
            <div className="relative flex h-2 w-2">
              <span className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${conversation.status === 'connected' ? 'bg-green-500 animate-ping' : 'bg-red-500 animate-pulse'}`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${conversation.status === 'connected' ? 'bg-green-500' : 'bg-red-500'}`}></span>
            </div>
            <span className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">
              {conversation.status === 'connected' ? 'Conversación Activa' : 'Asistente IA'}
            </span>
          </div>

          {/* Title */}
          <h4 className="text-secondary font-extrabold text-xl leading-snug mb-2">
            {conversation.status === 'connected' ? 'Te escuchamos... 🎙️' : '¿Hablamos? 🎙️'}
          </h4>
          <p className="text-slate-600 text-sm mb-6">
            Pregúntame sobre Grupo Cosiam, servicios o productos.
          </p>

          {/* Action Button */}
          <button
            onClick={conversation.status === 'connected' ? stopConversation : startConversation}
            disabled={conversation.status === 'connecting'}
            className={`w-full py-4 px-6 rounded-2xl flex items-center justify-center gap-3 font-bold transition-all duration-300 shadow-md ${
              conversation.status === 'connected'
                ? 'bg-slate-900 hover:bg-slate-800 text-white'
                : 'bg-primary hover:bg-red-700 text-white shadow-red-500/10'
            } disabled:opacity-50 disabled:cursor-not-allowed group`}
          >
            {conversation.status === 'connecting' ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Conectando...</span>
              </>
            ) : conversation.status === 'connected' ? (
              <>
                <span className="material-icons-round animate-pulse">stop_circle</span>
                <span>Terminar Conversación</span>
              </>
            ) : (
              <>
                <span className="material-icons-round group-hover:scale-110 transition-transform">play_arrow</span>
                <span>Iniciar Asistente</span>
              </>
            )}
          </button>

          {/* Text Input / Chat Box (Desktop only) */}
          <div className="mt-5 pt-5 border-t border-slate-100">
            <form onSubmit={handleSendText} className="relative">
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder="Escribe tu pregunta..."
                className="w-full bg-white border border-slate-200 rounded-xl py-3 px-4 pr-10 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all placeholder:text-slate-400"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-primary hover:bg-primary/10 rounded-lg transition-colors"
                title="Enviar mensaje"
              >
                <span className="material-icons-round text-lg">send</span>
              </button>
            </form>
            <p className="text-[10px] text-slate-400 mt-2 text-center uppercase font-bold tracking-wider">
              También puedes preguntar por escrito.
            </p>
          </div>

          {/* Activity indicator (Visual frequency bars) */}
          {conversation.status === 'connected' && (
            <div className="flex items-center justify-center gap-1.5 mt-4 h-6">
              {[1, 2, 3, 4, 5].map((i) => (
                <div 
                  key={i}
                  className={`w-1 bg-red-500 rounded-full transition-all duration-300 ${conversation.isSpeaking ? 'animate-voice-bar' : 'h-1'}`}
                  style={{ 
                    animationDelay: `${i * 0.1}s`,
                    height: conversation.isSpeaking ? '100%' : '4px'
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>

        {/* Bubble Tail */}
        <div className="absolute -bottom-2 right-12 w-4 h-4 bg-white/95 border-r border-b border-slate-200/60 rotate-45 transform"></div>
      </div>
    </div>
  );
}
