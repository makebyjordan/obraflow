import React from "react";
import { Search, Bell, MessageSquare, HelpCircle } from "lucide-react";

interface HeaderProps {
  searchText: string;
  onSearchChange: (text: string) => void;
  userRole?: string;
  userName?: string;
  userAvatar?: string;
}

export default function Header({
  searchText,
  onSearchChange,
  userRole = "Project Manager",
  userName = "Juan Pérez",
  userAvatar = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
}: HeaderProps) {
  return (
    <header className="fixed top-0 right-0 left-[280px] h-16 bg-surface-container-lowest border-b border-outline-variant/30 flex justify-between items-center px-10 z-40 shadow-sm">
      {/* Search Bar */}
      <div className="flex items-center flex-1 max-w-xl">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 o h-4 text-outline" />
          <input
            type="text"
            value={searchText}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-surface-container-low border border-transparent hover:border-outline-variant focus:border-primary/30 rounded-full font-sans text-sm focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all text-on-surface placeholder:text-outline"
            placeholder="Buscar proyectos, clientes, facturas o tareas..."
          />
        </div>
      </div>

      {/* Utilities and Profile */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => alert("Notificaciones: Tienes 5 tareas críticas listas para revisar.")}
            className="text-on-surface-variant hover:bg-surface-container-low p-2 rounded-full cursor-pointer transition-colors relative"
          >
            <Bell className="w-5 h-5 text-outline" />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-error rounded-full border-2 border-surface-container-lowest"></span>
          </button>
          
          <button 
            onClick={() => alert("Mensajes: Sin novedades hoy.")}
            className="text-on-surface-variant hover:bg-surface-container-low p-2 rounded-full cursor-pointer transition-colors"
          >
            <MessageSquare className="w-5 h-5 text-outline" />
          </button>
          
          <button 
            onClick={() => alert("Ayuda rápida: Visita la sección help.obraflow.com")}
            className="text-on-surface-variant hover:bg-surface-container-low p-2 rounded-full cursor-pointer transition-colors"
          >
            <HelpCircle className="w-5 h-5 text-outline" />
          </button>
        </div>

        <div className="h-8 w-px bg-outline-variant/50"></div>

        {/* User Profile */}
        <div className="flex items-center gap-3 select-none">
          <div className="text-right hidden sm:block">
            <p className="font-sans font-bold text-sm text-on-surface leading-tight">{userName}</p>
            <p className="text-[10px] text-outline font-extrabold uppercase tracking-wider mt-0.5">{userRole}</p>
          </div>
          <div className="w-9 h-9 rounded-full overflow-hidden border border-outline-variant/80 hover:border-primary transition-all">
            <img 
              alt="User Headshot" 
              className="w-full h-full object-cover" 
              src={userAvatar} 
            />
          </div>
        </div>
      </div>
    </header>
  );
}
