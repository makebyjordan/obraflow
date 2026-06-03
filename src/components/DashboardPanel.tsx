import React from "react";
import { 
  Construction, 
  Wallet, 
  AlertTriangle, 
  Activity, 
  Clock, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  UserPlus, 
  Camera, 
  TrendingUp,
  FileCheck,
  ChevronRight,
  Users
} from "lucide-react";
import { Obra, ActividadReciente, NextVisit } from "../types";

interface DashboardPanelProps {
  obras: Obra[];
  activities: ActividadReciente[];
  nextVisit: NextVisit;
  onSelectObra: (obraId: string) => void;
  onViewChange: (view: string) => void;
}

export default function DashboardPanel({
  obras,
  activities,
  nextVisit,
  onSelectObra,
  onViewChange
}: DashboardPanelProps) {
  // Calculations based on actual status
  const activeCount = obras.filter(o => o.status !== "Lead" && o.status !== "Cancelada").length;
  const totalPendingIncomes = 12400; // matching mockup
  const urgentTasksCount = obras.flatMap(o => o.tareas).filter(t => t.priority === "Crítica" || t.priority === "Alta").length;
  const criticalIncidentsCount = obras.flatMap(o => o.incidencias).filter(i => i.status === "Abierta").length;
  const budgetCount = obras.filter(o => o.status === "Presupuesto pendiente" || o.status === "Presupuesto enviado").length;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Welcome Title */}
      <section>
        <h2 className="font-display font-bold text-3xl text-primary tracking-tight">Hola, Juan. Aquí tienes el estado de tus obras.</h2>
        <p className="text-on-surface-variant font-medium mt-1.5 text-sm">Hoy es lunes, 14 de Octubre. Tienes {urgentTasksCount} tareas prioritarias esperando tu revisión.</p>
      </section>

      {/* KPI Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5">
        {/* KPI 1 */}
        <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/30 hover:shadow-lg transition-all duration-300">
          <div className="flex justify-between items-start mb-4">
            <span className="text-primary bg-primary/10 p-2 rounded-xl">
              <Construction className="w-5 h-5" />
            </span>
            <span className="text-tertiary-container bg-tertiary-container/10 font-sans text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5">
              +2 <TrendingUp className="w-3.5 h-3.5" />
            </span>
          </div>
          <p className="font-sans text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1">Obras Activas</p>
          <p className="font-display font-bold text-3xl text-primary">{activeCount}</p>
        </div>

        {/* KPI 2 */}
        <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/30 hover:shadow-lg transition-all duration-300">
          <div className="flex justify-between items-start mb-4">
            <span className="text-secondary bg-secondary/10 p-2 rounded-xl">
              <Wallet className="w-5 h-5 text-secondary" />
            </span>
            <span className="text-on-surface-variant font-sans text-xs font-bold flex items-center gap-0.5">
              85% <CheckCircle2 className="w-3.5 h-3.5 text-tertiary-container" />
            </span>
          </div>
          <p className="font-sans text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1">Cobros Pendientes</p>
          <p className="font-display font-bold text-3xl text-primary">12.400€</p>
        </div>

        {/* KPI 3 */}
        <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/30 hover:shadow-lg transition-all duration-300">
          <div className="flex justify-between items-start mb-4">
            <span className="text-error bg-error/10 p-2 rounded-xl">
              <AlertTriangle className="w-5 h-5 text-error" />
            </span>
            <span className="text-error bg-error/10 font-sans text-[10px] font-extrabold px-1.5 py-0.5 rounded uppercase">Alta</span>
          </div>
          <p className="font-sans text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1">Tareas Urgentes</p>
          <p className="font-display font-bold text-3xl text-primary">{urgentTasksCount}</p>
        </div>

        {/* KPI 4 */}
        <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/30 hover:shadow-lg transition-all border-l-4 border-l-error duration-300">
          <div className="flex justify-between items-start mb-4">
            <span className="text-error bg-error/10 p-2 rounded-xl">
              <AlertTriangle className="w-5 h-5 text-error" />
            </span>
          </div>
          <p className="font-sans text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1">Incidencias Críticas</p>
          <p className="font-display font-bold text-3xl text-error">{criticalIncidentsCount}</p>
        </div>

        {/* KPI 5 */}
        <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/30 hover:shadow-lg transition-all duration-300">
          <div className="flex justify-between items-start mb-4">
            <span className="text-tertiary bg-tertiary/10 p-2 rounded-xl">
              <FileCheck className="w-5 h-5" />
            </span>
          </div>
          <p className="font-sans text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-1">Presupuestos</p>
          <p className="font-display font-bold text-3xl text-primary">{budgetCount}</p>
        </div>
      </section>

      {/* Main Grid: left work list & dashboard graphs, right sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left column (col-span-8) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Header */}
          <div className="flex justify-between items-center bg-transparent">
            <h3 className="font-display font-bold text-xl text-primary">Obras que necesitan atención</h3>
            <button 
              onClick={() => onViewChange("obras")}
              className="text-primary font-sans text-sm font-semibold hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span>Ver todas las obras</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Attention Projects List */}
          <div className="space-y-4">
            {obras.slice(0, 3).map((obra) => {
              // Custom look depending on status
              const isDelayed = obra.id === "obra_1"; // Calle Mayor
              const isPending = obra.progressPercent === 0;
              
              return (
                <div 
                  key={obra.id}
                  onClick={() => onSelectObra(obra.id)}
                  className="bg-surface-container-lowest hover:bg-surface-container-low/50 cursor-pointer border border-outline-variant/20 rounded-2xl p-5 hover:shadow-md transition-all group duration-200"
                >
                  <div className="flex items-center gap-5">
                    {/* Thumbnail Image */}
                    <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl bg-surface-container border border-outline-variant/30 flex items-center justify-center">
                      {obra.imageUrl ? (
                        <img 
                          alt={obra.name} 
                          className="h-full w-full object-cover group-hover:scale-105 transition-all duration-300"
                          src={obra.imageUrl} 
                        />
                      ) : (
                        <Construction className="w-8 h-8 text-outline" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-display font-bold text-base text-on-surface group-hover:text-primary transition-colors">{obra.name}</h4>
                          <p className="text-xs text-on-surface-variant font-sans flex items-center gap-1.5 mt-1">
                            <MapPin className="w-3.5 h-3.5 text-secondary" />
                            <span>{obra.address}</span>
                            <span className="text-outline-variant">•</span>
                            <span>Cliente: <strong className="font-bold text-on-surface">{obra.clientName}</strong></span>
                          </p>
                        </div>
                        <div>
                          {isDelayed ? (
                            <span className="bg-error/10 text-error px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">Demorado</span>
                          ) : isPending ? (
                            <span className="bg-secondary-container/20 text-on-secondary-container px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">Pendiente Inicio</span>
                          ) : (
                            <span className="bg-tertiary-container/10 text-on-tertiary-container px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">En Marcha</span>
                          )}
                        </div>
                      </div>

                      {/* Progress and Manager */}
                      <div className="mt-4 flex items-center gap-4">
                        <div className="flex-1 bg-surface-container h-2.5 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-550 ${isDelayed ? 'bg-error' : isPending ? 'bg-outline-variant/50' : 'bg-primary'}`} 
                            style={{ width: `${obra.progressPercent}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-bold font-sans text-primary min-w-[32px]">{obra.progressPercent}%</span>
                        
                        <div className="flex items-center gap-2 pl-4 border-l border-outline-variant/35">
                          {obra.managerAvatar ? (
                            <img alt={obra.managerName} className="w-6 h-6 rounded-full border border-outline-variant/40" src={obra.managerAvatar} />
                          ) : (
                            <span className="w-6 h-6 rounded-full bg-primary-container text-white text-[9px] font-bold flex items-center justify-center">PM</span>
                          )}
                          <span className="text-xs font-medium text-on-surface-variant">{obra.managerName}</span>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Global Analytics Preview (Advanced design, pure SVG responsive details) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            
            {/* Project Progress Chart */}
            <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-2xl p-6 shadow-sm">
              <h4 className="font-display font-bold text-base text-primary mb-4">Avance Global Proyectos</h4>
              <div className="flex items-end justify-between h-40 gap-3 px-2">
                <div className="flex-1 bg-primary/10 rounded-t-lg h-[30%] hover:bg-primary/25 transition-all cursor-pointer relative group">
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] py-1 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">30%</span>
                </div>
                <div className="flex-1 bg-primary/20 rounded-t-lg h-[55%] hover:bg-primary/35 transition-all cursor-pointer relative group">
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] py-1 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">55%</span>
                </div>
                <div className="flex-1 bg-primary/30 rounded-t-lg h-[45%] hover:bg-primary/45 transition-all cursor-pointer relative group">
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] py-1 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">45%</span>
                </div>
                <div className="flex-1 bg-primary/50 text-white rounded-t-lg h-[75%] hover:bg-primary/65 transition-all cursor-pointer relative group">
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] py-1 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">75%</span>
                </div>
                <div className="flex-1 bg-primary/75 rounded-t-lg h-[60%] hover:bg-primary/95 transition-all cursor-pointer relative group">
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] py-1 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">60%</span>
                </div>
                <div className="flex-1 bg-primary rounded-t-lg h-[90%] hover:brightness-110 transition-all cursor-pointer relative group">
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] py-1 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">90%</span>
                </div>
                <div className="flex-1 bg-primary/40 rounded-t-lg h-[40%] hover:bg-primary/55 transition-all cursor-pointer relative group">
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] py-1 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">40%</span>
                </div>
              </div>
              <div className="flex justify-between mt-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest px-2">
                <span>Lun</span><span>Mar</span><span>Mie</span><span>Jue</span><span>Vie</span><span>Sab</span><span>Dom</span>
              </div>
            </div>

            {/* Estimated Revenues */}
            <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h4 className="font-display font-bold text-base text-primary mb-1">Facturación Estimada</h4>
                <p className="font-display font-extrabold text-3xl text-primary">42.850€</p>
              </div>
              
              <div className="space-y-3.5 my-3">
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1 select-none">
                    <span className="text-on-surface-variant font-semibold">Cobrado</span>
                    <span className="font-bold text-primary">30.450€ (71%)</span>
                  </div>
                  <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
                    <div className="bg-tertiary-container h-full rounded-full" style={{ width: "71%" }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1 select-none">
                    <span className="text-on-surface-variant font-semibold">Pendiente</span>
                    <span className="font-bold text-secondary">12.400€ (29%)</span>
                  </div>
                  <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
                    <div className="bg-secondary-container h-full rounded-full animate-pulse" style={{ width: "29%" }}></div>
                  </div>
                </div>
              </div>

              <div className="text-[11px] text-outline leading-snug">
                Datos calculados en base a hitos de reserva y primera certificación de obras.
              </div>
            </div>

          </div>
        </div>

        {/* Right column: activity stream and next visit (col-span-4) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Recent Activity */}
          <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display font-bold text-lg text-primary">Actividad reciente</h3>
              <Activity className="w-5 h-5 text-outline" />
            </div>

            {/* Timeline */}
            <div className="space-y-6 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-px before:bg-outline-variant/40">
              {activities.map((activity) => {
                const isPhoto = activity.type === "photo";
                const isApproval = activity.type === "approval";
                const isIncident = activity.type === "incident";
                
                return (
                  <div key={activity.id} className="relative pl-8">
                    {/* Circle icon */}
                    <div className={`absolute left-0 top-1.5 w-6 h-6 rounded-full border flex items-center justify-center z-10 ${
                      isPhoto 
                        ? "bg-primary-container/10 border-primary-container/30 text-primary-container" 
                        : isApproval 
                        ? "bg-tertiary-container/10 border-tertiary-container/30 text-tertiary" 
                        : isIncident
                        ? "bg-error-container text-on-error-container border-error/20"
                        : "bg-surface-container border-outline-variant text-outline"
                    }`}>
                      {isPhoto && <Camera className="w-3.5 h-3.5" />}
                      {isApproval && <CheckCircle2 className="w-3.5 h-3.5" />}
                      {isIncident && <AlertTriangle className="w-3.5 h-3.5" />}
                      {!isPhoto && !isApproval && !isIncident && <UserPlus className="w-3.5 h-3.5" />}
                    </div>

                    <p className="text-sm text-on-surface leading-snug">
                      <span className="font-bold">{activity.user}</span> {activity.action}{" "}
                      <span className="text-primary font-semibold">{activity.target}</span>
                    </p>
                    <p className="text-[11px] text-outline mt-1 font-sans">{activity.timeAgo}</p>

                    {isPhoto && (
                      <div className="flex gap-1.5 mt-2.5">
                        <img className="w-10 h-10 rounded-lg object-cover border border-outline-variant" src="https://images.unsplash.com/photo-1581094288338-2314dddb7eed?w=100&h=100&fit=crop" />
                        <img className="w-10 h-10 rounded-lg object-cover border border-outline-variant" src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=100&h=100&fit=crop" />
                        <div className="w-10 h-10 rounded-lg bg-surface-container border border-outline-variant text-[10px] font-bold text-outline flex items-center justify-center select-none">+6</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <button 
              onClick={() => alert("Historial completo: Cargando actividades adicionales.")}
              className="w-full mt-6 py-2.5 border border-outline-variant/60 rounded-xl font-sans font-semibold text-xs text-on-surface-variant hover:bg-surface-container-low transition-colors"
            >
              Ver todo el historial
            </button>
          </div>

          {/* Next Visit Card (Match layout exactly) */}
          <div className="bg-primary p-6 rounded-2xl text-white shadow-xl relative overflow-hidden group">
            {/* Glowing effect */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-container/20 rounded-full blur-2xl group-hover:scale-125 transition-all"></div>
            
            <h4 className="font-display font-medium text-sm text-white/80 mb-3 uppercase tracking-wider">Próxima Visita de Obra</h4>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-white/10 p-3 rounded-xl text-center min-w-[54px] border border-white/10">
                <p className="text-[10px] uppercase font-bold text-white/50 tracking-widest">{nextVisit.month}</p>
                <p className="text-2xl font-extrabold leading-none mt-1 text-secondary-container">{nextVisit.date}</p>
              </div>
              <div>
                <p className="font-display font-bold text-lg leading-tight text-white">{nextVisit.title}</p>
                <p className="text-white/60 text-xs mt-1">{nextVisit.location} • {nextVisit.time}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-5 text-sm text-white/80 font-sans">
              <Users className="w-4 h-4 text-secondary-container" />
              <p className="text-xs">{nextVisit.attendees}</p>
            </div>

            <button 
              onClick={() => alert("Preparando el acta de visita y checking de seguridad...")}
              className="w-full bg-secondary-container text-on-secondary-container py-3 rounded-xl font-bold font-sans text-xs transition-all hover:brightness-110 active:scale-[0.98] cursor-pointer"
            >
              Preparar Informe de Visita
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
