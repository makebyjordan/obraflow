export enum ObraEstado {
  LEAD = "Lead",
  PRESUPUESTO_PENDIENTE = "Presupuesto pendiente",
  PRESUPUESTO_ENVIADO = "Presupuesto enviado",
  APROBADA = "Aprobada",
  EN_CURSO = "En curso",
  PAUSADA = "Pausada",
  FINALIZADA = "Finalizada",
  CANCELADA = "Cancelada"
}

export enum FaseEstado {
  PENDIENTE = "Pendiente",
  EN_CURSO = "En curso",
  BLOQUEADA = "Bloqueada",
  COMPLETADA = "Completada"
}

export enum TareaEstado {
  PENDIENTE = "Pendiente",
  EN_CURSO = "En curso",
  EN_REVISION = "En revisión",
  BLOQUEADA = "Bloqueada",
  COMPLETADA = "Completada"
}

export enum TareaPrioridad {
  BAJA = "Baja",
  MEDIA = "Media",
  ALTA = "Alta",
  CRITICA = "Crítica"
}

export enum FotoCategoria {
  ANTES = "Antes",
  DURANTE = "Durante",
  DESPUES = "Después",
  INCIDENCIAS = "Incidencias",
  MATERIALES = "Materiales",
  ACABADOS = "Acabados",
  ENTREGA_FINAL = "Entrega final"
}

export enum MaterialEstado {
  PENDIENTE = "Pendiente",
  PEDIDO = "Pedido",
  RECIBIDO = "Recibido",
  INSTALADO = "Instalado"
}

export enum PagoEstado {
  PENDIENTE = "Pendiente",
  SOLICITADO = "Solicitado",
  PAGADO = "Pagado",
  VENCIDO = "Vencido"
}

export enum IncidenciaEstado {
  ABIERTA = "Abierta",
  EN_CURSO = "En curso",
  SOLUCIONADA = "Solucionada",
  CERRADA = "Cerrada"
}

export enum IncidenciaPrioridad {
  BAJA = "Baja",
  MEDIA = "Media",
  ALTA = "Alta",
  CRITICA = "Crítica"
}

export interface Cliente {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  address: string;
  avatarUrl?: string;
  status: "active" | "inactive";
}

export interface Tarea {
  id: string;
  obraId: string;
  title: string;
  description: string;
  faseName: string;
  assignedTo: string;
  assignedAvatar?: string;
  priority: TareaPrioridad;
  status: TareaEstado;
  dueDate: string;
  visibleToClient: boolean;
  commentsCount: number;
}

export interface Fase {
  id: string;
  name: string;
  status: FaseEstado;
  assignedTo: string;
  dueDate: string;
  commentsCount: number;
  progressPercent: number;
}

export interface Foto {
  id: string;
  obraId: string;
  url: string;
  description: string;
  category: FotoCategoria;
  uploadedAt: string;
  uploadedBy: string;
  visibleToClient: boolean;
}

export interface PartidaPresupuesto {
  id: string;
  category: string;
  concept: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Pago {
  id: string;
  obraId: string;
  title: string;
  amount: number;
  dueDate: string;
  status: PagoEstado;
  paidAt?: string;
  documentUrl?: string;
}

export interface Incidencia {
  id: string;
  obraId: string;
  title: string;
  description: string;
  priority: IncidenciaPrioridad;
  status: IncidenciaEstado;
  assignedTo: string;
  photoUrl?: string;
  faseName: string;
  visibleToClient: boolean;
  correctiveAction?: string;
  createdAt: string;
}

export interface Material {
  id: string;
  obraId: string;
  name: string;
  provider: string;
  quantityNeeded: string;
  quantityBought: string;
  estimatedCost: number;
  realCost: number;
  status: MaterialEstado;
  expectedDate: string;
}

export interface Documento {
  id: string;
  obraId: string;
  name: string;
  type: string;
  uploadedAt: string;
  uploadedBy: string;
  size: string;
  visibleToClient: boolean;
  documentUrl: string;
}

export interface Mensaje {
  id: string;
  obraId: string;
  senderName: string;
  senderRole: string;
  senderAvatar?: string;
  content: string;
  createdAt: string;
  isClientVisible: boolean;
  isFromClient?: boolean;
}

export interface EquipoMiembro {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
  phone: string;
  email: string;
}

export interface Obra {
  id: string;
  name: string;
  clientId: string;
  clientName: string;
  address: string;
  status: ObraEstado;
  progressPercent: number;
  startDate: string;
  expectedEndDate: string;
  budgetTotal: number;
  amountCollected: number;
  managerName: string;
  managerAvatar?: string;
  imageUrl?: string;
  alerts?: string[];
  fases: Fase[];
  tareas: Tarea[];
  fotos: Foto[];
  presupuesto: PartidaPresupuesto[];
  materiales: Material[];
  pagos: Pago[];
  incidencias: Incidencia[];
  documentos: Documento[];
  mensajes: Mensaje[];
  token: string; // Token for public client view
}

export interface ActividadReciente {
  id: string;
  user: string;
  action: string;
  target: string;
  timeAgo: string;
  type: "photo" | "approval" | "incident" | "client" | "comment" | "task";
  meta?: any;
}

export interface NextVisit {
  date: string;
  month: string;
  title: string;
  location: string;
  time: string;
  attendees: string;
}
