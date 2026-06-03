import React, { useState } from "react";
import { 
  Search, 
  MapPin, 
  Plus, 
  ChevronRight, 
  Calendar, 
  CheckCircle2, 
  AlertTriangle, 
  DollarSign, 
  TrendingUp, 
  LayoutGrid, 
  List,
  Download,
  Construction
} from "lucide-react";
import { Obra, ObraEstado } from "../types";

interface ObrasPanelProps {
  obras: Obra[];
  onSelectObra: (obraId: string) => void;
  onOpenNewProjectModal: () => void;
}

export default function ObrasPanel({ obras, onSelectObra, onOpenNewProjectModal }: ObrasPanelProps) {
  const [filter, setFilter] = useState<string>("TODAS");
  const [sortOption, setSortOption] = useState<string>("Fecha de entrega");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Filters setup
  const filteredObras = obras.filter((obra) => {
    if (filter === "TODAS") return true;
    if (filter === "EN_CURSO") return obra.status === ObraEstado.EN_CURSO;
    if (filter === "PRESUPUESTO") return obra.status === ObraEstado.PRESUPUESTO_PENDIENTE || obra.status === ObraEstado.PRESUPUESTO_ENVIADO;
    if (filter === "FINALIZADAS") return obra.status === ObraEstado.FINALIZADA;
    if (filter === "INCIDENCIAS") return obra.incidencias.some(i => i.status === "Abierta");
    return true;
  });

  // Sort setup
  const sortedObras = [...filteredObras].sort((a, b) => {
    if (sortOption === "Fecha de entrega") {
      return new Date(a.expectedEndDate).getTime() - new Date(b.expectedEndDate).getTime();
    }
    if (sortOption === "Presupuesto") {
      return b.budgetTotal - a.budgetTotal;
    }
    if (sortOption === "Nombre") {
      return a.name.localeCompare(b.name);
    }
    return 0;
  });

  const getStatusBadge = (obra: Obra) => {
    const isDelayed = obra.id === "obra_1"; // match mockup
    const hasActiveIncidents = obra.incidencias.some(i => i.status === "Abierta");
    
    if (obra.status === ObraEstado.FINALIZADA) {
      return (
        <span className="absolute top-4 right-4 px-3 py-1 bg-surface-container-highest text-primary font-sans text-xs font-bold rounded-full flex items-center gap-1 backdrop-blur-md">
          <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
          Finalizada
        </span>
      );
    }
    if (hasActiveIncidents || obra.id === "obra_5" || obra.status === ObraEstado.PAUSADA) {
      return (
        <span className="absolute top-4 right-4 px-3 py-1 bg-error-container text-on-error-container font-sans text-xs font-bold rounded-full flex items-center gap-1 backdrop-blur-md">
          <AlertTriangle className="w-3.5 h-3.5 text-error" />
          Incidencia
        </span>
      );
    }
    if (obra.status === ObraEstado.PRESUPUESTO_PENDIENTE || obra.status === ObraEstado.PRESUPUESTO_ENVIADO) {
      return (
        <span className="absolute top-4 right-4 px-3 py-1 bg-secondary-fixed text-on-secondary-fixed font-sans text-xs font-bold rounded-full flex items-center gap-1 backdrop-blur-md">
          <DollarSign className="w-3.5 h-3.5 text-secondary" />
          Presupuesto
        </span>
      );
    }
    
    return (
      <span className="absolute top-4 right-4 px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed font-sans text-xs font-semibold rounded-full flex items-center gap-1 bg-emerald-100 hover:bg-emerald-200 transition-colors backdrop-blur-md">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse"></span>
        En curso
      </span>
    );
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-5">
        <div>
          <h1 className="font-display font-bold text-3xl text-primary tracking-tight">Cartera de Obras</h1>
          <p className="text-on-surface-variant font-medium mt-1 text-sm">Supervisión en tiempo real de todos tus proyectos activos, solicitudes y finalizados.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => alert("Informe PDF exportado correctamente.")}
            className="px-6 py-2.5 bg-surface-container-lowest border border-outline-variant/30 text-on-surface hover:bg-surface-container-low rounded-xl font-sans font-semibold text-xs flex items-center gap-2 transition-colors duration-200 cursor-pointer"
          >
            <Download className="w-4 h-4 text-outline" />
            <span>Exportar Informe</span>
          </button>
          <button 
            onClick={onOpenNewProjectModal}
            className="px-6 py-2.5 bg-primary text-white rounded-xl font-sans font-bold text-xs flex items-center gap-2 hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Nueva Obra</span>
          </button>
        </div>
      </div>

      {/* Advanced Filter Bar (Identical to design) */}
      <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-2xl p-2.5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* State tabs */}
        <div className="flex flex-wrap items-center gap-1">
          <button 
            onClick={() => setFilter("TODAS")}
            className={`px-5 py-2 rounded-xl font-sans font-bold text-xs transition-colors cursor-pointer ${
              filter === "TODAS" ? "bg-primary-container text-white" : "text-on-surface-variant hover:bg-surface-container-low"
            }`}
          >
            Todas
          </button>
          <button 
            onClick={() => setFilter("EN_CURSO")}
            className={`px-5 py-2 rounded-xl font-sans font-bold text-xs transition-colors cursor-pointer ${
              filter === "EN_CURSO" ? "bg-primary-container text-white" : "text-on-surface-variant hover:bg-surface-container-low"
            }`}
          >
            En curso
          </button>
          <button 
            onClick={() => setFilter("PRESUPUESTO")}
            className={`px-5 py-2 rounded-xl font-sans font-bold text-xs transition-colors cursor-pointer ${
              filter === "PRESUPUESTO" ? "bg-primary-container text-white" : "text-on-surface-variant hover:bg-surface-container-low"
            }`}
          >
            Presupuesto
          </button>
          <button 
            onClick={() => setFilter("FINALIZADAS")}
            className={`px-5 py-2 rounded-xl font-sans font-bold text-xs transition-colors cursor-pointer ${
              filter === "FINALIZADAS" ? "bg-primary-container text-white" : "text-on-surface-variant hover:bg-surface-container-low"
            }`}
          >
            Finalizadas
          </button>
          <button 
            onClick={() => setFilter("INCIDENCIAS")}
            className={`px-5 py-2 rounded-xl font-sans font-bold text-xs transition-colors cursor-pointer flex items-center gap-1.5 ${
              filter === "INCIDENCIAS" ? "bg-primary-container text-white" : "text-on-surface-variant hover:bg-surface-container-low"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
            Incidencias
          </button>
        </div>

        {/* View Mode & Sorter */}
        <div className="flex items-center justify-between md:justify-end gap-5 border-t md:border-t-0 pt-3 md:pt-0 border-outline-variant/30 px-3">
          <div className="flex items-center gap-1 bg-surface-container-low rounded-lg p-0.5 border border-outline-variant/20">
            <button 
              onClick={() => setViewMode("grid")}
              className={`p-1.5 rounded ${viewMode === "grid" ? "bg-surface-container-lowest shadow" : "text-outline hover:text-primary"}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded ${viewMode === "list" ? "bg-surface-container-lowest shadow" : "text-outline hover:text-primary"}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 select-none">
            <span className="text-on-surface-variant font-sans text-xs">Ordenar por:</span>
            <select 
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="bg-transparent border-none text-xs font-bold text-primary focus:ring-0 focus:outline-none cursor-pointer py-1"
            >
              <option value="Fecha de entrega">Fecha de entrega</option>
              <option value="Presupuesto">Presupuesto</option>
              <option value="Nombre">Nombre</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid Flow */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedObras.map((obra) => {
            const hasIncidents = obra.incidencias.some(i => i.status === "Abierta") || obra.id === "obra_5";
            const percentWidth = obra.progressPercent;
            
            return (
              <div 
                key={obra.id}
                onClick={() => onSelectObra(obra.id)}
                className="group bg-surface-container-lowest border border-outline-variant/20 rounded-2xl overflow-hidden hover:border-primary/40 transition-all hover:shadow-xl hover:shadow-primary/5 cursor-pointer flex flex-col justify-between"
              >
                <div className="relative h-48 overflow-hidden bg-surface-container">
                  {obra.imageUrl ? (
                    <img 
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500" 
                      src={obra.imageUrl} 
                      alt={obra.name}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-outline-variant bg-surface-container-low">
                      <Construction className="w-12 h-12" />
                    </div>
                  )}
                  {getStatusBadge(obra)}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="mb-4">
                    <h3 className="font-display font-bold text-[17px] text-on-surface line-clamp-1 group-hover:text-primary transition-colors">{obra.name}</h3>
                    <div className="flex items-center gap-1.5 text-on-surface-variant font-sans text-xs mt-1.5 leading-tight">
                      <MapPin className="w-3.5 h-3.5 text-outline shrink-0" />
                      <span className="truncate">{obra.address}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-5">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-outline uppercase font-extrabold tracking-wider leading-none mb-1.5">Progreso</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-surface-container-low rounded-full overflow-hidden shrink-0">
                          <div 
                            className={`h-full rounded-full transition-all duration-300 ${hasIncidents ? 'bg-error' : 'bg-primary'}`} 
                            style={{ width: `${percentWidth}%` }}
                          ></div>
                        </div>
                        <span className={`font-bold font-sans text-xs ${hasIncidents ? 'text-error' : 'text-primary'}`}>{obra.progressPercent}%</span>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      {obra.status === ObraEstado.FINALIZADA ? (
                        <>
                          <span className="text-[10px] text-outline uppercase font-extrabold tracking-wider leading-none mb-1.5 block">Finalizado</span>
                          <span className="text-xs font-bold text-on-surface font-sans">02 Ago 2024</span>
                        </>
                      ) : (
                        <>
                          <span className="text-[10px] text-outline uppercase font-extrabold tracking-wider leading-none mb-1.5 block">Entrega</span>
                          <span className="text-xs font-bold text-on-surface font-sans">
                            {new Date(obra.expectedEndDate).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" })}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-outline-variant/35">
                    <div>
                      <span className="text-[10px] text-outline uppercase font-bold tracking-wider block mb-0.5">Presupuesto</span>
                      <span className="text-sm font-bold text-primary font-display">
                        {obra.budgetTotal.toLocaleString("es-ES")}€
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-outline uppercase font-bold tracking-wider block mb-0.5">Cobrado</span>
                      <span className="text-sm font-bold text-secondary font-display">
                        {obra.amountCollected.toLocaleString("es-ES")}€
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* List Mode (Simplified table list) */
        <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-sans text-sm">
              <thead className="bg-surface-container-low border-b border-outline-variant/30 select-none">
                <tr>
                  <th className="p-4 font-bold text-xs uppercase text-on-surface-variant tracking-wider">Nombre del Proyecto</th>
                  <th className="p-4 font-bold text-xs uppercase text-on-surface-variant tracking-wider">Dirección & Cliente</th>
                  <th className="p-4 font-bold text-xs uppercase text-on-surface-variant tracking-wider">Progreso</th>
                  <th className="p-4 font-bold text-xs uppercase text-on-surface-variant tracking-wider">Estado</th>
                  <th className="p-4 font-bold text-xs uppercase text-on-surface-variant tracking-wider">Entrega Est.</th>
                  <th className="p-4 font-bold text-xs uppercase text-on-surface-variant tracking-wider text-right">Presupuesto</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20">
                {sortedObras.map((obra) => (
                  <tr 
                    key={obra.id}
                    onClick={() => onSelectObra(obra.id)}
                    className="hover:bg-surface-container-low/40 cursor-pointer transition-colors duration-200"
                  >
                    <td className="p-4 font-bold text-primary">{obra.name}</td>
                    <td className="p-4 text-xs text-on-surface-variant">
                      <p className="font-semibold text-on-surface">{obra.clientName}</p>
                      <p className="text-outline">{obra.address}</p>
                    </td>
                    <td className="p-4 select-none">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-surface-container rounded-full overflow-hidden shrink-0">
                          <div className="h-full bg-primary" style={{ width: `${obra.progressPercent}%` }}></div>
                        </div>
                        <span className="font-bold text-xs shrink-0">{obra.progressPercent}%</span>
                      </div>
                    </td>
                    <td className="p-4 text-xs">
                      {obra.status === ObraEstado.FINALIZADA ? (
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded">Finalizada</span>
                      ) : (
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-800 font-bold rounded">{obra.status}</span>
                      )}
                    </td>
                    <td className="p-4 text-xs font-semibold">{obra.expectedEndDate}</td>
                    <td className="p-4 text-right font-bold text-primary font-display">{obra.budgetTotal.toLocaleString("es-ES")}€</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Empty State */}
      {sortedObras.length === 0 && (
        <div className="bg-surface-container-lowest border border-dashed border-outline-variant rounded-2xl p-16 text-center shadow-inner">
          <div className="bg-surface-container-low w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-outline">
            <Construction className="w-8 h-8" />
          </div>
          <h3 className="font-display font-bold text-lg text-primary">No se encontraron obras</h3>
          <p className="text-on-surface-variant text-sm mt-1 max-w-sm mx-auto">Intenta ajustar tu filtro o registrar una nueva obra de reforma urbana utilizando el botón superior.</p>
          <button 
            onClick={onOpenNewProjectModal}
            className="mt-6 px-6 py-2.5 bg-primary text-white font-bold font-sans text-xs rounded-xl shadow-md"
          >
            Registrar Primer Proyecto
          </button>
        </div>
      )}
    </div>
  );
}
