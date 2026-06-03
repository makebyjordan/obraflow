import React, { useState } from "react";
import { X, Calendar, DollarSign, Upload, AlertTriangle, CheckSquare, Sparkles } from "lucide-react";
import { 
  ObraEstado, 
  TareaPrioridad, 
  TareaEstado, 
  IncidenciaPrioridad, 
  IncidenciaEstado, 
  FotoCategoria,
  PagoEstado 
} from "../types";

// Unified type declarations
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
}

// 1. NEW PROJECT MODAL
export function NewProjectModal({ isOpen, onClose, onSave }: ModalProps) {
  const [name, setName] = useState("");
  const [clientName, setClientName] = useState("");
  const [address, setAddress] = useState("");
  const [budget, setBudget] = useState("120000");
  const [manager, setManager] = useState("Juan Pérez");
  const [startDate, setStartDate] = useState("2026-06-15");
  const [endDate, setEndDate] = useState("2026-12-25");
  const [imageUrl, setImageUrl] = useState("https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&auto=format&fit=crop&q=80");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !clientName) {
      alert("Por favor completa los campos principales.");
      return;
    }
    onSave({
      name,
      clientName,
      address,
      budgetTotal: parseFloat(budget) || 0,
      managerName: manager,
      startDate,
      expectedEndDate: endDate,
      imageUrl,
      status: ObraEstado.EN_CURSO,
      progressPercent: 0,
      amountCollected: 0,
    });
    // Reset
    setName("");
    setClientName("");
  };

  return (
    <div className="fixed inset-0 bg-[#101b30]/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden animate-scaleUp">
        <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-primary text-white">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-secondary-container" />
            <span className="font-display font-bold text-lg">Crear Nueva Obra / Proyecto</span>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white hover:bg-white/10 p-1.5 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Nombre de la Reforma/Obra</label>
              <input
                type="text"
                placeholder="Ej. Reforma Chalet Las Rozas"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-outline-variant rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Nombre del Cliente</label>
              <input
                type="text"
                placeholder="Ej. Sofía Martín"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full border border-outline-variant rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Presupuesto Estimado (€)</label>
              <input
                type="number"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full border border-outline-variant rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Dirección de la Obra</label>
              <input
                type="text"
                value={address}
                placeholder="Ej. Calle de la Princesa 12, Madrid"
                onChange={(e) => setAddress(e.target.value)}
                className="w-full border border-outline-variant rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Responsable Técnico</label>
              <select
                value={manager}
                onChange={(e) => setManager(e.target.value)}
                className="w-full border border-outline-variant rounded-xl p-2.5 bg-white text-sm focus:ring-2 focus:ring-primary/20 outline-none"
              >
                <option value="Juan Pérez">Juan Pérez</option>
                <option value="Lucía García">Lucía García</option>
                <option value="Marc Soto">Marc Soto</option>
                <option value="Elena Rivas">Elena Rivas</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Imagen de Obra (URL)</label>
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full border border-outline-variant rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-primary/10 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Fecha de Inicio</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full border border-outline-variant rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Fecha Estimada de Entrega</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full border border-outline-variant rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>
          </div>
          <div className="pt-4 flex justify-end gap-3 border-t border-outline-variant/60">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 border border-outline-variant rounded-xl text-sm font-semibold hover:bg-surface-container-low"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-primary text-white font-semibold rounded-xl text-sm shadow-md hover:brightness-110"
            >
              Guardar Obra
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// 2. NEW TASK MODAL
export function NewTaskModal({ isOpen, onClose, onSave }: ModalProps & { selectedObra?: any }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [fase, setFase] = useState("Albañilería y Tabiquería");
  const [responsible, setResponsible] = useState("Roberto Vaca");
  const [priority, setPriority] = useState(TareaPrioridad.MEDIA);
  const [visible, setVisible] = useState(true);
  const [dueDate, setDueDate] = useState("2026-06-10");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    onSave({
      title,
      description,
      faseName: fase,
      assignedTo: responsible,
      priority,
      status: TareaEstado.PENDIENTE,
      visibleToClient: visible,
      dueDate,
      commentsCount: 0,
    });
    // Reset
    setTitle("");
    setDescription("");
  };

  return (
    <div className="fixed inset-0 bg-[#101b30]/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
        <div className="p-5 border-b border-outline-variant flex justify-between items-center bg-primary text-white">
          <div className="flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-secondary-container" />
            <span className="font-display font-bold">Añadir Tarea Pendiente</span>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Título de la Tarea</label>
            <input
              type="text"
              placeholder="Ej. Revisar replanteo de enchufes salón"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-outline-variant rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Detalle / Notas de la tarea</label>
            <textarea
              placeholder="Detalles sobre materiales, ubicación, o advertencias..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border border-outline-variant rounded-xl p-2.5 text-sm h-20 outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Asociar a Fase</label>
              <select
                value={fase}
                onChange={(e) => setFase(e.target.value)}
                className="w-full border border-outline-variant rounded-xl p-2.5 bg-white text-sm outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="Demoliciones y Desescombro">Demoliciones y Desescombro</option>
                <option value="Albañilería y Tabiquería">Albañilería y Tabiquería</option>
                <option value="Fontanería y Climatización">Fontanería y Climatización</option>
                <option value="Electricidad y Preinstalación">Electricidad y Preinstalación</option>
                <option value="Limpieza y Acabados">Limpieza y Acabados</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Responsable</label>
              <select
                value={responsible}
                onChange={(e) => setResponsible(e.target.value)}
                className="w-full border border-outline-variant rounded-xl p-2.5 bg-white text-sm outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value="Roberto Vaca">Roberto Vaca (Encargado)</option>
                <option value="Marc Soto">Marc Soto (Ingeniero)</option>
                <option value="Elena Rivas">Elena Rivas (Arquitecta)</option>
                <option value="Sonia Mestre">Sonia Mestre (Seguridad)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Prioridad</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TareaPrioridad)}
                className="w-full border border-outline-variant rounded-xl p-2.5 bg-white text-sm outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value={TareaPrioridad.BAJA}>Baja</option>
                <option value={TareaPrioridad.MEDIA}>Media</option>
                <option value={TareaPrioridad.ALTA}>Alta</option>
                <option value={TareaPrioridad.CRITICA}>Crítica</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Fecha Límite</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full border border-outline-variant rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>
          <div className="flex items-center gap-2 py-1">
            <input
              type="checkbox"
              id="taskClientVisible"
              checked={visible}
              onChange={(e) => setVisible(e.target.checked)}
              className="w-4 h-4 text-primary border-outline-variant focus:ring-0 rounded"
            />
            <label htmlFor="taskClientVisible" className="text-xs text-on-surface-variant font-medium select-none">Visible para el cliente en su panel</label>
          </div>
          <div className="pt-4 flex justify-end gap-3 border-t border-outline-variant/60">
            <button type="button" onClick={onClose} className="px-5 py-2 border border-outline-variant rounded-xl text-sm font-semibold">Cancelar</button>
            <button type="submit" className="px-6 py-2 bg-primary text-white font-semibold rounded-xl text-sm">Guardar Tarea</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// 3. NEW INCIDENT MODAL
