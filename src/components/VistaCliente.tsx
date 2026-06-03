import React, { useState } from "react";
import { 
  CheckCircle2, 
  MapPin, 
  Calendar, 
  Clock, 
  AlertTriangle, 
  Download, 
  FileText, 
  MessageSquare, 
  Send,
  Sparkles,
  ShieldAlert,
  ArrowRight
} from "lucide-react";
import { Obra, Mensaje, PagoEstado, FaseEstado } from "../types";

interface VistaClienteProps {
  obra: Obra;
  onSendMessage: (msg: Mensaje) => void;
  onBackToApp?: () => void;
}

export default function VistaCliente({ obra, onSendMessage, onBackToApp }: VistaClienteProps) {
  const [chatType, setChatType] = useState<string>("official");
  const [userMsg, setUserMsg] = useState<string>("");

  const handlePostMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userMsg.trim()) return;

    const newMsg: Mensaje = {
      id: "client_msg_" + Math.random().toString(36).substr(2, 9),
      obraId: obra.id,
      senderName: obra.clientName,
      senderRole: "Cliente",
      content: userMsg,
      createdAt: new Date().toLocaleDateString("es-ES") + " " + new Date().toLocaleTimeString("es-ES", { hour: '2-digit', minute: '2-digit' }),
      isClientVisible: true,
      isFromClient: true
    };

    onSendMessage(newMsg);
    setUserMsg("");
  };

  const clientMessages = obra.mensajes.filter(m => m.isClientVisible);
  const clientDocuments = obra.documentos.filter(d => d.visibleToClient);
  const clientIncidents = obra.incidencias.filter(i => i.visibleToClient);
  const nextPayments = obra.pagos.filter(p => p.status !== PagoEstado.PAGADO);

  return (
    <div className="min-h-screen bg-[#fafbfe] text-[#101b30] pb-20 font-sans tracking-normal antialiased">
      {/* Top Banner warning simulation */}
      <div className="bg-secondary-container text-on-secondary-container text-center py-2 px-4 shadow text-[11px] font-bold tracking-wider select-none flex items-center justify-center gap-2">
        <Sparkles className="w-4 h-4 text-on-secondary-container stroke-[2.5]" />
        <span>VISTA DE CLIENTE ACTIVA: Conectado de forma segura a través de clave encriptada</span>
        {onBackToApp && (
          <button 
            onClick={onBackToApp}
            className="ml-5 underline text-on-secondary-container hover:text-primary font-extrabold text-[10px] uppercase flex items-center gap-0.5 cursor-pointer"
          >
            <span>Volver al Dashboard Administrativo</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        )}
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-6 mt-8 space-y-8">
        
        {/* Header Block */}
        <section className="bg-primary text-white p-6 md:p-10 rounded-3xl shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
          <div className="absolute right-0 bottom-0 top-0 w-80 bg-gradient-to-l from-white/10 to-transparent pointer-events-none"></div>
          
          <div className="space-y-3">
            <h1 className="font-display font-extrabold text-3xl tracking-tight leading-tight">Proyecto {obra.name}</h1>
            <div className="flex items-center gap-3 text-xs text-white/80">
              <p className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-secondary-container" />
                <span>{obra.address}</span>
              </p>
              <span className="text-white/40">•</span>
              <p>Hola, <strong className="text-secondary-container">{obra.clientName}</strong></p>
            </div>
          </div>

          <div className="bg-white/10 border border-white/20 p-4 px-6 rounded-2xl flex flex-col items-center justify-center shrink-0">
            <span className="text-[10px] text-white/60 uppercase font-black tracking-widest block mb-0.5">Fecha de Entrega Estimada</span>
            <span className="font-display font-bold text-xl text-white">24 de Octubre de 2026</span>
          </div>
        </section>

        {/* Global Progress Track Card */}
        <section className="bg-white border border-outline-variant/20 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-center gap-8 justify-between">
          <div className="flex-1 space-y-2.5">
            <h2 className="font-display font-bold text-xl text-primary flex items-center gap-2">
              <CheckCircle2 className="w-5.5 h-5.5 text-tertiary-container animate-pulse" />
              <span>Avance de la Obra</span>
            </h2>
            <p className="text-xs text-on-surface-variant leading-relaxed">Tu reforma está avanzando según los estándares contractuales de seguridad técnica y albañilería. Las partidas de desescombro y fontanería ya están finalizadas.</p>
          </div>

          <div className="flex items-center gap-4 min-w-[200px] bg-surface-container-low p-4 rounded-xl shrink-0">
            <div className="w-full bg-surface-container h-3.5 rounded-full overflow-hidden flex-1">
              <div className="bg-primary h-full rounded-full" style={{ width: `${obra.progressPercent}%` }}></div>
            </div>
            <span className="font-display font-extrabold text-lg text-primary">{obra.progressPercent}%</span>
          </div>
        </section>

        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Timeline and Files (col-span-8) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Timeline phase visual card for client */}
            <div className="bg-white border border-outline-variant/20 rounded-3xl p-6 shadow-sm">
              <h3 className="font-display font-bold text-lg text-primary mb-5">Fases Estratégicas del Proyecto</h3>
              
              <div className="space-y-4">
                {obra.fases.map((f, i) => {
                  const isCompleted = f.status === FaseEstado.COMPLETADA;
                  const isEnCurso = f.status === FaseEstado.EN_CURSO;
                  
                  return (
                    <div 
                      key={f.id} 
                      className={`p-4 border border-outline-variant/15 rounded-2xl flex items-center justify-between ${
                        isCompleted ? 'bg-secondary-container/5' : isEnCurso ? 'bg-primary/5' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          isCompleted ? 'bg-tertiary text-white font-bold' : isEnCurso ? 'bg-primary text-white font-bold animate-pulse' : 'bg-surface-container text-outline'
                        }`}>
                          {i + 1}
                        </div>
                        <div>
                          <h4 className="font-sans font-bold text-sm text-on-surface">{f.name}</h4>
                          <p className="text-xs text-on-surface-variant/75 mt-0.5">Fecha prevista: {f.dueDate}</p>
                        </div>
                      </div>

                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                        isCompleted ? 'bg-emerald-100 text-emerald-800' : isEnCurso ? 'bg-blue-100 text-blue-800' : 'bg-surface-container text-outline'
                      }`}>
                        {f.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Photos & Visual Proofs for client */}
            <div className="bg-white border border-outline-variant/20 rounded-3xl p-6 shadow-sm">
              <h3 className="font-display font-bold text-lg text-primary mb-4">Fotos más recientes</h3>
              
              <div className="grid grid-cols-2 gap-4">
                {obra.fotos.filter(f => f.visibleToClient).map((foto) => (
                  <div key={foto.id} className="relative rounded-2xl overflow-hidden border border-outline-variant/20 group h-44 bg-surface-container">
                    <img className="w-full h-full object-cover group-hover:scale-105 transition-all" src={foto.url} alt="Avance de obra" />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-white">
                      <p className="text-[11px] font-semibold leading-snug">{foto.description}</p>
                      <span className="text-[9px] text-white/50 block mt-1">{foto.uploadedAt}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Documents Compartidos */}
            <div className="bg-white border border-outline-variant/20 rounded-3xl p-6 shadow-sm">
              <h3 className="font-display font-bold text-lg text-primary mb-4">Documentos y Licencias</h3>
              <div className="space-y-2.5">
                {clientDocuments.map((doc) => (
                  <div key={doc.id} className="flex justify-between items-center p-3 border border-outline-variant/20 rounded-xl hover:bg-surface-container-low/20">
                    <div className="flex items-center gap-2.5">
                      <FileText className="w-5 h-5 text-primary" />
                      <div>
                        <p className="font-sans font-bold text-xs text-on-surface">{doc.name}</p>
                        <p className="text-[10px] text-outline mt-0.5">{doc.size} • PDF Oficial</p>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => alert("Simulando descarga de documento para el cliente...")}
                      className="p-1 px-3 border border-outline-variant rounded-lg text-xs font-bold text-primary hover:bg-surface-container-low flex items-center gap-1 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" /> Descargar
                    </button>
                  </div>
                ))}
                {clientDocuments.length === 0 && (
                  <p className="text-xs text-outline text-center py-4">No hay documentos compartidos todavía para este proyecto.</p>
                )}
              </div>
            </div>

          </div>

          {/* Messages & billing right pane (col-span-4) */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Direct messages feedback loop for Client */}
            <div className="bg-white border border-outline-variant/20 rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2 font-display font-bold text-lg text-primary border-b border-outline-variant/20 pb-3">
                <MessageSquare className="w-5.5 h-5.5 text-primary" />
                <span>Canal de Soporte Directo</span>
              </div>
              
              <div className="h-[260px] overflow-y-auto space-y-3 p-1 text-xs">
                {clientMessages.map((msg) => {
                  const isClient = msg.isFromClient === true;
                  return (
                    <div 
                      key={msg.id}
                      className={`p-3 rounded-2xl max-w-[85%] ${
                        isClient 
                          ? "ml-auto bg-primary text-white rounded-br-none" 
                          : "mr-auto bg-surface-container-low border border-outline-variant/15 text-on-surface rounded-bl-none"
                      }`}
                    >
                      <p className="text-[9px] font-bold opacity-75 mb-1">{isClient ? "Tú" : msg.senderName}</p>
                      <p className="leading-relaxed font-sans">{msg.content}</p>
                    </div>
                  );
                })}
              </div>

              {/* Chat Send */}
              <form onSubmit={handlePostMessage} className="flex gap-2.5 pt-2">
                <input 
                  type="text" 
                  value={userMsg}
                  onChange={(e) => setUserMsg(e.target.value)}
                  placeholder="Escribe tu consulta y el equipo te responderá..."
                  className="flex-1 text-xs border border-outline-variant/85 rounded-xl px-3.5 py-2 outline-none focus:ring-1 focus:ring-primary/20"
                />
                <button 
                  type="submit"
                  className="bg-primary hover:brightness-110 text-white p-2 rounded-xl"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>

            {/* Pending Payments milstones alert */}
            <div className="bg-white border border-outline-variant/20 rounded-3xl p-6 shadow-sm">
              <h3 className="font-display font-bold text-lg text-primary mb-3">Tus Hitos y Certificaciones</h3>
              <div className="space-y-3">
                {nextPayments.map((p) => (
                  <div key={p.id} className="p-3 bg-surface-container-low border border-outline-variant/20 rounded-xl">
                    <div className="flex justify-between items-start">
                      <p className="text-xs font-bold text-on-surface leading-snug">{p.title}</p>
                      <span className="text-[9px] font-bold bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded uppercase">Pendiente</span>
                    </div>
                    <div className="flex justify-between items-end mt-4">
                      <div>
                        <span className="text-[9px] text-outline uppercase font-black block leading-none mb-1">Importe hito</span>
                        <span className="text-sm font-extrabold text-primary font-display">{p.amount.toLocaleString("es-ES")}€</span>
                      </div>
                      <span className="text-[10px] text-on-surface font-semibold font-sans">Límite: {p.dueDate}</span>
                    </div>
                  </div>
                ))}
                {nextPayments.length === 0 && (
                  <p className="text-xs text-outline text-center py-4">No tienes hitos de cobro marcados como pendientes. ¡Todo al día!</p>
                )}
              </div>
            </div>

            {/* Client visible incidents */}
            {clientIncidents.length > 0 && (
              <div className="bg-error-container text-on-error-container p-6 rounded-3xl border border-error/15 shadow-sm space-y-3">
                <h3 className="font-display font-medium text-base text-on-error-container flex items-center gap-1.5">
                  <AlertTriangle className="w-5 h-5 text-error" />
                  <span>Información sobre Incidencia</span>
                </h3>
                <p className="text-xs font-bold">{clientIncidents[0].title}</p>
                <p className="text-xs text-on-error-container/85 leading-relaxed">{clientIncidents[0].description}</p>
                {clientIncidents[0].correctiveAction && (
                  <div className="p-3 bg-white/70 border border-error/10 text-xs text-on-error-container font-medium rounded-xl mt-3">
                    <strong className="text-error">Resolución aplicada:</strong> {clientIncidents[0].correctiveAction}
                  </div>
                )}
              </div>
            )}

            {/* Safe zone indicator */}
            <div className="p-4 bg-surface-container-low rounded-xl border border-outline-variant/30 text-center select-none">
              <ShieldAlert className="w-5 h-5 text-outline mx-auto mb-1.5" />
              <p className="text-[10px] font-bold text-outline-variant uppercase tracking-wider">Zona de Confianza Encriptada</p>
              <p className="text-[9.5px] text-outline leading-snug mt-1">Hitos financieros privados, desgloses de costes y márgenes internos de ObraFlow están protegidos de este panel compartido.</p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
