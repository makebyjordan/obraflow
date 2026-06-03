import React, { useState } from "react";
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  DollarSign, 
  CheckCircle2, 
  AlertTriangle, 
  Users, 
  Plus, 
  Upload, 
  Camera, 
  FileText, 
  MessageSquare, 
  Share2, 
  ExternalLink,
  ChevronRight,
  TrendingDown,
  Trash2,
  Lock,
  Globe,
  Bell,
  Clock,
  Briefcase,
  Layers,
  ShoppingBag,
  Send,
  CheckSquare
} from "lucide-react";
import { 
  Obra, 
  Fase, 
  FaseEstado, 
  Tarea, 
  TareaEstado, 
  TareaPrioridad, 
  Foto, 
  FotoCategoria,
  Pago, 
  PagoEstado, 
  Incidencia, 
  IncidenciaEstado, 
  IncidenciaPrioridad, 
  Material,
  MaterialEstado, 
  Documento, 
  Mensaje 
} from "../types";

interface FichaObraPanelProps {
  obra: Obra;
  onBack: () => void;
  onUpdateObra: (updatedObra: Obra) => void;
  onOpenModal: (modalType: "task" | "photo" | "incident" | "payment") => void;
}

export default function FichaObraPanel({ 
  obra, 
  onBack, 
  onUpdateObra,
  onOpenModal
}: FichaObraPanelProps) {
  const [activeTab, setActiveTab] = useState<string>("Resumen");
  const [chatType, setChatType] = useState<"team" | "client">("team");
  const [messageInput, setMessageInput] = useState<string>("");

  const tabs = [
    { id: "Resumen", label: "Resumen" },
    { id: "Fases", label: "Fases" },
    { id: "Tareas", label: "Tareas" },
    { id: "Fotos", label: "Fotos (Galería)" },
    { id: "Presupuesto", label: "Presupuesto" },
    { id: "Materiales", label: "Materiales" },
    { id: "Pagos", label: "Pagos" },
    { id: "Incidencias", label: "Incidencias" },
    { id: "Documentos", label: "Documentos" },
    { id: "Mensajes", label: `Mensajes (${obra.mensajes.length})` },
  ];

  // Helper selectors
  const totalPagosReserva = obra.pagos.reduce((acc, current) => acc + current.amount, 0);

  // Status updates helpers
  const handleToggleTaskStatus = (taskId: string) => {
    const updatedTareas = obra.tareas.map(t => {
      if (t.id === taskId) {
        const nextStatus = t.status === TareaEstado.COMPLETADA ? TareaEstado.PENDIENTE : TareaEstado.COMPLETADA;
        return { ...t, status: nextStatus };
      }
      return t;
    });

    // recalculate overall progress percent
    const completedTasks = updatedTareas.filter(t => t.status === TareaEstado.COMPLETADA).length;
    const totalTasks = updatedTareas.length;
    const taskPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : obra.progressPercent;

    onUpdateObra({
      ...obra,
      tareas: updatedTareas,
      progressPercent: taskPercent
    });
  };

  const handleChangePhaseStatus = (phaseId: string, newStatus: FaseEstado) => {
    const updatedFases = obra.fases.map(f => {
      if (f.id === phaseId) {
        return { ...f, status: newStatus, progressPercent: newStatus === FaseEstado.COMPLETADA ? 100 : newStatus === FaseEstado.EN_CURSO ? 50 : f.progressPercent };
      }
      return f;
    });
    onUpdateObra({ ...obra, fases: updatedFases });
  };

  const handleToggleMaterialStatus = (materialId: string) => {
    const nextStates: Record<MaterialEstado, MaterialEstado> = {
      [MaterialEstado.PENDIENTE]: MaterialEstado.PEDIDO,
      [MaterialEstado.PEDIDO]: MaterialEstado.RECIBIDO,
      [MaterialEstado.RECIBIDO]: MaterialEstado.INSTALADO,
      [MaterialEstado.INSTALADO]: MaterialEstado.PENDIENTE,
    };
    const updatedMaterials = obra.materiales.map(m => {
      if (m.id === materialId) {
        return { ...m, status: nextStates[m.status] };
      }
      return m;
    });
    onUpdateObra({ ...obra, materiales: updatedMaterials });
  };

  const handleTogglePagoStatus = (pagoId: string) => {
    const updatedPagos = obra.pagos.map(p => {
      if (p.id === pagoId) {
        const nextStatus = p.status === PagoEstado.PAGADO ? PagoEstado.PENDIENTE : PagoEstado.PAGADO;
        const paidAt = nextStatus === PagoEstado.PAGADO ? new Date().toISOString().split('T')[0] : undefined;
        return { ...p, status: nextStatus, paidAt };
      }
      return p;
    });

    const col = updatedPagos.filter(p => p.status === PagoEstado.PAGADO).reduce((sum, p) => sum + p.amount, 0);

    onUpdateObra({
      ...obra,
      pagos: updatedPagos,
      amountCollected: col
    });
  };

  const handleToggleIncidenciaStatus = (incId: string) => {
    const updatedIncs = obra.incidencias.map(i => {
      if (i.id === incId) {
        const nextStatus = i.status === IncidenciaEstado.ABIERTA ? IncidenciaEstado.SOLUCIONADA : i.status === IncidenciaEstado.SOLUCIONADA ? IncidenciaEstado.CERRADA : IncidenciaEstado.ABIERTA;
        return { ...i, status: nextStatus };
      }
      return i;
    });
    onUpdateObra({ ...obra, incidencias: updatedIncs });
  };

  const handleToggleDocClientVisibility = (docId: string) => {
    const updatedDocs = obra.documentos.map(d => {
      if (d.id === docId) {
        return { ...d, visibleToClient: !d.visibleToClient };
      }
      return d;
    });
    onUpdateObra({ ...obra, documentos: updatedDocs });
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim()) return;
    
    const newMsg: Mensaje = {
      id: "msg_" + Math.random().toString(36).substr(2, 9),
      obraId: obra.id,
      senderName: "Juan Pérez",
      senderRole: chatType === "team" ? "Project Manager" : "Equipo ObraFlow",
      content: messageInput,
      createdAt: new Date().toLocaleDateString("es-ES") + " " + new Date().toLocaleTimeString("es-ES", { hour: '2-digit', minute: '2-digit' }),
      isClientVisible: chatType === "client"
    };

    onUpdateObra({
      ...obra,
      mensajes: [...obra.mensajes, newMsg]
    });
    setMessageInput("");
  };

  const handleCopyClientLink = () => {
    // Generate a beautiful preview alert and offer standard copying
    const clientUrl = `${window.location.origin}/#cliente/${obra.token}`;
    navigator.clipboard.writeText(clientUrl);
    alert(`¡Enlace copiado correctamente!\n\nUrl simulada para enviar por WhatsApp o email al cliente:\n${clientUrl}`);
  };

  const getPriorityBadgeClass = (priority: any) => {
    switch (priority) {
      case "Crítica": return "bg-red-100 text-red-800 border border-red-200 font-extrabold";
      case "Alta": return "bg-orange-100 text-orange-800 font-bold";
      case "Media": return "bg-yellow-105 bg-yellow-100 text-amber-800 font-medium";
      default: return "bg-blue-50 text-blue-700";
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-16">
      {/* Back Button and Title Header */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 bg-transparent pb-2">
        <button 
          onClick={onBack} 
          className="flex items-center gap-2 text-primary font-sans font-bold text-sm bg-surface-container-low hover:bg-surface-container p-2 px-4 rounded-xl self-start cursor-pointer transition-transform"
        >
          <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
          <span>Volver al listado</span>
        </button>

        <div className="flex flex-wrap gap-2">
          <button onClick={() => onOpenModal("task")} className="p-2.5 px-3.5 bg-surface-container-lowest hover:bg-surface-container border border-outline-variant/35 text-on-surface text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all text-left">
            <Plus className="w-4 h-4 text-primary" />
            <span>Añadir Tarea</span>
          </button>
          <button onClick={() => onOpenModal("photo")} className="p-2.5 px-3.5 bg-surface-container-lowest hover:bg-surface-container border border-outline-variant/35 text-on-surface text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all text-left">
            <Upload className="w-4 h-4 text-secondary" />
            <span>Subir Foto</span>
          </button>
          <button onClick={() => onOpenModal("incident")} className="p-2.5 px-3.5 bg-surface-container-lowest hover:bg-surface-container border border-outline-variant/35 text-on-surface text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all text-left">
            <AlertTriangle className="w-4 h-4 text-error" />
            <span>Nueva Incidencia</span>
          </button>
          <button onClick={() => onOpenModal("payment")} className="p-2.5 px-3.5 bg-surface-container-lowest hover:bg-surface-container border border-outline-variant/35 text-on-surface text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all text-left">
            <DollarSign className="w-4 h-4 text-tertiary" />
            <span>Añadir Pago</span>
          </button>
          <button 
            onClick={handleCopyClientLink} 
            className="p-2.5 px-4 bg-secondary-container text-on-secondary-container text-xs font-bold rounded-xl flex items-center gap-1.5 shadow hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            <span>Copiar Enlace Cliente</span>
          </button>
        </div>
      </div>

      {/* Main Card Header (Prism styled detail header block) */}
      <div className="bg-primary text-white rounded-2xl p-6 md:p-8 shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
        {/* Background ambient shade */}
        <div className="absolute right-0 bottom-0 top-0 w-80 bg-gradient-to-l from-white/10 to-transparent pointer-events-none"></div>
        
        <div className="space-y-3.5">
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="font-display font-extrabold text-2xl md:text-3xl tracking-tight text-white">{obra.name}</h1>
            <span className="bg-white/15 px-3 py-1 font-sans text-[11px] font-bold rounded-md uppercase tracking-wider text-white/90 shrink-0">ID: OF-2024-0892</span>
          </div>

          <div className="flex items-center gap-4 text-xs font-sans text-white/80 flex-wrap">
            <p className="flex items-center gap-1">
              <MapPin className="w-4 h-4 text-secondary-container" />
              <span>{obra.address}</span>
            </p>
            <p className="flex items-center gap-1">
              <Users className="w-4 h-4 text-secondary-container" />
              <span>Cliente: <strong className="text-white">{obra.clientName}</strong></span>
            </p>
          </div>
        </div>

        {/* Global Finance Block */}
        <div className="grid grid-cols-2 md:flex items-center gap-6 min-w-[280px] bg-white/5 border border-white/10 p-4 rounded-xl">
          <div className="space-y-1">
            <span className="text-[10px] text-white/50 uppercase font-bold tracking-widest block">Presupuestado</span>
            <span className="font-display font-bold text-lg md:text-xl text-white">{obra.budgetTotal.toLocaleString("es-ES")}€</span>
          </div>
          <div className="h-10 w-px bg-white/10 hidden md:block"></div>
          <div className="space-y-1">
            <span className="text-[10px] text-white/50 uppercase font-bold tracking-widest block">Recaudado / Cobrado</span>
            <span className="font-display font-bold text-lg md:text-xl text-secondary-container">{obra.amountCollected.toLocaleString("es-ES")}€</span>
          </div>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="border-b border-outline-variant/30 flex overflow-x-auto gap-2 no-scrollbar scroll-smooth select-none">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-3 border-b-2 font-sans font-semibold text-xs whitespace-nowrap transition-all duration-200 cursor-pointer ${
              activeTab === tab.id
                ? "border-primary text-primary font-bold"
                : "border-transparent text-on-surface-variant hover:text-primary hover:border-outline-variant"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TABS CONTAINER */}
      <div className="pt-2">
        {/* 1. RESUMEN TAB */}
        {activeTab === "Resumen" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left big box (col-span-8) */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* Progress Summary */}
              <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-2xl p-6 shadow-sm">
                <h3 className="font-display font-bold text-lg text-primary mb-5 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-tertiary-container" />
                  <span>Progreso Global de la Reforma</span>
                </h3>
                <div className="flex items-center gap-5 mb-4">
                  <div className="flex-1 bg-surface-container h-4 rounded-full overflow-hidden">
                    <div className="bg-primary h-full rounded-full" style={{ width: `${obra.progressPercent}%` }}></div>
                  </div>
                  <span className="font-display font-bold text-xl text-primary">{obra.progressPercent}%</span>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-4 border-t border-outline-variant/35">
                  <div className="p-3 bg-surface-container-low rounded-xl">
                    <span className="text-[10px] font-bold text-outline uppercase block mb-1">Fases completadas</span>
                    <span className="font-bold text-on-surface">{obra.fases.filter(f => f.status === FaseEstado.COMPLETADA).length} de {obra.fases.length}</span>
                  </div>
                  <div className="p-3 bg-surface-container-low rounded-xl">
                    <span className="text-[10px] font-bold text-outline uppercase block mb-1">Tareas pendientes</span>
                    <span className="font-bold text-on-surface">{obra.tareas.filter(t => t.status !== TareaEstado.COMPLETADA).length}</span>
                  </div>
                  <div className="p-3 bg-surface-container-low rounded-xl">
                    <span className="text-[10px] font-bold text-outline uppercase block mb-1">Última actualización de obra</span>
                    <span className="font-bold text-on-surface">Hace 1 día</span>
                  </div>
                  <div className="p-3 bg-surface-container-low rounded-xl border border-error/10">
                    <span className="text-[10px] font-extrabold text-error uppercase block mb-1">Alarmas activas</span>
                    <span className="font-bold text-error">{obra.alerts?.length || 0}</span>
                  </div>
                </div>
              </div>

              {/* Next Actions & Tasks list */}
              <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-2xl p-6 shadow-sm">
                <div className="flex justify-between items-center mb-5">
                  <h3 className="font-display font-bold text-lg text-primary">Próximas Tareas Pendientes</h3>
                  <button onClick={() => setActiveTab("Tareas")} className="text-xs font-bold text-primary hover:underline">Ver todas</button>
                </div>
                <div className="space-y-3.5">
                  {obra.tareas.slice(0, 3).map((tarea) => (
                    <div 
                      key={tarea.id}
                      onClick={() => handleToggleTaskStatus(tarea.id)}
                      className="flex items-center justify-between p-3.5 hover:bg-surface-container-low/40 rounded-xl border border-outline-variant/20 transition-all group cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={tarea.status === TareaEstado.COMPLETADA}
                          onChange={() => {}} // handled by parent div click
                          className="w-4 h-4 text-primary border-outline-variant focus:ring-0 rounded"
                        />
                        <div>
                          <p className={`font-sans text-sm font-semibold text-on-surface group-hover:text-primary transition-colors ${tarea.status === TareaEstado.COMPLETADA ? 'line-through text-outline' : ''}`}>
                            {tarea.title}
                          </p>
                          <p className="text-[11px] text-outline mt-0.5">{tarea.faseName} • Responsable: <span className="font-semibold">{tarea.assignedTo}</span></p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-[10px] ${getPriorityBadgeClass(tarea.priority)}`}>
                          {tarea.priority}
                        </span>
                        <span className="text-[10px] text-outline font-semibold font-sans">{tarea.dueDate}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Side summary pane (col-span-4) */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Client Updates status and quick log */}
              <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-2xl p-6 shadow-sm">
                <h3 className="font-display font-bold text-lg text-primary mb-4 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-secondary" />
                  <span>Panel Compartido</span>
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">Este cliente cuenta con un acceso exclusivo en tiempo real donde observa avances, fotos validadas y descarga de facturas.</p>
                
                <div className="p-4 bg-surface-container-low border border-outline-variant/35 rounded-xl my-4 space-y-3">
                  <div>
                    <span className="text-[9px] uppercase font-bold text-outline block mb-0.5">ESTADO CLIENTE</span>
                    <span className="bg-tertiary-container/10 text-on-tertiary-container text-[11px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 self-start w-max">
                      <CheckCircle2 className="w-3.5 h-3.5 text-tertiary" /> Acceso Conectado
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold text-outline block mb-0.5">ÚLTIMO ACCESS CLIENTE</span>
                    <span className="text-xs font-semibold text-on-surface">Hoy, 16:32 PM</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={handleCopyClientLink}
                    className="flex-1 bg-primary text-white text-xs font-bold py-2.5 px-4 rounded-xl text-center shadow-lg hover:brightness-110 active:scale-95 transition-all text-ellipsis overflow-hidden whitespace-nowrap cursor-pointer"
                  >
                    Por Whatsapp
                  </button>
                  <button 
                    onClick={() => {
                      const clientUrl = `${window.location.origin}/#cliente/${obra.token}`;
                      window.open(clientUrl, '_blank');
                    }}
                    className="bg-surface-container-low hover:bg-surface-container text-primary border border-outline-variant text-xs font-bold py-2.5 px-3.5 rounded-xl flex items-center justify-center transition-all cursor-pointer"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Incidents Quick Box if alerts present */}
              {obra.incidencias.length > 0 && (
                <div className="bg-error-container text-on-error-container border border-error/15 rounded-2xl p-6 shadow-sm">
                  <h3 className="font-display font-extrabold text-lg text-on-error-container mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-error" />
                    <span>Incidencia Activa</span>
                  </h3>
                  <p className="text-xs font-bold leading-snug">{obra.incidencias[0].title}</p>
                  <p className="text-xs mt-1 text-on-error-container/80 leading-relaxed">{obra.incidencias[0].description}</p>
                  <button 
                    onClick={() => setActiveTab("Incidencias")}
                    className="mt-4 w-full bg-error text-white font-sans font-bold py-2 px-3 rounded-xl text-xs hover:bg-error/90 transition-colors"
                  >
                    Gestionar Incidencia
                  </button>
                </div>
              )}

            </div>

          </div>
        )}

        {/* 2. FASES TIMELINE TAB */}
        {activeTab === "Fases" && (
          <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="font-display font-bold text-lg text-primary">Cronograma de Fases de Obra</h3>
                <p className="text-xs text-on-surface-variant">Modifica el estado de cada fase estratégica para sincronizar los equipos de fontanería, albañilería y carpintería.</p>
              </div>
              <span className="text-xs font-bold font-sans text-primary bg-primary/5 p-2 rounded-xl">Obras Integrales</span>
            </div>

            <div className="space-y-4">
              {obra.fases.map((fase) => {
                const isCompleted = fase.status === FaseEstado.COMPLETADA;
                const isEnCurso = fase.status === FaseEstado.EN_CURSO;
                const isBlocked = fase.status === FaseEstado.BLOQUEADA;
                
                return (
                  <div 
                    key={fase.id}
                    className="p-5 border border-outline-variant/20 hover:border-outline-variant/50 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        {isCompleted && <CheckCircle2 className="w-5 h-5 text-tertiary-container" />}
                        {isEnCurso && <Clock className="w-5 h-5 text-secondary" />}
                        {isBlocked && <AlertTriangle className="w-5 h-5 text-error animate-bounce" />}
                        {!isCompleted && !isEnCurso && !isBlocked && <span className="w-5 h-5 rounded-full border border-outline shrink-0"></span>}
                        <h4 className="font-display font-bold text-base text-on-surface">{fase.name}</h4>
                      </div>
                      <p className="text-xs text-on-surface-variant mt-1.5 pl-7">Responsable: <span className="font-bold text-on-surface">{fase.assignedTo}</span> • Fecha entrega estimativa: <span className="font-semibold text-primary">{fase.dueDate}</span></p>
                    </div>

                    <div className="flex items-center gap-2 self-stretch md:self-auto pl-7 md:pl-0 flex-wrap">
                      <button 
                        onClick={() => handleChangePhaseStatus(fase.id, FaseEstado.COMPLETADA)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold ${isCompleted ? 'bg-tertiary text-white' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'}`}
                      >
                        Completada
                      </button>
                      <button 
                        onClick={() => handleChangePhaseStatus(fase.id, FaseEstado.EN_CURSO)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold ${isEnCurso ? 'bg-secondary text-white' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'}`}
                      >
                        En curso
                      </button>
                      <button 
                        onClick={() => handleChangePhaseStatus(fase.id, FaseEstado.BLOQUEADA)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold ${isBlocked ? 'bg-error text-white animate-pulse' : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'}`}
                      >
                        Bloqueada
                      </button>
                    </div>
                  </div>
                );
              })}

              {obra.fases.length === 0 && (
                <div className="p-12 text-center text-outline">
                  <Layers className="w-12 h-12 mx-auto mb-2.5 opacity-40" />
                  <p className="text-sm font-semibold text-on-surface">No se han delimitado fases para esta obra</p>
                  <p className="text-xs text-outline mt-1.5">Presiona "Nueva Fase de Obra" o solicita al administrador la precarga estándar para reformas integrales.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 3. TAREAS TAB */}
        {activeTab === "Tareas" && (
          <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex justify-between items-center flex-wrap gap-4">
              <div>
                <h3 className="font-display font-bold text-lg text-primary">Listado Operacional de Tareas</h3>
                <p className="text-xs text-on-surface-variant">Checkea las tareas de albañilería o fontanería listas y marca la visibilidad del cliente en tiempo real.</p>
              </div>
              <button 
                onClick={() => onOpenModal("task")}
                className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl flex items-center gap-1.5 hover:brightness-110"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
                <span>Añadir Tarea</span>
              </button>
            </div>

            <div className="space-y-3.5">
              {obra.tareas.map((tarea) => {
                const isCompleted = tarea.status === TareaEstado.COMPLETADA;
                return (
                  <div 
                    key={tarea.id}
                    className="p-4 border border-outline-variant/20 hover:border-outline-variant/40 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all"
                  >
                    <div className="flex items-start gap-3.5">
                      <input 
                        type="checkbox" 
                        checked={isCompleted}
                        onChange={() => handleToggleTaskStatus(tarea.id)}
                        className="w-5 h-5 text-primary border-outline-variant focus:ring-0 rounded mt-0.5 cursor-pointer shrink-0"
                      />
                      <div>
                        <h4 className={`font-sans font-bold text-sm text-on-surface ${isCompleted ? 'line-through text-outline' : ''}`}>
                          {tarea.title}
                        </h4>
                        <p className="text-xs text-on-surface-variant leading-relaxed mt-1">{tarea.description || "Sin descripción adicional proporcionada por el encargado."}</p>
                        <div className="flex flex-wrap items-center mt-3 gap-2 text-[10px] font-bold text-outline uppercase tracking-wider">
                          <span>Fase: <strong className="text-on-surface">{tarea.faseName}</strong></span>
                          <span>•</span>
                          <span>Asignado: <strong className="text-on-surface">{tarea.assignedTo}</strong></span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 self-stretch md:self-auto justify-end pl-9 md:pl-0">
                      <span className={`px-2 py-0.5 rounded text-[10px] ${getPriorityBadgeClass(tarea.priority)}`}>
                        {tarea.priority}
                      </span>
                      {tarea.visibleToClient ? (
                        <span className="bg-tertiary-container/10 text-on-tertiary-container px-2 py-0.5 rounded text-[10px] font-extrabold flex items-center gap-1">
                          <Globe className="w-3 h-3 text-tertiary" /> Público
                        </span>
                      ) : (
                        <span className="bg-surface-container text-outline px-2 py-0.5 rounded text-[10px] font-extrabold flex items-center gap-1">
                          <Lock className="w-3 h-3" /> Privado
                        </span>
                      )}
                      <span className="text-xs font-bold text-primary font-sans shrink-0">{tarea.dueDate}</span>
                    </div>
                  </div>
                );
              })}

              {obra.tareas.length === 0 && (
                <div className="p-12 text-center text-outline">
                  <CheckSquare className="w-12 h-12 mx-auto mb-2.5 opacity-40" />
                  <p className="text-sm font-semibold text-on-surface">No hay tareas pendientes en este proyecto</p>
                  <p className="text-xs text-outline mt-1.5">Presiona "Añadir Tarea" para crear el primer hito de producción del equipo.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 4. FOTOS TAB */}
        {activeTab === "Fotos" && (
          <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-display font-bold text-lg text-primary">Carpeta Visual de Avances</h3>
                <p className="text-xs text-on-surface-variant">Galería clasificada para comparar el estado inicial, excavaciones y acabados finales.</p>
              </div>
              <button 
                onClick={() => onOpenModal("photo")}
                className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl flex items-center gap-1.5 hover:brightness-110"
              >
                <Camera className="w-4 h-4" />
                <span>Subir Foto de Avance</span>
              </button>
            </div>

            {/* Categorized Visual List */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {obra.fotos.map((foto) => (
                <div 
                  key={foto.id}
                  className="bg-surface-container-low rounded-xl border border-outline-variant/20 overflow-hidden hover:scale-[1.02] transition-transform duration-200"
                >
                  <div className="h-44 bg-surface-container relative">
                    <img className="w-full h-full object-cover" src={foto.url} alt={foto.description} />
                    <span className="absolute bottom-2 left-2 bg-primary/80 backdrop-blur text-white text-[9px] font-bold px-2 py-0.5 rounded">
                      {foto.category}
                    </span>
                    {foto.visibleToClient && (
                      <span className="absolute top-2 right-2 bg-emerald-600/80 text-white p-1 rounded-full">
                        <Globe className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                  <div className="p-3.5">
                    <p className="text-xs font-semibold text-on-surface line-clamp-2 leading-snug">{foto.description}</p>
                    <div className="flex justify-between items-center text-[10px] text-outline mt-3">
                      <span>Subida por {foto.uploadedBy}</span>
                      <span>{foto.uploadedAt}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {obra.fotos.length === 0 && (
              <div className="p-16 text-center text-outline">
                <Camera className="w-12 h-12 mx-auto mb-2.5 opacity-40" />
                <p className="text-sm font-semibold text-on-surface">Galería fotográfica vacía</p>
                <p className="text-xs text-outline mt-1.5">Sube imágenes en tiempo real para brindarle tranquilidad al cliente y documentar el proyecto.</p>
              </div>
            )}
          </div>
        )}

        {/* 5. PRESUPUESTO TAB */}
        {activeTab === "Presupuesto" && (
          <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-display font-bold text-lg text-primary">Presupuesto y Partidas</h3>
                <p className="text-xs text-on-surface-variant">Desglose de partidas de mano de obra y materiales aprobados en el contrato oficial.</p>
              </div>
              <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded">Presupuesto Aceptado</span>
            </div>

            <div className="border border-outline-variant/20 rounded-xl overflow-hidden">
              <table className="w-full text-left font-sans text-sm">
                <thead className="bg-surface-container-low border-b border-outline-variant/30 text-xs text-on-surface-variant uppercase tracking-wider font-extrabold select-none">
                  <tr>
                    <th className="p-4">Bloque Temático</th>
                    <th className="p-4">Concepto / Partida</th>
                    <th className="p-4 text-center">Cantidad</th>
                    <th className="p-4 text-right">Precio Unitario</th>
                    <th className="p-4 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/15 text-xs text-on-surface-variant">
                  {obra.presupuesto.map((partida) => (
                    <tr key={partida.id} className="hover:bg-surface-container-low/20">
                      <td className="p-4 font-bold text-primary">{partida.category}</td>
                      <td className="p-4 text-on-surface font-medium">{partida.concept}</td>
                      <td className="p-4 text-center font-bold">{partida.quantity}</td>
                      <td className="p-4 text-right font-semibold">{partida.unitPrice.toLocaleString("es-ES")}€</td>
                      <td className="p-4 text-right font-bold text-on-surface">{partida.total.toLocaleString("es-ES")}€</td>
                    </tr>
                  ))}
                  {obra.presupuesto.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-outline">
                        No hay partidas presupuestarias cargadas en la base. El total global estimado es de {obra.budgetTotal.toLocaleString("es-ES")}€.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="bg-surface-container border border-outline-variant/35 p-5 rounded-2xl flex flex-col md:flex-row justify-between items-stretch gap-4">
              <div className="space-y-1">
                <span className="text-[10px] text-outline font-extrabold uppercase block tracking-wider">Subtotal Neto</span>
                <span className="font-display font-extrabold text-lg text-primary">{(obra.budgetTotal * 0.79).toLocaleString("es-ES", { maximumFractionDigits: 0 })}€</span>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-outline font-extrabold uppercase block tracking-wider">IVA de Obras (10% de reformas o 21% aplicable)</span>
                <span className="font-display font-extrabold text-lg text-primary">{(obra.budgetTotal * 0.21).toLocaleString("es-ES", { maximumFractionDigits: 0 })}€</span>
              </div>
              <div className="space-y-1 bg-primary text-white p-3 px-6 rounded-xl">
                <span className="text-[10px] text-white/60 font-extrabold uppercase block tracking-wider">Total Aprobado</span>
                <span className="font-display font-extrabold text-2xl text-white">{obra.budgetTotal.toLocaleString("es-ES")}€</span>
              </div>
            </div>
          </div>
        )}

        {/* 6. MATERIALES TAB */}
        {activeTab === "Materiales" && (
          <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-display font-bold text-lg text-primary">Control de Materiales y Suministros</h3>
                <p className="text-xs text-on-surface-variant font-medium">Lleva un seguimiento riguroso de compras y stock. Haz clic en el estado para actualizar el flujo del pedido.</p>
              </div>
              <span className="text-secondary bg-secondary/10 p-2 text-xs font-bold rounded-xl flex items-center gap-1.5">
                <ShoppingBag className="w-4 h-4" /> Gestión de Compras
              </span>
            </div>

            <div className="border border-outline-variant/20 rounded-xl overflow-hidden">
              <table className="w-full text-left font-sans text-sm">
                <thead className="bg-surface-container-low border-b border-outline-variant/30 text-xs text-on-surface-variant uppercase tracking-wider font-extrabold">
                  <tr>
                    <th className="p-4">Material / Insumo</th>
                    <th className="p-4">Proveedor</th>
                    <th className="p-4 text-center">Unidades / Medida</th>
                    <th className="p-4 text-right">Coste Est.</th>
                    <th className="p-4 text-right">Coste Real</th>
                    <th className="p-4">Estado Pedido</th>
                    <th className="p-4 text-right">F. Esperada</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/15 text-xs text-on-surface-variant">
                  {obra.materiales.map((mat) => {
                    // Styles depending on state
                    let stateClass = "bg-yellow-100 text-amber-800 font-bold";
                    if (mat.status === MaterialEstado.INSTALADO) stateClass = "bg-emerald-100 text-emerald-800 font-bold";
                    if (mat.status === MaterialEstado.RECIBIDO) stateClass = "bg-blue-100 text-blue-800 font-semibold";
                    
                    return (
                      <tr key={mat.id} className="hover:bg-surface-container-low/20">
                        <td className="p-4 font-bold text-on-surface">{mat.name}</td>
                        <td className="p-4">{mat.provider}</td>
                        <td className="p-4 text-center font-bold text-primary">{mat.quantityNeeded}</td>
                        <td className="p-4 text-right font-semibold">{mat.estimatedCost.toLocaleString("es-ES")}€</td>
                        <td className="p-4 text-right font-bold text-on-surface">{mat.realCost.toLocaleString("es-ES")}€</td>
                        <td className="p-4">
                          <button 
                            onClick={() => handleToggleMaterialStatus(mat.id)}
                            className={`px-2.5 py-1 rounded text-[10px] uppercase cursor-pointer hover:brightness-95 transition-all select-none ${stateClass}`}
                          >
                            {mat.status}
                          </button>
                        </td>
                        <td className="p-4 text-right font-semibold">{mat.expectedDate}</td>
                      </tr>
                    );
                  })}
                  {obra.materiales.length === 0 && (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-outline">
                        No se han registrado partidas de materiales individuales. Las compras globales están integradas en el costo de obra.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 7. PAGOS TAB */}
        {activeTab === "Pagos" && (
          <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-display font-bold text-lg text-primary">Calendario de Hitos y Cobros</h3>
                <p className="text-xs text-on-surface-variant font-medium">Controla los hitos de pago pactados por el inicio, avances y fin de obras. Haz clic en el estado para marcar un hito como pagado.</p>
              </div>
              <button 
                onClick={() => onOpenModal("payment")}
                className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl flex items-center gap-1.5 hover:brightness-110"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
                <span>Añadir Hito</span>
              </button>
            </div>

            <div className="space-y-3">
              {obra.pagos.map((pago) => {
                const isPaid = pago.status === PagoEstado.PAGADO;
                return (
                  <div 
                    key={pago.id}
                    className="p-5 border border-outline-variant/20 hover:border-outline-variant/40 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl ${isPaid ? 'bg-emerald-100 text-emerald-800' : 'bg-primary/10 text-primary'}`}>
                        <DollarSign className="w-6 h-6 stroke-[2.5]" />
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-sm text-on-surface">{pago.title}</h4>
                        <p className="text-xs text-on-surface-variant mt-1">Vencimiento: <strong className="text-on-surface">{pago.dueDate}</strong> • Importe líquido: <strong className="text-primary">{pago.amount.toLocaleString("es-ES")}€</strong></p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 self-stretch md:self-auto justify-end pl-14 md:pl-0 flex-wrap">
                      <button 
                        onClick={() => handleTogglePagoStatus(pago.id)}
                        className={`text-[10px] uppercase font-extrabold px-3 py-1.5 rounded-lg select-none cursor-pointer ${
                          isPaid ? 'bg-emerald-600 text-white' : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {pago.status}
                      </button>
                      
                      {!isPaid && (
                        <button 
                          onClick={() => alert(`Recordatorio enviado automáticamente por WhatsApp al cliente ${obra.clientName} por importe de ${pago.amount.toLocaleString("es-ES")}€.`)}
                          className="bg-secondary-container hover:brightness-110 text-on-secondary-container px-3.5 py-1.5 rounded-lg text-[10px] font-bold shadow flex items-center gap-1 cursor-pointer"
                        >
                          <Bell className="w-3.5 h-3.5 animate-pulse" />
                          <span>Recordar Pago</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}

              {obra.pagos.length === 0 && (
                <div className="p-12 text-center text-outline">
                  <DollarSign className="w-12 h-12 mx-auto mb-2.5 opacity-40" />
                  <p className="text-sm font-semibold text-on-surface">No hay cobros ni hitos configurados</p>
                  <p className="text-xs text-outline mt-1.5">Presiona "Añadir Hito" para fijar un cobro programado para el cliente.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 8. INCIDENCIAS TAB */}
        {activeTab === "Incidencias" && (
          <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-display font-bold text-lg text-primary">Registro de Incidencias Críticas</h3>
                <p className="text-xs text-on-surface-variant font-medium">Controla problemas estructurales, retrasos de proveedores o roturas imprevistas.</p>
              </div>
              <button 
                onClick={() => onOpenModal("incident")}
                className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl flex items-center gap-1.5 hover:brightness-110"
              >
                <AlertTriangle className="w-4 h-4 text-secondary-container" />
                <span>Reportar Incidencia</span>
              </button>
            </div>

            <div className="space-y-4">
              {obra.incidencias.map((inc) => {
                const isAbierta = inc.status === IncidenciaEstado.ABIERTA;
                const isSolucionada = inc.status === IncidenciaEstado.SOLUCIONADA;
                
                return (
                  <div 
                    key={inc.id}
                    className={`p-5 rounded-2xl border ${
                      isAbierta ? 'border-error/25 bg-error-container/5' : 'border-outline-variant/20 bg-surface-container-low/10'
                    }`}
                  >
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-outline-variant/30 pb-4 mb-4">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`w-2.5 h-2.5 rounded-full ${isAbierta ? 'bg-error animate-pulse' : 'bg-emerald-600'}`}></span>
                          <h4 className="font-display font-extrabold text-base text-on-surface">{inc.title}</h4>
                        </div>
                        <p className="text-xs text-on-surface-variant mt-1">Asignado a: <strong className="text-on-surface">{inc.assignedTo}</strong> • Fase de obras: <strong className="text-primary">{inc.faseName}</strong></p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="bg-red-100 text-red-800 text-[9px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider">Crítica</span>
                        <button 
                          onClick={() => handleToggleIncidenciaStatus(inc.id)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all select-none cursor-pointer ${
                            isAbierta ? 'bg-error text-white animate-pulse' : isSolucionada ? 'bg-blue-600 text-white' : 'bg-surface-container text-outline'
                          }`}
                        >
                          {inc.status}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs text-on-surface-variant font-medium"><strong className="text-on-surface">Detalle del problema:</strong> {inc.description}</p>
                      {inc.correctiveAction && (
                        <div className="p-3 bg-white border border-outline-variant/20 rounded-xl flex items-start gap-2.5 mt-2 text-xs text-on-surface-variant">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <p><strong className="text-on-surface">Plan de acción correctiva aplicado:</strong> {inc.correctiveAction}</p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {obra.incidencias.length === 0 && (
                <div className="p-12 text-center text-outline border border-dashed border-outline-variant rounded-2xl bg-surface-container-low/5">
                  <AlertTriangle className="w-12 h-12 mx-auto mb-2.5 opacity-40 text-emerald-600" />
                  <p className="text-sm font-semibold text-on-surface">¡Todo bajo control! Sin incidencias registradas</p>
                  <p className="text-xs text-outline mt-1.5">No hay alarmas activas reportadas por el encargado de obra ni arquitectos técnicos.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 9. DOCUMENTOS TAB */}
        {activeTab === "Documentos" && (
          <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-display font-bold text-lg text-primary">Repositorio Documental Técnico</h3>
                <p className="text-xs text-on-surface-variant font-medium">Contratos firmados, copias de pólizas, planos en DWG/PDF y licencias gubernamentales.</p>
              </div>
              <button 
                onClick={() => alert("Subir archivo: Elige plano o contrato de tu ordenador.")}
                className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl flex items-center gap-1.5 hover:brightness-110 cursor-pointer"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
                <span>Subir Documento</span>
              </button>
            </div>

            <div className="space-y-3">
              {obra.documentos.map((doc) => (
                <div 
                  key={doc.id}
                  className="p-4 border border-outline-variant/20 hover:border-outline-variant/40 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-surface-container rounded-lg text-primary">
                      <FileText className="w-5 h-5 stroke-[2]" />
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-sm text-on-surface hover:text-primary transition-colors cursor-pointer">{doc.name}</h4>
                      <p className="text-[11px] text-outline mt-0.5">Peso: {doc.size} • Subido por {doc.uploadedBy} el {doc.uploadedAt}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-stretch md:self-auto justify-end pl-12 md:pl-0 flex-wrap">
                    <button 
                      onClick={() => handleToggleDocClientVisibility(doc.id)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-extrabold flex items-center gap-1 cursor-pointer transition-all ${
                        doc.visibleToClient ? 'bg-emerald-100 text-emerald-800' : 'bg-surface-container text-outline'
                      }`}
                    >
                      {doc.visibleToClient ? <Globe className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                      <span>{doc.visibleToClient ? "Visible para Cliente" : "Solo Equipo Interno"}</span>
                    </button>
                    <button 
                      onClick={() => alert("Simulando descarga de PDF de alta resolución...")}
                      className="p-1.5 bg-surface-container border border-outline-variant hover:bg-surface-container-low rounded-lg text-primary cursor-pointer text-xs font-bold"
                    >
                      Descargar
                    </button>
                  </div>
                </div>
              ))}

              {obra.documentos.length === 0 && (
                <div className="p-12 text-center text-outline">
                  <FileText className="w-12 h-12 mx-auto mb-2.5 opacity-40" />
                  <p className="text-sm font-semibold text-on-surface">Sin archivos ni documentos registrados</p>
                  <p className="text-xs text-outline mt-1.5">Presiona "Subir Documento" para agregar planos oficiales, presupuestos XLS o licencias municipales.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 10. MENSAJES COLABORATIVO TAB */}
        {activeTab === "Mensajes" && (
          <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex justify-between items-center border-b border-outline-variant/30 pb-4">
              <div>
                <h3 className="font-display font-bold text-lg text-primary">Canal Integrado de Mensajería</h3>
                <p className="text-xs text-on-surface-variant font-medium">Divide de forma segura las conversaciones internas del equipo y las notificaciones para el cliente.</p>
              </div>
              
              {/* Message sub-navigation tabs (Identical UI split) */}
              <div className="bg-surface-container p-0.5 rounded-xl flex border border-outline-variant/20 shrink-0 select-none">
                <button 
                  onClick={() => setChatType("team")}
                  className={`px-4 py-1.5 rounded-lg font-sans font-bold text-[10px] uppercase transition-colors shrink-0 cursor-pointer ${
                    chatType === "team" ? "bg-primary text-white" : "text-outline hover:text-primary"
                  }`}
                >
                  <Lock className="w-3 h-3 inline-block mr-1" /> Interno Equipo
                </button>
                <button 
                  onClick={() => setChatType("client")}
                  className={`px-4 py-1.5 rounded-lg font-sans font-bold text-[10px] uppercase transition-colors shrink-0 cursor-pointer ${
                    chatType === "client" ? "bg-primary text-white" : "text-outline hover:text-primary"
                  }`}
                >
                  <Globe className="w-3 h-3 inline-block mr-1" /> Canal Cliente
                </button>
              </div>
            </div>

            {/* Chat List Box */}
            <div className="h-[320px] overflow-y-auto space-y-4 p-2 bg-surface-container-low/30 border border-outline-variant/15 rounded-xl">
              {obra.mensajes
                .filter(m => chatType === "team" ? !m.isClientVisible : m.isClientVisible)
                .map((msg) => {
                  const isUserSender = msg.senderName === "Juan Pérez";
                  return (
                    <div 
                      key={msg.id}
                      className={`flex flex-col max-w-[80%] rounded-2xl p-4 shadow-sm ${
                        isUserSender 
                          ? "ml-auto bg-primary text-white rounded-br-none" 
                          : "mr-auto bg-surface-container-low border border-outline-variant/15 text-on-surface rounded-bl-none"
                      }`}
                    >
                      <div className="flex justify-between items-center gap-10 mb-1.5">
                        <span className={`text-[10px] font-extrabold uppercase tracking-wide opacity-80 ${isUserSender ? 'text-white' : 'text-primary'}`}>
                          {msg.senderName} ({msg.senderRole})
                        </span>
                        <span className="text-[9px] opacity-65">{msg.createdAt}</span>
                      </div>
                      <p className="text-xs leading-relaxed">{msg.content}</p>
                    </div>
                  );
                })}
              {obra.mensajes.filter(m => chatType === "team" ? !m.isClientVisible : m.isClientVisible).length === 0 && (
                <div className="p-16 h-full flex items-center justify-center text-center text-outline">
                  <div>
                    <MessageSquare className="w-10 h-10 mx-auto mb-2 opacity-35" />
                    <p className="text-xs font-bold text-on-surface">No hay mensajes en este muro</p>
                    <p className="text-[11px] text-outline mt-1.5 max-w-xs">Introduce un mensaje inferior para iniciar la comunicación en este bloque.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Chat Input form */}
            <form onSubmit={handleSendMessage} className="flex gap-2 bg-transparent">
              <input 
                type="text" 
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder={chatType === "team" ? "Escribe un recordatorio interno para el equipo de obra..." : "Escribe un mensaje de avance oficial para el cliente..."}
                className="flex-1 border border-outline-variant rounded-xl px-4 py-2.5 text-xs outline-none focus:ring-2 focus:ring-primary/20"
              />
              <button 
                type="submit"
                className="bg-primary text-white p-2.5 rounded-xl shadow-lg hover:brightness-110 shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>

    </div>
  );
}
