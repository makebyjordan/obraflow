import React, { useState } from "react";
import { 
  Users, 
  MapPin, 
  Phone, 
  Mail, 
  Plus, 
  Receipt, 
  CheckCircle2, 
  Briefcase, 
  Sliders, 
  Settings, 
  Search,
  CheckSquare,
  Sparkles,
  Layers,
  ArrowRight
} from "lucide-react";
import { Cliente, Obra, Tarea, TareaEstado, TareaPrioridad } from "../types";

// ==========================================
// 1. CLIENTES PANEL (Users/Clients track)
// ==========================================
interface ClientesPanelProps {
  clientes: Cliente[];
  obras: Obra[];
  onSelectObra: (obraId: string) => void;
}

export function ClientesPanel({ clientes, obras, onSelectObra }: ClientesPanelProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClient, setSelectedClient] = useState<Cliente | null>(null);

  const filtered = clientes.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (c.company && c.company.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h1 className="font-display font-bold text-3xl text-primary tracking-tight">Directorio de Clientes</h1>
        <p className="text-on-surface-variant font-medium mt-1 text-sm">Gestiona la agenda de contactos, emails, cuentas empresariales y las obras asignadas a cada uno.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column - List (col-span-7) */}
        <div className="lg:col-span-7 bg-white border border-outline-variant/20 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 o h-4 text-outline" />
            <input
              type="text"
              placeholder="Buscar por nombre, email o constructora..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-surface-container-low border border-transparent hover:border-outline-variant focus:border-primary/30 rounded-xl font-sans text-sm focus:outline-none"
            />
          </div>

          <div className="space-y-2.5">
            {filtered.map((client) => {
              const matchedObras = obras.filter(o => o.clientId === client.id);
              const isSelected = selectedClient?.id === client.id;
              
              return (
                <div 
                  key={client.id}
                  onClick={() => setSelectedClient(client)}
                  className={`p-4 border rounded-xl cursor-pointer transition-all ${
                    isSelected 
                      ? "border-primary bg-primary/5 shadow-inner" 
                      : "border-outline-variant/15 hover:border-outline-variant hover:bg-surface-container-low/30"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-sans font-bold text-sm text-on-surface">{client.name}</h4>
                      {client.company && (
                        <p className="text-xs text-outline font-semibold mt-0.5">{client.company}</p>
                      )}
                    </div>
                    <span className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                      {matchedObras.length} Proyectos
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-on-surface-variant mt-3.5">
                    <p className="flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-outline" />
                      <span>{client.email}</span>
                    </p>
                    <p className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-outline" />
                      <span>{client.phone}</span>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column - Client Details (col-span-5) */}
        <div className="lg:col-span-5">
          {selectedClient ? (
            <div className="bg-white border border-outline-variant/20 rounded-2xl p-6 shadow-sm space-y-6">
              <div className="border-b border-outline-variant/30 pb-5 text-center">
                <div className="w-16 h-16 bg-primary-container text-white rounded-full flex items-center justify-center font-display font-bold text-xl mx-auto mb-3 border border-on-primary-container/20">
                  {selectedClient.name.charAt(0)}
                </div>
                <h3 className="font-display font-extrabold text-lg text-primary">{selectedClient.name}</h3>
                <p className="text-xs text-outline font-semibold mt-0.5">{selectedClient.company || "Cliente Particular"}</p>
              </div>

              <div className="space-y-4 text-xs text-on-surface-variant">
                <h4 className="font-display font-bold text-sm text-primary uppercase tracking-wider mb-2">Información de Contacto</h4>
                <div className="space-y-3 p-3 bg-surface-container-low rounded-xl">
                  <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-outline" /> <span>{selectedClient.phone}</span></p>
                  <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-outline" /> <span>{selectedClient.email}</span></p>
                  <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-outline" /> <span>{selectedClient.address}</span></p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-display font-bold text-sm text-primary uppercase tracking-wider">Obras Vinculadas</h4>
                <div className="space-y-2">
                  {obras.filter(o => o.clientId === selectedClient.id).map(obra => (
                    <div 
                      key={obra.id}
                      onClick={() => onSelectObra(obra.id)}
                      className="p-3 border border-outline-variant/20 rounded-xl hover:border-primary/30 hover:bg-primary/5 transition-all cursor-pointer flex justify-between items-center"
                    >
                      <div>
                        <p className="text-xs font-bold text-on-surface">{obra.name}</p>
                        <p className="text-[10px] text-outline mt-0.5">Progreso: {obra.progressPercent}% • {obra.status}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-outline" />
                    </div>
                  ))}
                  {obras.filter(o => o.clientId === selectedClient.id).length === 0 && (
                    <p className="text-xs text-outline text-center py-4">No se han registrado obras activas para este cliente.</p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-surface-container-low/10 border border-dashed border-outline-variant/30 rounded-2xl p-16 text-center text-outline">
              <Users className="w-12 h-12 mx-auto mb-2 opacity-35" />
              <p className="text-xs font-bold text-on-surface">Ningún cliente seleccionado</p>
              <p className="text-[11px] mt-1">Haz clic en un cliente de la lista para ver su ficha de contacto completa e historial de obras.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. PRESUPUESTOS PANEL
// ==========================================
interface PresupuestosPanelProps {
  obras: Obra[];
  onSelectObra: (obraId: string) => void;
  onCreateBudget?: () => void;
}

export function PresupuestosPanel({ obras, onSelectObra, onCreateBudget }: PresupuestosPanelProps) {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-display font-bold text-3xl text-primary tracking-tight">Presupuestos y Certificaciones</h1>
          <p className="text-on-surface-variant font-medium mt-1 text-sm">Seguimiento de valoraciones contractuales, presupuestos pendientes de envío, emitidos y validados.</p>
        </div>
        {onCreateBudget && (
          <button
            onClick={onCreateBudget}
            className="flex items-center gap-2 bg-primary hover:brightness-110 text-white font-bold text-xs p-3 px-5 rounded-xl shadow-lg transition-all cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4 text-secondary-container" />
            <span>Hacer Nuevo Presupuesto con IA 🇪🇸</span>
          </button>
        )}
      </div>

      <div className="bg-white border border-outline-variant/20 rounded-2xl p-5 shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-sm">
            <thead className="bg-surface-container-low border-b border-outline-variant/30 text-xs text-on-surface-variant uppercase tracking-wider font-extrabold select-none">
              <tr>
                <th className="p-4">Código Presupuesto</th>
                <th className="p-4">Obra / Proyecto</th>
                <th className="p-4">Cliente de Obra</th>
                <th className="p-4">Estado</th>
                <th className="p-4 text-right">Importe Líquido</th>
                <th className="p-4 text-center">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/15 text-xs text-on-surface-variant">
              {obras.map((obra) => {
                const isApproved = obra.status !== "Presupuesto pendiente" && obra.status !== "Presupuesto enviado";
                return (
                  <tr key={obra.id} className="hover:bg-surface-container-low/20">
                    <td className="p-4 font-bold text-primary uppercase">PR-2024-{obra.id.substr(5)}</td>
                    <td className="p-4 font-semibold text-on-surface">{obra.name}</td>
                    <td className="p-4">{obra.clientName}</td>
                    <td className="p-4">
                      {isApproved ? (
                        <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">Aprobado</span>
                      ) : (
                        <span className="bg-orange-100 text-orange-850 text-[10px] font-bold px-2 py-0.5 rounded uppercase">Pendiente Validación</span>
                      )}
                    </td>
                    <td className="p-4 text-right font-bold text-on-surface">{obra.budgetTotal.toLocaleString("es-ES")}€</td>
                    <td className="p-4 text-center">
                      <button 
                        onClick={() => onSelectObra(obra.id)}
                        className="text-primary text-xs font-bold hover:underline cursor-pointer"
                      >
                        Ver Detalle Partidas
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3. GLOBAL TAREAS PANEL
// ==========================================
interface TareasPanelProps {
  obras: Obra[];
  onUpdateObra: (updatedObra: Obra) => void;
}

export function TareasPanel({ obras, onUpdateObra }: TareasPanelProps) {
  const [activeFilter, setActiveFilter] = useState<"TODAS" | "PENDIENTES" | "COMPLETADAS">("PENDIENTES");
  
  const allTasks = obras.flatMap(o => o.tareas.map(t => ({ ...t, parentObraName: o.name, parentObraId: o.id })));
  
  const filteredTasks = allTasks.filter(t => {
    if (activeFilter === "TODAS") return true;
    if (activeFilter === "PENDIENTES") return t.status !== TareaEstado.COMPLETADA;
    if (activeFilter === "COMPLETADAS") return t.status === TareaEstado.COMPLETADA;
    return true;
  });

  const handleToggleTaskStatusGlobal = (task: Tarea & { parentObraId: string }) => {
    const parentObra = obras.find(o => o.id === task.parentObraId);
    if (!parentObra) return;

    const updatedTareas = parentObra.tareas.map(t => {
      if (t.id === task.id) {
        const nextStatus = t.status === TareaEstado.COMPLETADA ? TareaEstado.PENDIENTE : TareaEstado.COMPLETADA;
        return { ...t, status: nextStatus };
      }
      return t;
    });

    onUpdateObra({
      ...parentObra,
      tareas: updatedTareas
    });
  };

  const getPriorityClass = (priority: TareaPrioridad) => {
    switch (priority) {
      case TareaPrioridad.CRITICA: return "bg-red-100 text-red-800 font-extrabold";
      case TareaPrioridad.ALTA: return "bg-orange-100 text-on-error-container font-bold";
      default: return "bg-blue-50 text-blue-800";
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h1 className="font-display font-bold text-3xl text-primary tracking-tight">Organizador Operativo de Tareas</h1>
        <p className="text-on-surface-variant font-medium mt-1 text-sm">Agenda global unificada para todos los equipos técnicos desplegados en obras activas.</p>
      </div>

      {/* Mini Tabs */}
      <div className="bg-surface-container-low p-1.5 rounded-xl flex border border-outline-variant/30 select-none w-max">
        <button 
          onClick={() => setActiveFilter("PENDIENTES")}
          className={`px-5 py-2 rounded-lg font-sans font-bold text-xs transition-colors cursor-pointer ${
            activeFilter === "PENDIENTES" ? "bg-primary text-white" : "text-outline hover:text-primary"
          }`}
        >
          Pendientes ({allTasks.filter(t => t.status !== TareaEstado.COMPLETADA).length})
        </button>
        <button 
          onClick={() => setActiveFilter("COMPLETADAS")}
          className={`px-5 py-2 rounded-lg font-sans font-bold text-xs transition-colors cursor-pointer ${
            activeFilter === "COMPLETADAS" ? "bg-primary text-white" : "text-outline hover:text-primary"
          }`}
        >
          Completadas ({allTasks.filter(t => t.status === TareaEstado.COMPLETADA).length})
        </button>
        <button 
          onClick={() => setActiveFilter("TODAS")}
          className={`px-5 py-2 rounded-lg font-sans font-bold text-xs transition-colors cursor-pointer ${
            activeFilter === "TODAS" ? "bg-primary text-white" : "text-outline hover:text-primary"
          }`}
        >
          Todas
        </button>
      </div>

      <div className="bg-white border border-outline-variant/20 rounded-2xl p-5 shadow-sm space-y-3">
        {filteredTasks.map((t) => (
          <div 
            key={t.id}
            onClick={() => handleToggleTaskStatusGlobal(t)}
            className="flex items-center justify-between p-4 bg-surface-container-low/10 hover:bg-surface-container-low/40 border border-outline-variant/15 hover:border-outline-variant/40 rounded-xl transition-all cursor-pointer group"
          >
            <div className="flex items-start gap-3.5">
              <input 
                type="checkbox"
                checked={t.status === TareaEstado.COMPLETADA}
                onChange={() => {}} // handled by click parent
                className="w-5 h-5 text-primary border-outline-variant rounded mt-0.5 shrink-0"
              />
              <div>
                <p className={`font-sans font-bold text-sm text-on-surface ${t.status === TareaEstado.COMPLETADA ? 'line-through text-outline' : 'group-hover:text-primary'}`}>
                  {t.title}
                </p>
                <div className="flex flex-wrap items-center gap-1.5 text-xs text-on-surface-variant font-medium mt-1">
                  <span>Obra: <strong className="text-on-surface">{t.parentObraName}</strong></span>
                  <span className="text-outline-variant">•</span>
                  <span>Asignado: <span className="font-semibold">{t.assignedTo}</span></span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${getPriorityClass(t.priority)}`}>
                {t.priority}
              </span>
              <span className="text-xs font-semibold text-primary font-sans shrink-0">{t.dueDate}</span>
            </div>
          </div>
        ))}

        {filteredTasks.length === 0 && (
          <div className="p-12 text-center text-outline">
            <CheckSquare className="w-12 h-12 mx-auto mb-2 opacity-35" />
            <p className="text-xs font-bold text-on-surface">No se encontraron tareas en este bloque</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// 4. CONFIGURACION PANEL
// ==========================================
export function ConfiguracionPanel() {
  const [compName, setCompName] = useState("Construcciones ObraFlow S.L.");
  const [taxId, setTaxId] = useState("B-88223344");
  const [city, setCity] = useState("Madrid, España");
  const [selectedCurrency, setSelectedCurrency] = useState("Euro (€)");

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Configuración administrativa y variables locales del software ObraFlow guardadas.");
  };

  return (
    <div className="space-y-6 max-w-3xl animate-fadeIn">
      <div>
        <h1 className="font-display font-bold text-3xl text-primary tracking-tight">Configuración del SaaS</h1>
        <p className="text-on-surface-variant font-medium mt-1 text-sm">Gestiona la información fiscal de tu constructora, logotipo, preferencias de divisas e integraciones con arquitectos.</p>
      </div>

      <div className="bg-white border border-outline-variant/20 rounded-2xl p-6 shadow-sm">
        <form onSubmit={handleSaveSettings} className="space-y-5">
          <h3 className="font-display font-bold text-base text-primary border-b border-outline-variant/25 pb-3">Información Corporativa</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Razón Social</label>
              <input
                type="text"
                value={compName}
                onChange={(e) => setCompName(e.target.value)}
                className="w-full border border-outline-variant rounded-xl p-2.5 text-xs outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">C.I.F. / N.I.F.</label>
              <input
                type="text"
                value={taxId}
                onChange={(e) => setTaxId(e.target.value)}
                className="w-full border border-outline-variant rounded-xl p-2.5 text-xs outline-none"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Dirección Central / Oficinas</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full border border-outline-variant rounded-xl p-2.5 text-xs outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Moneda del Software</label>
              <select
                value={selectedCurrency}
                onChange={(e) => setSelectedCurrency(e.target.value)}
                className="w-full border border-outline-variant rounded-xl p-2.5 text-xs bg-white outline-none"
              >
                <option value="Euro (€)">Euro (€)</option>
                <option value="Dólar ($)">Dólar ($)</option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-outline-variant/25 flex justify-end">
            <button 
              type="submit"
              className="px-6 py-2.5 bg-primary text-white text-xs font-bold rounded-xl shadow-lg hover:brightness-110"
            >
              Guardar Configuración
            </button>
          </div>
        </form>
      </div>

      {/* Security Check & integrations block */}
      <div className="bg-[#e8edff]/45 border border-[#e8edff] p-5 rounded-2xl">
        <Sparkles className="w-5 h-5 text-primary mb-2" />
        <h4 className="font-display font-extrabold text-sm text-primary">Sincronización Conectada con Cloud Run</h4>
        <p className="text-xs text-on-surface-variant leading-relaxed mt-1">Este entorno de pruebas de Google AI Studio cuenta con compilación automatizada de React 19 y persistencia inteligente en buffer de memoria de sesión local.</p>
      </div>
    </div>
  );
}