export function NewIncidentModal({ isOpen, onClose, onSave }: ModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState(IncidenciaPrioridad.MEDIA);
  const [phase, setPhase] = useState("Albañilería y Tabiquería");
  const [assignedTo, setAssignedTo] = useState("Marc Soto");
  const [corrective, setCorrective] = useState("");
  const [visible, setVisible] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    onSave({
      title,
      description,
      priority,
      status: IncidenciaEstado.ABIERTA,
      assignedTo,
      faseName: phase,
      visibleToClient: visible,
      correctiveAction: corrective,
      createdAt: new Date().toISOString().split('T')[0],
    });
    // Reset
    setTitle("");
    setDescription("");
    setCorrective("");
  };

  return (
    <div className="fixed inset-0 bg-[#101b30]/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
        <div className="p-5 border-b border-outline-variant flex justify-between items-center bg-primary text-white">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-secondary-container" />
            <span className="font-display font-bold">Reportar Incidencia Crítica</span>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Título de la Incidencia</label>
            <input
              type="text"
              placeholder="Ej. Fisura o rotura de tubería de desagüe"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-outline-variant rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Descripción del problema</label>
            <textarea
              placeholder="Explica qué ha sucedido y la gravedad del asunto..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border border-outline-variant rounded-xl p-2.5 text-sm h-16 outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Prioridad</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as IncidenciaPrioridad)}
                className="w-full border border-outline-variant rounded-xl p-2.5 bg-white text-sm outline-none focus:ring-2 focus:ring-primary/20"
              >
                <option value={IncidenciaPrioridad.BAJA}>Baja</option>
                <option value={IncidenciaPrioridad.MEDIA}>Media</option>
                <option value={IncidenciaPrioridad.ALTA}>Alta</option>
                <option value={IncidenciaPrioridad.CRITICA}>Crítica</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Fase Relacionada</label>
              <input
                type="text"
                value={phase}
                onChange={(e) => setPhase(e.target.value)}
                className="w-full border border-outline-variant rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Acción Correctiva Propuesta</label>
              <input
                type="text"
                placeholder="Ej. Reemplazar tramo completo de PVC y volver a probar"
                value={corrective}
                onChange={(e) => setCorrective(e.target.value)}
                className="w-full border border-outline-variant rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>
          <div className="flex items-center gap-2 py-1">
            <input
              type="checkbox"
              id="incClientVisible"
              checked={visible}
              onChange={(e) => setVisible(e.target.checked)}
              className="w-4 h-4 text-primary border-outline-variant focus:ring-0 rounded"
            />
            <label htmlFor="incClientVisible" className="text-xs text-on-surface-variant font-medium select-none">Hacer visible al cliente final</label>
          </div>
          <div className="pt-4 flex justify-end gap-3 border-t border-outline-variant/60">
            <button type="button" onClick={onClose} className="px-5 py-2 border border-outline-variant rounded-xl text-sm font-semibold">Cancelar</button>
            <button type="submit" className="px-6 py-2 bg-primary text-white font-semibold rounded-xl text-sm">Crear Incidencia</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// 4. NEW PHOTO MODAL
export function NewPhotoModal({ isOpen, onClose, onSave }: ModalProps) {
  const [url, setUrl] = useState("https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&auto=format&fit=crop&q=80");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(FotoCategoria.DURANTE);
  const [visible, setVisible] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      url,
      description,
      category,
      visibleToClient: visible,
      uploadedAt: new Date().toISOString().split('T')[0],
      uploadedBy: "Juan Pérez",
    });
    // Reset
    setDescription("");
  };

  return (
    <div className="fixed inset-0 bg-[#101b30]/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
        <div className="p-5 border-b border-outline-variant flex justify-between items-center bg-primary text-white">
          <div className="flex items-center gap-2">
            <Upload className="w-5 h-5 text-secondary-container" />
            <span className="font-display font-bold">Subir Foto de Avance</span>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">URL de la Imagen</label>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full border border-outline-variant rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Comentario / Nota de la foto</label>
            <input
              type="text"
              placeholder="Ej. Tuberías hidráulicas aisladas en tabique"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border border-outline-variant rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Categoría</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as FotoCategoria)}
              className="w-full border border-outline-variant rounded-xl p-2.5 bg-white text-sm outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value={FotoCategoria.ANTES}>Antes</option>
              <option value={FotoCategoria.DURANTE}>Durante</option>
              <option value={FotoCategoria.DESPUES}>Después</option>
              <option value={FotoCategoria.MATERIALES}>Materiales</option>
              <option value={FotoCategoria.INCIDENCIAS}>Incidencias</option>
              <option value={FotoCategoria.ACABADOS}>Acabados</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="photoClientVisible"
              checked={visible}
              onChange={(e) => setVisible(e.target.checked)}
              className="w-4 h-4 text-primary border-outline-variant focus:ring-0 rounded"
            />
            <label htmlFor="photoClientVisible" className="text-xs text-on-surface-variant font-medium select-none">Hacer visible en la galería del cliente</label>
          </div>
          <div className="pt-4 flex justify-end gap-3 border-t border-outline-variant/60">
            <button type="button" onClick={onClose} className="px-5 py-2 border border-outline-variant rounded-xl text-sm font-semibold">Cancelar</button>
            <button type="submit" className="px-6 py-2 bg-primary text-white font-semibold rounded-xl text-sm">Subir Foto</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// 5. NEW PAYMENT MODAL
