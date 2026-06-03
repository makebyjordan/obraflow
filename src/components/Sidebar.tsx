import React from "react";
import { 
  LayoutDashboard, 
  Construction, 
  Users, 
  Receipt, 
  ListTodo, 
  Settings, 
  Plus, 
  HelpCircle, 
  LogOut,
  Sparkles
} from "lucide-react";

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
  onOpenNewProjectModal: () => void;
}

export default function Sidebar({ currentView, onViewChange, onOpenNewProjectModal }: SidebarProps) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "obras", label: "Obras", icon: Construction },
    { id: "clientes", label: "Clientes", icon: Users },
    { id: "presupuestos", label: "Presupuestos", icon: Receipt },
    { id: "tareas", label: "Tareas", icon: ListTodo },
    { id: "configuracion", label: "Configuración", icon: Settings },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-[280px] bg-primary flex flex-col py-6 border-r border-outline-variant/20 z-50 transition-all">
      {/* Brand logo & title */}
      <div className="px-6 mb-8 flex items-center gap-3">
        <div className="w-10 h-10 bg-primary-container rounded-lg border border-on-primary-container/30 flex items-center justify-center text-secondary-container">
          <Construction className="w-6 h-6 stroke-[2.5]" />
        </div>
        <div>
          <h1 className="font-display font-bold text-xl text-on-primary tracking-tight leading-none">ObraFlow</h1>
          <p className="text-xs text-on-primary/60 font-sans tracking-wide mt-1 uppercase">Construction Management</p>
        </div>
      </div>

      {/* Navigation menu */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id || (item.id === "obras" && currentView.startsWith("obra_detail_"));
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-sans font-medium text-sm transition-all duration-200 ${
                isActive
                  ? "bg-primary-container text-white active-sidebar-nav font-semibold shadow-inner"
                  : "text-white/70 hover:text-white hover:bg-primary-container/45"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "text-secondary-container stroke-[2.5]" : "text-white/60"}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Action Button */}
      <div className="px-5 mb-4">
        <button
          onClick={onOpenNewProjectModal}
          className="w-full bg-secondary-container text-on-secondary-container font-sans font-bold py-3.5 px-4 rounded-xl shadow-lg hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Nuevo Proyecto</span>
        </button>
      </div>

      {/* Footer Navigation */}
      <div className="border-t border-white/10 pt-4 px-3 space-y-1">
        <button
          onClick={() => onViewChange("cliente_token_mirador_valle")}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg font-sans text-xs font-semibold text-secondary-container bg-secondary-container/10 hover:bg-secondary-container/20 transition-all border border-secondary-container/20 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>Vista Cliente Simulado</span>
        </button>
        
        <button
          onClick={() => alert("Ayuda y manual del producto ObraFlow")}
          className="w-full flex items-center gap-3 px-4 py-2 text-white/50 hover:text-white transition-colors font-sans text-xs text-left"
        >
          <HelpCircle className="w-4 h-4" />
          <span>Ayuda</span>
        </button>
        
        <button
          onClick={() => alert("Sesión terminada (Simulado)")}
          className="w-full flex items-center gap-3 px-4 py-2 text-white/50 hover:text-white transition-colors font-sans text-xs text-left"
        >
          <LogOut className="w-4 h-4" />
          <span>Cerrar Sesión</span>
        </button>
      </div>
    </aside>
  );
}
