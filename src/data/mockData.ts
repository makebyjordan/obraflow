import { 
  Obra, 
  ObraEstado, 
  FaseEstado, 
  TareaEstado, 
  TareaPrioridad, 
  FotoCategoria, 
  MaterialEstado, 
  PagoEstado, 
  IncidenciaEstado, 
  IncidenciaPrioridad,
  Cliente, 
  EquipoMiembro, 
  ActividadReciente, 
  NextVisit 
} from "../types";

export const mockCompany = {
  name: "ObraFlow",
  tagline: "Construction & Renovation Management",
  logoUrl: "data:image/svg+xml;utf8,<svg ...>"
};

export const mockClients: Cliente[] = [
  {
    id: "cli_1",
    name: "Carlos Ruiz",
    email: "carlos.ruiz@gmail.com",
    phone: "+34 611 223 344",
    address: "Paseo de la Castellana 45, Madrid",
    status: "active"
  },
  {
    id: "cli_2",
    name: "Inmobiliaria Sol (Representado por Marta)",
    email: "marta@inmobiliariasol.es",
    company: "Inmobiliaria Sol S.A.",
    phone: "+34 912 345 678",
    address: "Calle Serrano 120, Madrid",
    status: "active"
  },
  {
    id: "cli_3",
    name: "Grupo Restalia",
    email: "obras@restalia.com",
    company: "Grupo Restalia S.L.",
    phone: "+34 913 456 789",
    address: "Avenida de Europa 15, Pozuelo de Alarcón",
    status: "active"
  },
  {
    id: "cli_4",
    name: "Arquitectura Siglo XXI S.L.",
    email: "proyectos@sigloxxi.arch",
    company: "Arquitectura Siglo XXI S.L.",
    phone: "+34 622 998 877",
    address: "Gran Vía 56, Madrid",
    status: "active"
  },
  {
    id: "cli_5",
    name: "Carlos Mendoza",
    email: "carlos.mendoza@mendozastudios.com",
    phone: "+34 688 776 554",
    address: "Carrer de Sarrià 82, Barcelona",
    status: "active"
  }
];

export const mockTeam: EquipoMiembro[] = [
  {
    id: "tm_1",
    name: "Juan Pérez",
    role: "Project Manager",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    phone: "+34 600 111 222",
    email: "juan.perez@obraflow.com"
  },
  {
    id: "tm_2",
    name: "Lucía García",
    role: "Arquitecta / Jefa de Obra",
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    phone: "+34 600 333 444",
    email: "lucia.garcia@obraflow.com"
  },
  {
    id: "tm_3",
    name: "Marc Soto",
    role: "Ingeniero Técnico",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    phone: "+34 600 555 666",
    email: "marc.soto@obraflow.com"
  },
  {
    id: "tm_4",
    name: "Elena Gómez",
    role: "Interiorista",
    avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    phone: "+34 600 777 888",
    email: "elena.gomez@obraflow.com"
  },
  {
    id: "tm_5",
    name: "Roberto Vaca",
    role: "Encargado de Obra",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    phone: "+34 600 999 000",
    email: "roberto.vaca@obraflow.com"
  },
  {
    id: "tm_6",
    name: "Sonia Mestre",
    role: "Seguridad y Salud",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    phone: "+34 600 222 111",
    email: "sonia.mestre@obraflow.com"
  },
  {
    id: "tm_7",
    name: "Elena Rivas",
    role: "Arquitecta Técnica",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    phone: "+34 611 445 566",
    email: "elena.rivas@obraflow.com"
  },
  {
    id: "tm_8",
    name: "Marc Soler",
    role: "Jefe de Grupo",
    avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face",
    phone: "+34 611 667 788",
    email: "marc.soler@obraflow.com"
  }
];