export function NewPaymentModal({ isOpen, onClose, onSave }: ModalProps) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [dueDate, setDueDate] = useState("2026-07-15");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount) return;
    onSave({
      title,
      amount: parseFloat(amount) || 0,
      dueDate,
      status: PagoEstado.PENDIENTE,
    });
    // Reset
    setTitle("");
    setAmount("");
  };

  return (
    <div className="fixed inset-0 bg-[#101b30]/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
        <div className="p-5 border-b border-outline-variant flex justify-between items-center bg-primary text-white">
          <div className="flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-secondary-container" />
            <span className="font-display font-bold">Añadir Hito de Pago / Extra</span>
          </div>
          <button onClick={onClose} className="text-white/80 hover:text-white p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Concepto o Hito</label>
            <input
              type="text"
              placeholder="Ej. Tercera certificación albañilería / Extra de grifería"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-outline-variant rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Importe del Pago (€)</label>
            <input
              type="number"
              placeholder="Ej. 12450"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full border border-outline-variant rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1">Fecha de Vencimiento</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-full border border-outline-variant rounded-xl p-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/20"
              required
            />
          </div>
          <div className="pt-4 flex justify-end gap-3 border-t border-outline-variant/60">
            <button type="button" onClick={onClose} className="px-5 py-2 border border-outline-variant rounded-xl text-sm font-semibold">Cancelar</button>
            <button type="submit" className="px-6 py-2 bg-primary text-white font-semibold rounded-xl text-sm">Añadir Pago</button>
          </div>
        </form>
      </div>
    </div>
  );
}
