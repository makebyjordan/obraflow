import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import DashboardPanel from "./components/DashboardPanel";
import ObrasPanel from "./components/ObrasPanel";
import FichaObraPanel from "./components/FichaObraPanel";
import VistaCliente from "./components/VistaCliente";
import CrearPresupuestoPanel from "./components/CrearPresupuestoPanel";
import { 
  ClientesPanel, 
  PresupuestosPanel, 
  TareasPanel, 
  ConfiguracionPanel 
} from "./components/OtherPanels";
import { 
  NewProjectModal, 
  NewTaskModal, 
  NewIncidentModal, 
  NewPhotoModal, 
  NewPaymentModal 
} from "./components/Modals";

import { 
  mockObras, 
  mockClients, 
  mockRecentActivity, 
  mockNextVisit 
} from "./data/mockData";
import { Obra, Tarea, Foto, Pago, Incidencia, Mensaje } from "./types";

export default function App() {
  const [view, setView] = useState<string>("dashboard");
  const [obrasList, setObrasList] = useState<Obra[]>(mockObras);
  const [activitiesList, setActivitiesList] = useState(mockRecentActivity);
  const [searchText, setSearchText] = useState("");

  // Modals visibility states
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isIncidentModalOpen, setIsIncidentModalOpen] = useState(false);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  // Hash-routing detection on mount
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith("#cliente/")) {
        const token = hash.replace("#cliente/", "");
        setView(`cliente_token_${token}`);
      } else if (hash === "#dashboard") {
        setView("dashboard");
      } else if (hash === "#obras") {
        setView("obras");
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    // Initial check
    handleHashChange();
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const changeView = (newView: string) => {
    setView(newView);
    // Update hash smoothly for realistic browser feel
    if (newView === "dashboard") window.location.hash = "dashboard";
    else if (newView === "obras") window.location.hash = "obras";
    else if (newView.startsWith("cliente_token_")) {
      const token = newView.replace("cliente_token_", "");
      window.location.hash = `cliente/${token}`;
    }
  };

  // Get active obra from view string
  const activeObraId = view.startsWith("obra_detail_") ? view.replace("obra_detail_", "") : null;
  const activeObra = obrasList.find((o) => o.id === activeObraId);

  // Update a single project state
  const handleUpdateObra = (updatedObra: Obra) => {
    setObrasList(prev => prev.map(o => o.id === updatedObra.id ? updatedObra : o));
  };

  // Create Project Callback
  const handleSaveProject = (projData: any) => {
    const newId = "obra_" + (obrasList.length + 1);
    const newObra: Obra = {
      id: newId,
      name: projData.name,
      clientId: "cli_1", // Default to client 1 under simulation
      clientName: projData.clientName,
      address: projData.address || "Dirección no especificada S.N.",
      status: projData.status,
      progressPercent: projData.progressPercent,
      startDate: projData.startDate,
      expectedEndDate: projData.expectedEndDate,
      budgetTotal: projData.budgetTotal,
      amountCollected: projData.amountCollected,
      managerName: projData.managerName,
      managerAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face",
      imageUrl: projData.imageUrl,
      fases: [
        { id: `${newId}_f1`, name: "Visita y Replanteo", status: "Pendiente" as any, assignedTo: projData.managerName, dueDate: projData.startDate, commentsCount: 0, progressPercent: 0 },
        { id: `${newId}_f2`, name: "Albañilería y Revestimientos", status: "Pendiente" as any, assignedTo: projData.managerName, dueDate: projData.expectedEndDate, commentsCount: 0, progressPercent: 0 }
      ],
      tareas: [],
      fotos: [],
      presupuesto: [
        { id: `${newId}_p1`, category: "Construcción", concept: "Partida inicial contratada de reforma general", quantity: 1, unitPrice: projData.budgetTotal, total: projData.budgetTotal }
      ],
      materiales: [],
      pagos: [
        { id: `${newId}_pay1`, obraId: newId, title: "Hito Reserva de Obra", amount: Math.round(projData.budgetTotal * 0.2), dueDate: projData.startDate, status: "Pendiente" as any }
      ],
      incidencias: [],
      documentos: [],
      mensajes: [],
      token: `token_${newId}`,
    };

    setObrasList([newObra, ...obrasList]);
    setIsProjectModalOpen(false);

    // Add activity logger entry
    setActivitiesList([
      {
        id: "act_" + Math.random().toString(36).substr(2, 9),
        user: "Juan Pérez",
        action: "creó el nuevo proyecto de reforma:",
        target: projData.name,
        timeAgo: "Hace unos segundos",
        type: "client"
      },
      ...activitiesList
    ]);
  };

  const handleSaveBudget = (budgetData: any) => {
    const newId = "obra_" + (obrasList.length + 1);
    const newObra: Obra = {
      id: newId,
      name: budgetData.name,
      clientId: budgetData.clientId === "custom" ? "cli_" + (mockClients.length + 1) : budgetData.clientId,
      clientName: budgetData.clientName,
      address: budgetData.address || "Dirección no especificada S.N.",
      status: budgetData.status,
      progressPercent: 0,
      startDate: new Date().toISOString().split("T")[0],
      expectedEndDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      budgetTotal: budgetData.budgetTotal,
      amountCollected: 0,
      managerName: "Juan Pérez",
      managerAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face",
      imageUrl: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&auto=format&fit=crop&q=80",
      fases: [
        { id: `${newId}_f1`, name: "Presupuestación e Ingeniería", status: "Completada" as any, assignedTo: "Juan Pérez", dueDate: new Date().toISOString().split("T")[0], commentsCount: 0, progressPercent: 100 },
        { id: `${newId}_f2`, name: "Visita y Replanteo, Inicio", status: "Pendiente" as any, assignedTo: "Juan Pérez", dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split("T")[0], commentsCount: 0, progressPercent: 0 }
      ],
      tareas: [],
      fotos: [],
      presupuesto: budgetData.presupuesto,
      materiales: [],
      pagos: [
        { id: `${newId}_pay1`, obraId: newId, title: "Hito Reserva de Obra", amount: Math.round(budgetData.budgetTotal * 0.3), dueDate: new Date().toISOString().split("T")[0], status: "Pendiente" as any }
      ],
      incidencias: [],
      documentos: [],
      mensajes: [],
      token: `token_${newId}`,
    };

    setObrasList([newObra, ...obrasList]);
    changeView("presupuestos");

    setActivitiesList([
      {
        id: "act_" + Math.random().toString(36).substr(2, 9),
        user: "Juan Pérez",
        action: "diseñó un nuevo presupuesto de España con IA para:",
        target: budgetData.clientName + " (" + budgetData.name + ")",
        timeAgo: "Hace unos segundos",
        type: "approval"
      },
      ...activitiesList
    ]);
  };

  // Add Item to active obra helpers
  const handleSaveTask = (taskData: any) => {
    if (!activeObra) return;
    const newTask: Tarea = {
      id: "task_" + Math.random().toString(36).substr(2, 9),
      obraId: activeObra.id,
      title: taskData.title,
      description: taskData.description,
      faseName: taskData.faseName,
      assignedTo: taskData.assignedTo,
      priority: taskData.priority,
      status: taskData.status,
      visibleToClient: taskData.visibleToClient,
      dueDate: taskData.dueDate,
      commentsCount: 0
    };

    const updatedObra = {
      ...activeObra,
      tareas: [newTask, ...activeObra.tareas]
    };
    handleUpdateObra(updatedObra);
    setIsTaskModalOpen(false);
  };

  const handleSavePhoto = (photoData: any) => {
    if (!activeObra) return;
    const newPhoto: Foto = {
      id: "photo_" + Math.random().toString(36).substr(2, 9),
      obraId: activeObra.id,
      url: photoData.url,
      description: photoData.description,
      category: photoData.category,
      visibleToClient: photoData.visibleToClient,
      uploadedAt: photoData.uploadedAt,
      uploadedBy: photoData.uploadedBy
    };

    const updatedObra = {
      ...activeObra,
      fotos: [newPhoto, ...activeObra.fotos]
    };
    handleUpdateObra(updatedObra);
    setIsPhotoModalOpen(false);
  };

  const handleSaveIncident = (incData: any) => {
    if (!activeObra) return;
    const newInc: Incidencia = {
      id: "inc_" + Math.random().toString(36).substr(2, 9),
      obraId: activeObra.id,
      title: incData.title,
      description: incData.description,
      priority: incData.priority,
      status: incData.status,
      assignedTo: incData.assignedTo,
      faseName: incData.faseName,
      visibleToClient: incData.visibleToClient,
      correctiveAction: incData.correctiveAction,
      createdAt: incData.createdAt
    };

    const updatedObra = {
      ...activeObra,
      incidencias: [newInc, ...activeObra.incidencias]
    };
    handleUpdateObra(updatedObra);
    setIsIncidentModalOpen(false);
  };

  const handleSavePayment = (payData: any) => {
    if (!activeObra) return;
    const newPay: Pago = {
      id: "pay_" + Math.random().toString(36).substr(2, 9),
      obraId: activeObra.id,
      title: payData.title,
      amount: payData.amount,
      dueDate: payData.dueDate,
      status: payData.status
    };

    const updatedObra = {
      ...activeObra,
      pagos: [newPay, ...activeObra.pagos]
    };
    handleUpdateObra(updatedObra);
    setIsPaymentModalOpen(false);
  };

  // Open appropriate submodal
  const handleOpenActionModal = (modalType: "task" | "photo" | "incident" | "payment") => {
    if (modalType === "task") setIsTaskModalOpen(true);
    if (modalType === "photo") setIsPhotoModalOpen(true);
    if (modalType === "incident") setIsIncidentModalOpen(true);
    if (modalType === "payment") setIsPaymentModalOpen(true);
  };

  // --- CLIENT VIEW INTERCEPTOR ---
  if (view.startsWith("cliente_token_")) {
    const token = view.replace("cliente_token_", "");
    // Find obra associated to client token
    const clientObra = obrasList.find((o) => o.token === token) || obrasList[1]; // fallback Los Olivos
    
    return (
      <VistaCliente 
        obra={clientObra} 
        onSendMessage={(newMsg) => {
          const updatedObra = {
            ...clientObra,
            mensajes: [...clientObra.mensajes, newMsg]
          };
          setObrasList(prev => prev.map(o => o.id === clientObra.id ? updatedObra : o));
        }}
        onBackToApp={() => changeView("dashboard")}
      />
    );
  }

  // Filter list by general search bar
  const filteredObrasForSearchList = obrasList.filter(o => 
    o.name.toLowerCase().includes(searchText.toLowerCase()) || 
    o.clientName.toLowerCase().includes(searchText.toLowerCase()) ||
    o.address.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f9f9ff] flex text-[#101b30]">
      {/* Sidebar Navigation */}
      <Sidebar 
        currentView={view} 
        onViewChange={changeView} 
        onOpenNewProjectModal={() => setIsProjectModalOpen(true)}
      />

      {/* Main Right Area */}
      <div className="flex-1 pl-[280px] flex flex-col min-h-screen">
        
        {/* Header bar */}
        <Header 
          searchText={searchText} 
          onSearchChange={(text) => {
            setSearchText(text);
            if (view !== "obras" && text.trim() !== "") {
              setView("obras"); // switch view to list search automatically for beautiful feedback
            }
          }}
        />

        {/* Content Container */}
        <main className="flex-1 mt-16 p-10 overflow-y-auto">
          {view === "dashboard" && (
            <DashboardPanel 
              obras={obrasList} 
              activities={activitiesList} 
              nextVisit={mockNextVisit}
              onSelectObra={(id) => changeView(`obra_detail_${id}`)}
              onViewChange={changeView}
            />
          )}

          {view === "obras" && (
            <ObrasPanel 
              obras={filteredObrasForSearchList} 
              onSelectObra={(id) => changeView(`obra_detail_${id}`)}
              onOpenNewProjectModal={() => setIsProjectModalOpen(true)}
            />
          )}

          {view.startsWith("obra_detail_") && activeObra && (
            <FichaObraPanel 
              obra={activeObra}
              onBack={() => changeView("obras")}
              onUpdateObra={handleUpdateObra}
              onOpenModal={handleOpenActionModal}
            />
          )}

          {view === "clientes" && (
            <ClientesPanel 
              clientes={mockClients} 
              obras={obrasList}
              onSelectObra={(id) => changeView(`obra_detail_${id}`)}
            />
          )}

          {view === "presupuestos" && (
            <PresupuestosPanel 
              obras={obrasList}
              onSelectObra={(id) => changeView(`obra_detail_${id}`)}
              onCreateBudget={() => changeView("crear_presupuesto")}
            />
          )}

          {view === "crear_presupuesto" && (
            <CrearPresupuestoPanel 
              onBack={() => changeView("presupuestos")}
              onSaveBudget={handleSaveBudget}
            />
          )}

          {view === "tareas" && (
            <TareasPanel 
              obras={obrasList}
              onUpdateObra={handleUpdateObra}
            />
          )}

          {view === "configuracion" && (
            <ConfiguracionPanel />
          )}
        </main>
      </div>

      {/* --- INTEGRATED EDITING MODALS SUITE --- */}
      <NewProjectModal 
        isOpen={isProjectModalOpen} 
        onClose={() => setIsProjectModalOpen(false)} 
        onSave={handleSaveProject} 
      />

      {activeObra && (
        <>
          <NewTaskModal 
            isOpen={isTaskModalOpen} 
            onClose={() => setIsTaskModalOpen(false)} 
            onSave={handleSaveTask} 
          />
          <NewPhotoModal 
            isOpen={isPhotoModalOpen} 
            onClose={() => setIsPhotoModalOpen(false)} 
            onSave={handleSavePhoto} 
          />
          <NewIncidentModal 
            isOpen={isIncidentModalOpen} 
            onClose={() => setIsIncidentModalOpen(false)} 
            onSave={handleSaveIncident} 
          />
          <NewPaymentModal 
            isOpen={isPaymentModalOpen} 
            onClose={() => setIsPaymentModalOpen(false)} 
            onSave={handleSavePayment} 
          />
        </>
      )}
    </div>
  );
}