export const mockObras: Obra[] = [
  {
    id: "obra_1",
    name: "Reforma Calle Mayor, 42",
    clientId: "cli_1",
    clientName: "Carlos Ruiz",
    address: "Calle Mayor 42, Madrid Centro",
    status: ObraEstado.EN_CURSO,
    progressPercent: 65,
    startDate: "2026-03-01",
    expectedEndDate: "2026-08-30",
    budgetTotal: 84000,
    amountCollected: 71600,
    managerName: "Lucía García",
    managerAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    imageUrl: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&auto=format&fit=crop&q=80",
    alerts: ["Retraso en entrega de revestimientos cerámicos"],
    fases: [
      { id: "f1_1", name: "Visita y Replanteo", status: FaseEstado.COMPLETADA, assignedTo: "Lucía García", dueDate: "2026-03-05", commentsCount: 2, progressPercent: 100 },
      { id: "f1_2", name: "Demoliciones", status: FaseEstado.COMPLETADA, assignedTo: "Roberto Vaca", dueDate: "2026-03-25", commentsCount: 4, progressPercent: 100 },
      { id: "f1_3", name: "Instalaciones", status: FaseEstado.COMPLETADA, assignedTo: "Marc Soto", dueDate: "2026-04-20", commentsCount: 5, progressPercent: 100 },
      { id: "f1_4", name: "Albañilería y Revestimientos", status: FaseEstado.EN_CURSO, assignedTo: "Elena Gómez", dueDate: "2026-06-15", commentsCount: 8, progressPercent: 60 },
      { id: "f1_5", name: "Limpieza y Entrega", status: FaseEstado.PENDIENTE, assignedTo: "Juan Pérez", dueDate: "2026-08-30", commentsCount: 0, progressPercent: 0 }
    ],
    tareas: [
      { id: "t1_1", obraId: "obra_1", title: "Certificado de demolición municipal", description: "Obtener firma del técnico", faseName: "Demoliciones", assignedTo: "Lucía García", priority: TareaPrioridad.MEDIA, status: TareaEstado.COMPLETADA, dueDate: "2026-03-20", visibleToClient: true, commentsCount: 1 },
      { id: "t1_2", obraId: "obra_1", title: "Instalación de tuberías baño principal", description: "Prueba de presión de cobre aprobada.", faseName: "Instalaciones", assignedTo: "Marc Soto", priority: TareaPrioridad.ALTA, status: TareaEstado.COMPLETADA, dueDate: "2026-04-15", visibleToClient: true, commentsCount: 2 },
      { id: "t1_3", obraId: "obra_1", title: "Pedido de azulejos Porcelanosa", description: "Retrasados en aduana, coordinar con transportista", faseName: "Albañilería y Revestimientos", assignedTo: "Elena Gómez", priority: TareaPrioridad.CRITICA, status: TareaEstado.EN_CURSO, dueDate: "2026-06-04", visibleToClient: true, commentsCount: 4 },
      { id: "t1_4", obraId: "obra_1", title: "Colocación de tarima flotante salón", description: "Material recibido", faseName: "Albañilería y Revestimientos", assignedTo: "Roberto Vaca", priority: TareaPrioridad.MEDIA, status: TareaEstado.PENDIENTE, dueDate: "2026-06-25", visibleToClient: false, commentsCount: 0 }
    ],
    fotos: [
      { id: "ph1_1", obraId: "obra_1", url: "https://images.unsplash.com/photo-1581094288338-2314dddb7eed?w=600&auto=format&fit=crop&q=80", description: "Canalizaciones de fontanería completadas en cocina y baños.", category: FotoCategoria.DURANTE, uploadedAt: "2026-04-18", uploadedBy: "Marc Soto", visibleToClient: true },
      { id: "ph1_2", obraId: "obra_1", url: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&auto=format&fit=crop&q=80", description: "Contenedor de escombros en fachada Calle Mayor.", category: FotoCategoria.ANTES, uploadedAt: "2026-03-10", uploadedBy: "Roberto Vaca", visibleToClient: false }
    ],
    presupuesto: [
      { id: "p1_1", category: "Demoliciones", concept: "Demolición de tabiques e instalaciones obsoletas", quantity: 1, unitPrice: 4200, total: 4200 },
      { id: "p1_2", category: "Fontanería", concept: "Instalación completa de fontanería y saneamiento de cobre", quantity: 1, unitPrice: 7800, total: 7800 },
      { id: "p1_3", category: "Albañilería", concept: "Revestimiento cerámico Porcelanosa y solados", quantity: 85, unitPrice: 45, total: 3825 }
    ],
    materiales: [
      { id: "m1_1", obraId: "obra_1", name: "Azulejo Porcelanosa Carrara", provider: "Porcelanosa", quantityNeeded: "85 m2", quantityBought: "85 m2", estimatedCost: 3500, realCost: 3825, status: MaterialEstado.PEDIDO, expectedDate: "2026-06-08" },
      { id: "m1_2", obraId: "obra_1", name: "Tuberías Cobre 15mm", provider: "Suministros Sanitario S.A.", quantityNeeded: "120 m", quantityBought: "120 m", estimatedCost: 800, realCost: 780, status: MaterialEstado.INSTALADO, expectedDate: "2026-04-05" }
    ],
    pagos: [
      { id: "pay1_1", obraId: "obra_1", title: "Reserva y Replanteo (20%)", amount: 16800, dueDate: "2026-03-01", status: PagoEstado.PAGADO, paidAt: "2026-03-02" },
      { id: "pay1_2", obraId: "obra_1", title: "Hito Demolición y Fontanería (65%)", amount: 54600, dueDate: "2026-04-25", status: PagoEstado.PAGADO, paidAt: "2026-04-26" },
      { id: "pay1_3", obraId: "obra_1", title: "Liquidación final (15%)", amount: 12600, dueDate: "2026-08-30", status: PagoEstado.PENDIENTE }
    ],
    incidencias: [
      { id: "inc1_1", obraId: "obra_1", title: "Retraso suministro cerámica Porcelanosa", description: "La aduana ha retenido el lote por falta de un documento del proveedor.", priority: IncidenciaPrioridad.ALTA, status: IncidenciaEstado.EN_CURSO, assignedTo: "Elena Gómez", createdAt: "2026-06-01", faseName: "Albañilería y Revestimientos", visibleToClient: true, correctiveAction: "Reclamar al proveedor y posponer colación de azulejos a la semana que viene." }
    ],
    documentos: [
      { id: "doc1_1", obraId: "obra_1", name: "Contrato_Firmado.pdf", type: "PDF", uploadedAt: "2026-03-02", uploadedBy: "Juan Pérez", size: "2.4 MB", visibleToClient: true, documentUrl: "#" },
      { id: "doc1_2", obraId: "obra_1", name: "Presupuesto_Aprobado.pdf", type: "PDF", uploadedAt: "2026-03-01", uploadedBy: "Juan Pérez", size: "1.8 MB", visibleToClient: true, documentUrl: "#" }
    ],
    mensajes: [
      { id: "msg1_1", obraId: "obra_1", senderName: "Juan Pérez", senderRole: "Project Manager", content: "Hola Carlos, la fase de fontanería ha quedado lista sin incidencias. Ya estamos preparando los tabiques.", createdAt: "2026-04-22 10:30", isClientVisible: true },
      { id: "msg1_2", obraId: "obra_1", senderName: "Carlos Ruiz", senderRole: "Cliente", content: "Excelente trabajo, gracias por la actualización diaria. ¡Se agradece ver el avance!", createdAt: "2026-04-22 11:15", isClientVisible: true, isFromClient: true }
    ],
    token: "token_carlos_ruiz"
  },
  {
    id: "obra_2",
    name: "Residencial Los Olivos - Fase II",
    clientId: "cli_2",
    clientName: "Inmobiliaria Sol S.A.",
    address: "Calle Los Olivos 15, Pozuelo de Alarcón",
    status: ObraEstado.EN_CURSO,
    progressPercent: 82,
    startDate: "2026-01-10",
    expectedEndDate: "2026-07-15",
    budgetTotal: 185000,
    amountCollected: 160000,
    managerName: "Marc Soto",
    managerAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    imageUrl: "https://images.unsplash.com/photo-1545259741-2ea3ebf63fa3?w=800&auto=format&fit=crop&q=80",
    fases: [
      { id: "f2_1", name: "Cimentación y Estructura", status: FaseEstado.COMPLETADA, assignedTo: "Marc Soto", dueDate: "2026-02-28", commentsCount: 1, progressPercent: 100 },
      { id: "f2_2", name: "Cerramientos exteriores", status: FaseEstado.COMPLETADA, assignedTo: "Roberto Vaca", dueDate: "2026-04-15", commentsCount: 2, progressPercent: 100 },
      { id: "f2_3", name: "Instalaciones Generales", status: FaseEstado.COMPLETADA, assignedTo: "Marc Soto", dueDate: "2026-05-20", commentsCount: 4, progressPercent: 100 },
      { id: "f2_4", name: "Acabados y Carpintería", status: FaseEstado.EN_CURSO, assignedTo: "Elena Gómez", dueDate: "2026-06-30", commentsCount: 7, progressPercent: 45 }
    ],
    tareas: [
      { id: "t2_1", obraId: "obra_2", title: "Certificado de Estructura Aprobado", description: "Firmado por Arquitecto Municipal.", faseName: "Cimentación y Estructura", assignedTo: "Marc Soto", priority: TareaPrioridad.MEDIA, status: TareaEstado.COMPLETADA, dueDate: "2026-02-25", visibleToClient: true, commentsCount: 1 },
      { id: "t2_2", obraId: "obra_2", title: "Montaje de ventanas Climalit", description: "Cristales doble aislamiento térmico acústico", faseName: "Acabados y Carpintería", assignedTo: "Roberto Vaca", priority: TareaPrioridad.ALTA, status: TareaEstado.EN_CURSO, dueDate: "2026-06-15", visibleToClient: true, commentsCount: 0 }
    ],
    fotos: [
      { id: "ph2_1", obraId: "obra_2", url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&auto=format&fit=crop&q=80", description: "Estructura exterior y cerramientos de hormigón vistos.", category: FotoCategoria.DURANTE, uploadedAt: "2026-04-10", uploadedBy: "Marc Soto", visibleToClient: true }
    ],
    presupuesto: [
      { id: "p2_1", category: "Estructura", concept: "Cimentación y colocación de pilares de acero", quantity: 1, unitPrice: 45000, total: 45000 },
      { id: "p2_2", category: "Carpintería", concept: "Ventanas abatibles PVC Climalit con rotura puente térmico", quantity: 14, unitPrice: 1200, total: 16800 }
    ],
    materiales: [],
    pagos: [],
    incidencias: [],
    documentos: [],
    mensajes: [],
    token: "token_los_olivos"
  },
  {
    id: "obra_3",
    name: "Local Comercial Pza. España",
    clientId: "cli_3",
    clientName: "Grupo Restalia",
    address: "Plaza de España 12, Madrid Centro",
    status: ObraEstado.PRESUPUESTO_ENVIADO,
    progressPercent: 0,
    startDate: "2026-07-01",
    expectedEndDate: "2026-10-30",
    budgetTotal: 124500,
    amountCollected: 0,
    managerName: "Juan Pérez",
    managerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    imageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&auto=format&fit=crop&q=80",
    fases: [],
    tareas: [],
    fotos: [],
    presupuesto: [],
    materiales: [],
    pagos: [],
    incidencias: [],
    documentos: [],
    mensajes: [],
    token: "token_pza_espana"
  },
  {
    id: "obra_4",
    name: "Residencia Mirador del Valle",
    clientId: "cli_4",
    clientName: "Arquitectura Siglo XXI S.L.",
    address: "Avenida Mirador del Valle 120, Madrid, España",
    status: ObraEstado.EN_CURSO,
    progressPercent: 65,
    startDate: "2026-03-12",
    expectedEndDate: "2026-10-24",
    budgetTotal: 245800,
    amountCollected: 159200,
    managerName: "Roberto Vaca",
    managerAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80",
    alerts: ["Desviación del presupuesto estimada +2.4%"],
    fases: [
      { id: "f4_1", name: "Demoliciones y Desescombro", status: FaseEstado.COMPLETADA, assignedTo: "Roberto Vaca", dueDate: "2026-04-15", commentsCount: 3, progressPercent: 100 },
      { id: "f4_2", name: "Albañilería y Tabiquería", status: FaseEstado.EN_CURSO, assignedTo: "Elena Gómez", dueDate: "2026-06-30", commentsCount: 5, progressPercent: 65 },
      { id: "f4_3", name: "Fontanería y Climatización", status: FaseEstado.PENDIENTE, assignedTo: "Marc Soto", dueDate: "2026-07-15", commentsCount: 0, progressPercent: 0 }
    ],
    tareas: [
      { id: "t4_1", obraId: "obra_4", title: "Pedido de azulejos Porcelanosa", description: "Revisar stock y color con distribuidor.", faseName: "Albañilería y Tabiquería", assignedTo: "Ana Martínez", priority: TareaPrioridad.CRITICA, status: TareaEstado.PENDIENTE, dueDate: "2026-06-04", visibleToClient: true, commentsCount: 1 },
      { id: "t4_2", obraId: "obra_4", title: "Revisión forjado planta 1", description: "Verificar fisura detectada por el operario.", faseName: "Demoliciones y Desescombro", assignedTo: "Pedro S.", priority: TareaPrioridad.ALTA, status: TareaEstado.COMPLETADA, dueDate: "2026-06-12", visibleToClient: true, commentsCount: 3 },
      { id: "t4_3", obraId: "obra_4", title: "Certificación energética provisional", description: "Subir documentación técnica al portal de industria.", faseName: "Fontanería y Climatización", assignedTo: "Laura Ruiz", priority: TareaPrioridad.MEDIA, status: TareaEstado.BLOQUEADA, dueDate: "2026-06-22", visibleToClient: false, commentsCount: 0 }
    ],
    fotos: [
      { id: "ph4_1", obraId: "obra_4", url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&auto=format&fit=crop&q=80", description: "Estructura vista forjado hormigón planta superior.", category: FotoCategoria.DURANTE, uploadedAt: "2026-05-18", uploadedBy: "Roberto Vaca", visibleToClient: true },
      { id: "ph4_2", obraId: "obra_4", url: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&auto=format&fit=crop&q=80", description: "Palets de cemento recibidos de alta resistencia.", category: FotoCategoria.MATERIALES, uploadedAt: "2026-05-20", uploadedBy: "Sonia Mestre", visibleToClient: true },
      { id: "ph4_3", obraId: "obra_4", url: "https://images.unsplash.com/photo-1581094288338-2314dddb7eed?w=600&auto=format&fit=crop&q=80", description: "Instalación de tuberías de fontanería principales.", category: FotoCategoria.DURANTE, uploadedAt: "2026-05-22", uploadedBy: "Marc Soto", visibleToClient: true },
      { id: "ph4_4", obraId: "obra_4", url: "https://images.unsplash.com/photo-1503174971373-b1f69850bdf4?w=600&auto=format&fit=crop&q=80", description: "Instalación del sistema láser para nivelación de solados.", category: FotoCategoria.DURANTE, uploadedAt: "2026-05-25", uploadedBy: "Roberto Vaca", visibleToClient: true }
    ],
    presupuesto: [
      { id: "p4_1", category: "Demoliciones", concept: "Demolición general de tabiquería interior", quantity: 120, unitPrice: 35, total: 4200 },
      { id: "p4_2", category: "Albañilería", concept: "Reconstrucción y tabiquería de ladrillo hueco acústico", quantity: 240, unitPrice: 48, total: 11520 },
      { id: "p4_3", category: "Fontanería", concept: "Climatización por conductos Mitsubishi e instalación", quantity: 1, unitPrice: 18500, total: 18500 }
    ],
    materiales: [
      { id: "m4_1", obraId: "obra_4", name: "Ladrillo Acústico Gran Formato", provider: "Cerámica Hermanos S.A.", quantityNeeded: "1200 uds", quantityBought: "1200 uds", estimatedCost: 2800, realCost: 2950, status: MaterialEstado.RECIBIDO, expectedDate: "2026-05-15" },
      { id: "m4_2", obraId: "obra_4", name: "Azulejo Porcelánico Gris Claro", provider: "Porcelanosa", quantityNeeded: "240 m2", quantityBought: "240 m2", estimatedCost: 11000, realCost: 11200, status: MaterialEstado.PEDIDO, expectedDate: "2026-06-20" }
    ],
    pagos: [
      { id: "pay4_1", obraId: "obra_4", title: "Reserva del proyecto", amount: 49160, dueDate: "2026-03-12", status: PagoEstado.PAGADO, paidAt: "2026-03-14" },
      { id: "pay4_2", obraId: "obra_4", title: "Hito Albañilería e Instalaciones", amount: 110040, dueDate: "2026-06-15", status: PagoEstado.PAGADO, paidAt: "2026-06-18" },
      { id: "pay4_3", obraId: "obra_4", title: "Entrega y acabados finales", amount: 86600, dueDate: "2026-10-24", status: PagoEstado.PENDIENTE }
    ],
    incidencias: [
      { id: "inc4_1", obraId: "obra_4", title: "Fisura en pilar esquinero", description: "Se detectó una fisura en el revestimiento del pilar estructural.", priority: IncidenciaPrioridad.ALTA, status: IncidenciaEstado.SOLUCIONADA, assignedTo: "Marc Soto", createdAt: "2026-05-20", faseName: "Demoliciones y Desescombro", visibleToClient: true, correctiveAction: "Repicado e inyección de resinas epoxídicas homologadas." }
    ],
    documentos: [
      { id: "doc4_1", obraId: "obra_4", name: "Presupuesto_Detallado_Firmado.pdf", type: "PDF", uploadedAt: "2026-03-12", uploadedBy: "Juan Pérez", size: "3.2 MB", visibleToClient: true, documentUrl: "#" },
      { id: "doc4_2", obraId: "obra_4", name: "Plano_Planta_Baja.pdf", type: "PDF", uploadedAt: "2026-03-15", uploadedBy: "Roberto Vaca", size: "8.5 MB", visibleToClient: true, documentUrl: "#" }
    ],
    mensajes: [
      { id: "msg4_1", obraId: "obra_4", senderName: "Roberto Vaca", senderRole: "Encargado de Obra", content: "Buenas tardes equipo, las pruebas de drenaje en las tuberías del salón se han completado hoy con un resultado óptimo.", createdAt: "2026-05-24 19:15", isClientVisible: true }
    ],
    token: "token_mirador_valle"
  },
  {
    id: "obra_5",
    name: "Loft Industrial Poblenou",
    clientId: "cli_5",
    clientName: "Carlos Mendoza",
    address: "Carrer de Roc Boronat, Barcelona",
    status: ObraEstado.EN_CURSO,
    progressPercent: 42,
    startDate: "2026-04-10",
    expectedEndDate: "2026-11-22",
    budgetTotal: 112500,
    amountCollected: 45000,
    managerName: "Marc Soler",
    managerAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face",
    imageUrl: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&auto=format&fit=crop&q=80",
    fases: [
      { id: "f5_1", name: "Demolición de muros", status: FaseEstado.COMPLETADA, assignedTo: "Marc Soler", dueDate: "2026-04-30", commentsCount: 2, progressPercent: 100 },
      { id: "f5_2", name: "Saneamiento de hormigón", status: FaseEstado.EN_CURSO, assignedTo: "Elena Rivas", dueDate: "2026-06-30", commentsCount: 4, progressPercent: 42 }
    ],
    tareas: [],
    fotos: [
      { id: "ph5_1", obraId: "obra_5", url: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&auto=format&fit=crop&q=80", description: "Bóvedas catalanas y ladrillo visto listos para arenado.", category: FotoCategoria.ANTES, uploadedAt: "2026-04-15", uploadedBy: "Elena Rivas", visibleToClient: true }
    ],
    presupuesto: [],
    materiales: [],
    pagos: [],
    incidencias: [],
    documentos: [],
    mensajes: [],
    token: "token_carlos_mendoza"
  },
  {
    id: "obra_6",
    name: "Villa Unifamiliar Sarrià",
    clientId: "cli_5",
    clientName: "Carlos Mendoza",
    address: "Carrer Major de Sarrià, Barcelona",
    status: ObraEstado.FINALIZADA,
    progressPercent: 100,
    startDate: "2025-09-01",
    expectedEndDate: "2026-05-02",
    budgetTotal: 890000,
    amountCollected: 890000,
    managerName: "Marc Soler",
    managerAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face",
    imageUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&auto=format&fit=crop&q=80",
    fases: [],
    tareas: [],
    fotos: [],
    presupuesto: [],
    materiales: [],
    pagos: [],
    incidencias: [],
    documentos: [],
    mensajes: [],
    token: "token_villa_sarria"
  }
];

export const mockRecentActivity: ActividadReciente[] = [
  {
    id: "act_1",
    user: "Juan Pérez",
    action: "subió 8 fotos en",
    target: "Obra Calle Mayor, 42",
    timeAgo: "Hace 24 minutos",
    type: "photo",
    meta: { count: 8 }
  },
  {
    id: "act_2",
    user: "Inmobiliaria Sol (Representado por Marta)",
    action: "aprobó el presupuesto",
    target: "Baño Principal",
    timeAgo: "Hace 2 horas",
    type: "approval"
  },
  {
    id: "act_3",
    user: "M. Soto",
    action: "reportó una nueva incidencia en",
    target: "Residencial Los Olivos - Fase II",
    timeAgo: "Hoy, 09:15",
    type: "incident"
  },
  {
    id: "act_4",
    user: "Juan Pérez",
    action: "añadió un nuevo cliente al sistema:",
    target: "Grupo Restalia",
    timeAgo: "Ayer, 18:40",
    type: "client"
  }
];

export const mockNextVisit: NextVisit = {
  date: "15",
  month: "OCT",
  title: "Revisión de Estructura",
  location: "Calle Mayor, 42",
  time: "10:30 AM",
  attendees: "Juan, Carlos R., Arquitecto"
};
