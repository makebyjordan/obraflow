import React, { useState, useEffect } from "react";
import { 
  ArrowLeft, 
  Sparkles, 
  Plus, 
  Trash2, 
  Search, 
  Save, 
  Check, 
  Globe, 
  HelpCircle, 
  ExternalLink,
  Loader2,
  FileText,
  DollarSign,
  AlertCircle
} from "lucide-react";
import { ObraEstado, PartidaPresupuesto, Cliente } from "../types";
import { mockClients } from "../data/mockData";

// Construction categories for drop-down suggestions
const CATEGORY_CHIPS = [
  "Demoliciones",
  "Albañilería y Tabiquería",
  "Revestimientos y Solados",
  "Fontanería",
  "Electricidad",
  "Pintura y Acabados",
  "Carpintería",
  "Climatización",
  "Limpieza"
];

// Search suggestion quick chips for Spain prices
const SUGGESTIONS = [
  { label: "Mando obra pintor m²", query: "coste mano de obra pintor m2 en españa" },
  { label: "Pladur m² instalado", query: "precio m2 tabique de pladur montado españa" },
  { label: "Retirada escombros m³", query: "tarifa metro cubico desescombro contenedor españa" },
  { label: "Alicatado baño m²", query: "mano de obra m2 alicatado azulejos baño españa" },
  { label: "Tarima AC5 m²", query: "precio m2 tarima flotante ac5 puesta en españa" },
  { label: "Punto de luz completo", query: "coste medio instalar punto de luz en reformas españa" },
  { label: "Derribo de tabique m²", query: "demolicion de tabique de ladrillo m2 precio españa" },
  { label: "Aislamiento lana roca", query: "aislamiento m2 lana de roca colocado españa" }
];

interface CrearPresupuestoPanelProps {
  onBack: () => void;
  onSaveBudget: (budgetData: {
    name: string;
    clientName: string;
    clientId: string;
    address: string;
    budgetTotal: number;
    status: ObraEstado;
    presupuesto: PartidaPresupuesto[];
  }) => void;
}

export default function CrearPresupuestoPanel({ onBack, onSaveBudget }: CrearPresupuestoPanelProps) {
  // General details
  const [selectedClientId, setSelectedClientId] = useState<string>("cli_1");
  const [customClientName, setCustomClientName] = useState("");
  const [projectName, setProjectName] = useState("Reforma Integral de Cocina y Baño");
  const [address, setAddress] = useState("Calle Serrano 45, Madrid");
  const [budgetStatus, setBudgetStatus] = useState<ObraEstado>(ObraEstado.PRESUPUESTO_PENDIENTE);
  
  // Spreadsheet Line Items
  const [partidas, setPartidas] = useState<PartidaPresupuesto[]>([
    {
      id: "p_init_1",
      category: "Demoliciones",
      concept: "Demolición de alicatados, sanitarios, falso techo y retirada de escombros a vertedero homologado",
      quantity: 1,
      unitPrice: 1650,
      total: 1650
    },
    {
      id: "p_init_2",
      category: "Albañilería y Tabiquería",
      concept: "Enlucido de paredes de yeso para preparación, alisado m2",
      quantity: 45,
      unitPrice: 18,
      total: 810
    }
  ]);

  // IVA tax configuration
  const [taxRate, setTaxRate] = useState<number>(0.10); // 10% reduced for domestic reforms

  // Selected row index for AI price applying
  const [selectedRowId, setSelectedRowId] = useState<string | null>(partidas[0]?.id || null);

  // Search pricing IA states
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState<string | null>(null);
  const [sources, setSources] = useState<{ title: string; uri: string }[]>([]);
  const [loadingStep, setLoadingStep] = useState(0);

  // Loading indicator step rotators
  useEffect(() => {
    let interval: any;
    if (isSearching) {
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % 4);
      }, 1500);
    } else {
      setLoadingStep(0);
    }
    return () => clearInterval(interval);
  }, [isSearching]);

  const loadingSteps = [
    "Estableciendo conexión encriptada...",
    "Buscando tarifas oficiales y foros en España...",
    "Contrastando costes medios (Leroy Merlin, Obramat, colegios técnicos)...",
    "Calculando costes aproximados de mano de obra y materiales..."
  ];

  // Resolve client name
  const getClientInfo = () => {
    if (selectedClientId === "custom") {
      return { name: customClientName || "Cliente Particular Nuevo", address: address };
    }
    const cli = mockClients.find(c => c.id === selectedClientId);
    return cli ? { name: cli.name, address: cli.address } : { name: "", address: "" };
  };

  useEffect(() => {
    if (selectedClientId !== "custom") {
      const cli = mockClients.find(c => c.id === selectedClientId);
      if (cli) {
        setAddress(cli.address);
      }
    } else {
      setAddress("");
    }
  }, [selectedClientId]);

  // Math Calculations
  const subtotalNeto = partidas.reduce((sum, item) => sum + (item.total || 0), 0);
  const ivaCalculado = subtotalNeto * taxRate;
  const totalPresupuesto = subtotalNeto + ivaCalculado;

  // Add line item
  const handleAddPartida = () => {
    const newId = "p_" + Math.random().toString(36).substr(2, 9);
    const newPartida: PartidaPresupuesto = {
      id: newId,
      category: "Revestimientos y Solados",
      concept: "Suministro e instalación de azulejos cerámicos sanitarios",
      quantity: 1,
      unitPrice: 0,
      total: 0
    };
    setPartidas([...partidas, newPartida]);
    setSelectedRowId(newId);
  };

  // Delete line item
  const handleDeletePartida = (id: string) => {
    const updated = partidas.filter(p => p.id !== id);
    setPartidas(updated);
    if (selectedRowId === id) {
      setSelectedRowId(updated[0]?.id || null);
    }
  };

  // Update cell
  const handleUpdateCell = (id: string, field: keyof PartidaPresupuesto, value: any) => {
    const updated = partidas.map((p) => {
      if (p.id === id) {
        const item = { ...p, [field]: value };
        if (field === "quantity" || field === "unitPrice") {
          const qty = field === "quantity" ? Number(value) : Number(p.quantity);
          const price = field === "unitPrice" ? Number(value) : Number(p.unitPrice);
          item.total = qty * price;
        }
        return item;
      }
      return p;
    });
    setPartidas(updated);
  };

  // Call server for Spain prices
  const handleSearchPrices = async (queryText: string) => {
    const textToSearch = queryText || searchQuery;
    if (!textToSearch.trim()) {
      alert("Por favor escribe qué partida necesitas buscar.");
      return;
    }
    setSearchQuery(textToSearch);
    setIsSearching(true);
    setSearchResult(null);
    setSources([]);

    try {
      const response = await fetch("/api/prices/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: textToSearch })
      });
      const data = await response.json();
      if (data.success) {
        setSearchResult(data.text);
        setSources(data.sources || []);
      } else {
        setSearchResult(`Error: ${data.error || "No se han obtenido resultados."}`);
      }
    } catch (err: any) {
      setSearchResult(`Error al consultar los precios: ${err.message || err}`);
    } finally {
      setIsSearching(false);
    }
  };

  // Apply suggested price to selected cell
  const handleApplyPriceToSelectedRow = (price: number) => {
    if (!selectedRowId) {
      alert("Por favor selecciona primero una fila de la tabla (haciendo clic en ella) para aplicarle el precio.");
      return;
    }
    handleUpdateCell(selectedRowId, "unitPrice", price);
  };

  // Add search price item directly as a new row
  const handleInsertPriceAsNewRow = (price: number, conceptoSnippet: string) => {
    const newId = "p_" + Math.random().toString(36).substr(2, 9);
    const newPartida: PartidaPresupuesto = {
      id: newId,
      category: "Mano de Obra / Material",
      concept: conceptoSnippet || `Presupuesto estimado de: ${searchQuery}`,
      quantity: 1,
      unitPrice: price,
      total: price
    };
    setPartidas([...partidas, newPartida]);
    setSelectedRowId(newId);
  };

  // Save budget handler
  const handleSave = () => {
    const client = getClientInfo();
    if (!projectName.trim() || !client.name.trim()) {
      alert("Por favor rellena el nombre de la obra y la ficha del cliente.");
      return;
    }
    if (partidas.length === 0) {
      alert("El presupuesto debe tener al menos una partida de cobro.");
      return;
    }

    onSaveBudget({
      name: projectName,
      clientName: client.name,
      clientId: selectedClientId,
      address: address,
      budgetTotal: totalPresupuesto,
      status: budgetStatus,
      presupuesto: partidas
    });
  };

  // Simple formatting helper for markdown view inside search results
  const renderFormattedText = (text: string) => {
    if (!text) return null;
    const lines = text.split("\n");
    return lines.map((line, idx) => {
      if (line.startsWith("### ")) {
        return <h4 key={idx} className="font-display font-bold text-xs text-primary mt-3.5 mb-1 flex items-center gap-1.5 uppercase tracking-wider">{line.replace("### ", "")}</h4>;
      }
      if (line.startsWith("## ")) {
        return <h3 key={idx} className="font-display font-extrabold text-sm text-primary mt-5 mb-2 border-b border-outline-variant/30 pb-0.5 flex items-center gap-1.5">{line.replace("## ", "")}</h3>;
      }
      if (line.startsWith("# ")) {
        return <h2 key={idx} className="font-display font-black text-base text-primary mt-5 mb-2.5">{line.replace("# ", "")}</h2>;
      }
      
      const isBullet = line.trim().startsWith("* ") || line.trim().startsWith("- ");
      const isNumbered = /^\d+\.\s/.test(line.trim());
      
      let processedLine = line;
      if (isBullet) {
        processedLine = processedLine.trim().substring(2);
      } else if (isNumbered) {
        processedLine = processedLine.trim().replace(/^\d+\.\s/, "");
      }
      
      const parts = [];
      let currentText = processedLine;
      let boldIndex = currentText.indexOf("**");
      
      while (boldIndex !== -1) {
        if (boldIndex > 0) {
          parts.push({ text: currentText.substring(0, boldIndex), isBold: false });
        }
        const nextBoldIndex = currentText.indexOf("**", boldIndex + 2);
        if (nextBoldIndex !== -1) {
          parts.push({ text: currentText.substring(boldIndex + 2, nextBoldIndex), isBold: true });
          currentText = currentText.substring(nextBoldIndex + 2);
        } else {
          parts.push({ text: currentText.substring(boldIndex), isBold: false });
          currentText = "";
        }
        boldIndex = currentText.indexOf("**");
      }
      if (currentText) {
        parts.push({ text: currentText, isBold: false });
      }
      
      const renderedLine = (
        <span>
          {parts.map((p, pidx) => p.isBold ? (
            <strong key={pidx} className="text-primary font-bold bg-primary/5 px-1 py-0.5 rounded-md inline-block my-0.5">
              {p.text}
            </strong>
          ) : p.text)}
        </span>
      );
      
      if (isBullet) {
        return (
          <li key={idx} className="ml-5 list-disc text-xs text-on-surface-variant leading-relaxed my-1.5">
            {renderedLine}
          </li>
        );
      }
      if (isNumbered) {
        return (
          <li key={idx} className="ml-5 list-decimal text-xs text-on-surface-variant leading-relaxed my-1.5">
            {renderedLine}
          </li>
        );
      }
      
      return line.trim() ? (
        <p key={idx} className="text-xs text-on-surface-variant leading-relaxed my-1.5">{renderedLine}</p>
      ) : (
        <div key={idx} className="h-1.5"></div>
      );
    });
  };

  // Helper to extract first prices in € from markdown
  const extractPricesFromOutput = (text: string) => {
    if (!text) return [];
    // Match values with € or EUR, e.g. 1.250€, 35 €, 20,50€, 150-300
    const regex = /(\d+[\d\s.,]*)\s*(?:€|euros|EUR)/gi;
    const matches = [];
    let match;
    while ((match = regex.exec(text)) !== null) {
      const cleanNum = match[1].replace(/\./g, "").replace(/,/g, ".").trim();
      const parsed = parseFloat(cleanNum);
      if (!isNaN(parsed) && parsed > 0 && parsed < 100000 && !matches.includes(parsed)) {
        matches.push(parsed);
      }
    }
    // Limit to top 4 distinct prices
    return matches.sort((a,b) => a-b).slice(0, 4);
  };

  const detectedPrices = extractPricesFromOutput(searchResult || "");

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header Block / Navigation */}
      <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="p-2 border border-outline-variant/30 rounded-xl hover:bg-surface-container-low text-primary transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="font-display font-extrabold text-2xl text-primary tracking-tight flex items-center gap-2">
              <span>Hacer Presupuesto con IA</span>
              <span className="bg-primary-container text-white text-[9px] font-black tracking-widest px-2 py-0.5 rounded-full uppercase flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-secondary-container" />
                Busca Precios de España
              </span>
            </h1>
            <p className="text-on-surface-variant font-medium text-xs mt-0.5">Diseña partidas presupuestarias y consulta live el mercado español de distribución y mano de obra.</p>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-primary hover:brightness-110 text-white font-bold text-xs p-3 px-6 rounded-xl shadow-lg transition-all cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>Guardar Presupuesto</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Spreadsheet Form (col-span-7) */}
        <section className="lg:col-span-7 space-y-6">
          
          {/* General project info */}
          <div className="bg-white border border-outline-variant/20 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-sm text-primary flex items-center gap-1.5 border-b border-outline-variant/15 pb-2">
              <FileText className="w-4 h-4" />
              <span>1. Ficha del Proyecto y Cliente</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-on-surface uppercase tracking-wider mb-1">Nombre de la Reforma / Obra</label>
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  className="w-full border border-outline-variant/80 rounded-xl p-2.5 text-xs outline-none focus:ring-1 focus:ring-primary/20 bg-surface-container-low/20"
                  placeholder="Ej. Reforma Baño Principal"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-on-surface uppercase tracking-wider mb-1">Estado de Tramitación</label>
                <select
                  value={budgetStatus}
                  onChange={(e) => setBudgetStatus(e.target.value as ObraEstado)}
                  className="w-full border border-outline-variant/80 rounded-xl p-2.5 bg-white text-xs outline-none focus:ring-1 focus:ring-primary/20 cursor-pointer"
                >
                  <option value={ObraEstado.PRESUPUESTO_PENDIENTE}>Presupuesto pendiente de envío</option>
                  <option value={ObraEstado.PRESUPUESTO_ENVIADO}>Presupuesto enviado al cliente</option>
                  <option value={ObraEstado.APROBADA}>Presupuesto aceptado (Fase Inicial)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-on-surface uppercase tracking-wider mb-1">Cliente de Destino</label>
                <select
                  value={selectedClientId}
                  onChange={(e) => setSelectedClientId(e.target.value)}
                  className="w-full border border-outline-variant/80 rounded-xl p-2.5 bg-white text-xs outline-none focus:ring-1 focus:ring-primary/20 cursor-pointer"
                >
                  {mockClients.map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.company || "Particular"})</option>
                  ))}
                  <option value="custom">NUEVO CLIENTE PARTICULAR...</option>
                </select>
              </div>

              {selectedClientId === "custom" && (
                <div>
                  <label className="block text-[10px] font-bold text-on-surface uppercase tracking-wider mb-1">Nombre Completo Cliente Nuevo</label>
                  <input
                    type="text"
                    value={customClientName}
                    onChange={(e) => setCustomClientName(e.target.value)}
                    className="w-full border border-outline-variant/80 rounded-xl p-2.5 text-xs outline-none focus:ring-1 focus:ring-primary/20"
                    placeholder="Ej. Carlos Rodríguez"
                  />
                </div>
              )}

              <div className="col-span-2">
                <label className="block text-[10px] font-bold text-on-surface uppercase tracking-wider mb-1">Dirección de Localización de la Obra</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full border border-outline-variant/80 rounded-xl p-2.5 text-xs outline-none focus:ring-1 focus:ring-primary/20 bg-surface-container-low/20"
                  placeholder="Ej. Calle Mayor 12, planta 3A, Valencia"
                />
              </div>
            </div>
          </div>

          {/* Line items spreadsheet spreadsheet-like editor */}
          <div className="bg-white border border-outline-variant/20 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b border-outline-variant/15 pb-2">
              <h3 className="font-display font-bold text-sm text-primary flex items-center gap-1.5">
                <DollarSign className="w-4 h-4 text-emerald-600" />
                <span>2. Partidas y Capítulos del Presupuesto</span>
              </h3>
              <p className="text-[10px] text-outline font-semibold select-none">
                Haz clic en cualquier fila para enfocar la Ayuda de Precios IA
              </p>
            </div>

            <div className="space-y-4">
              {partidas.map((partida, idx) => {
                const isActive = selectedRowId === partida.id;
                return (
                  <div 
                    key={partida.id}
                    onClick={() => setSelectedRowId(partida.id)}
                    className={`p-4 border rounded-xl transition-all cursor-pointer relative space-y-3 ${
                      isActive 
                        ? "border-primary bg-primary/[0.02] shadow-sm ring-1 ring-primary/20" 
                        : "border-outline-variant/15 hover:border-outline-variant/40 hover:bg-surface-container-low/10"
                    }`}
                  >
                    {isActive && (
                      <div className="absolute top-0 left-4 -translate-y-1/2 bg-primary text-white text-[8px] uppercase tracking-widest font-black p-0.5 px-2 rounded-full border border-white">
                        CAPÍTULO EN FOCO IA
                      </div>
                    )}

                    <div className="flex justify-between items-center gap-4">
                      {/* Chapter / Category selector */}
                      <div className="flex-1 max-w-[200px]">
                        <label className="block text-[8px] font-black text-outline uppercase tracking-wider mb-0.5">Capítulo</label>
                        <select
                          value={partida.category}
                          onChange={(e) => handleUpdateCell(partida.id, "category", e.target.value)}
                          className="w-full p-1 border border-outline-variant/50 hover:border-outline-variant bg-white rounded-lg text-xs outline-none"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {CATEGORY_CHIPS.map(c => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>

                      <div className="text-[10px] font-bold text-[#101b30]/60 select-none">
                        Partida #{idx + 1}
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeletePartida(partida.id);
                        }}
                        className="p-1 text-outline hover:text-error hover:bg-error-container/30 rounded-lg transition-all"
                        title="Borrar partida"
                        disabled={partidas.length <= 1}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Concept or Item text */}
                    <div>
                      <label className="block text-[8px] font-black text-outline uppercase tracking-wider mb-0.5">Concepto detallado de la partida</label>
                      <textarea
                        value={partida.concept}
                        onChange={(e) => handleUpdateCell(partida.id, "concept", e.target.value)}
                        className="w-full border border-outline-variant/65 rounded-lg p-2 text-xs outline-none focus:ring-1 focus:ring-primary/25 h-14 bg-surface-container-low/10 text-on-surface"
                        placeholder="Define los materiales, dimensiones, marcas, mano de obra..."
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>

                    {/* Quantity & prices variables */}
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[8px] font-black text-outline uppercase tracking-wider mb-0.5">Cantidad</label>
                        <input
                          type="number"
                          value={partida.quantity}
                          onChange={(e) => handleUpdateCell(partida.id, "quantity", e.target.value)}
                          className="w-full border border-outline-variant/70 rounded-lg p-1.5 text-center text-xs font-bold font-sans"
                          placeholder="1"
                          onClick={(e) => e.stopPropagation()}
                        />
                      </div>

                      <div>
                        <label className="block text-[8px] font-black text-outline uppercase tracking-wider mb-0.5">Precio Unitario (€)</label>
                        <div className="relative">
                          <input
                            type="number"
                            value={partida.unitPrice}
                            onChange={(e) => handleUpdateCell(partida.id, "unitPrice", e.target.value)}
                            className="w-full border border-outline-variant/70 rounded-lg p-1.5 pl-5 text-right text-xs font-extrabold text-primary"
                            placeholder="0"
                            onClick={(e) => e.stopPropagation()}
                          />
                          <span className="absolute left-1.5 top-1/2 -translate-y-1/2 text-[10px] text-outline font-bold">€</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[8px] font-black text-outline uppercase tracking-wider mb-0.5">Total Partida</label>
                        <div className="w-full bg-surface-container-low/70 border border-transparent rounded-lg p-1.5 text-right text-xs font-black text-[#101b30]/85 font-mono">
                          {partida.total.toLocaleString("es-ES")} €
                        </div>
                      </div>
                    </div>

                    {/* Direct Help trigger chip inside row */}
                    <div className="flex justify-between items-center pt-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedRowId(partida.id);
                          const autoQuery = `${partida.category} - ${partida.concept.split(",")[0].split(" - ")[0].split(" para ")[0].substring(0, 40)}`;
                          handleSearchPrices(autoQuery);
                        }}
                        className="flex items-center gap-1 bg-primary/10 hover:bg-primary/20 text-primary uppercase text-[9px] font-extrabold p-1 px-2.5 rounded-lg transition-all"
                      >
                        <Sparkles className="w-3 h-3 text-primary" />
                        <span>PREGUNTAR PRECIO A IA 🇪🇸</span>
                      </button>

                      {isActive && (
                        <span className="text-[9px] text-[#4f7396] font-semibold flex items-center gap-0.5 animate-pulse">
                          <Check className="w-3 h-3 stroke-[2.5]" /> Fila lista para recibir precios de ayuda
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleAddPartida}
              className="w-full border border-dashed border-outline-variant hover:border-primary/55 hover:bg-primary/[0.01] rounded-xl p-3 text-xs font-bold text-primary flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Añadir Nueva Fila de Partida</span>
            </button>
          </div>

          {/* Tax selections & totals card */}
          <div className="bg-white border border-outline-variant/20 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-display font-bold text-sm text-primary flex items-center gap-1">
              <span>3. Resumen Económico Contractual</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              <div>
                <label className="block text-[10px] font-bold text-on-surface uppercase tracking-wider mb-1">Habilitar IVA Aplicable en España</label>
                <div className="flex gap-2 bg-surface-container-low p-1 rounded-xl border border-outline-variant/30 select-none">
                  <button
                    type="button"
                    onClick={() => setTaxRate(0.10)}
                    className={`flex-1 text-[10px] font-bold p-1.5 rounded-lg text-center transition-colors ${
                      taxRate === 0.10 ? "bg-primary text-white" : "text-outline hover:text-primary"
                    }`}
                  >
                    10% Reformas
                  </button>
                  <button
                    type="button"
                    onClick={() => setTaxRate(0.21)}
                    className={`flex-1 text-[10px] font-bold p-1.5 rounded-lg text-center transition-colors ${
                      taxRate === 0.21 ? "bg-primary text-white" : "text-outline hover:text-primary"
                    }`}
                  >
                    21% Estándar
                  </button>
                  <button
                    type="button"
                    onClick={() => setTaxRate(0.0)}
                    className={`flex-1 text-[10px] font-bold p-1.5 rounded-lg text-center transition-colors ${
                      taxRate === 0.0 ? "bg-primary text-white" : "text-outline hover:text-primary"
                    }`}
                  >
                    0% Exento
                  </button>
                </div>
              </div>

              {/* Invoice Calculations list */}
              <div className="space-y-2 bg-surface-container-low/40 p-4 rounded-xl border border-outline-variant/10">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-on-surface-variant font-medium">Subtotal Neto:</span>
                  <span className="font-bold text-[#101b30]">{subtotalNeto.toLocaleString("es-ES")} €</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-on-surface-variant font-medium">IVA Aplicado ({taxRate * 100}%):</span>
                  <span className="font-bold text-[#101b30]">{ivaCalculado.toLocaleString("es-ES")} €</span>
                </div>
                <div className="flex justify-between items-center border-t border-outline-variant/40 pt-2 text-sm">
                  <span className="font-display font-black text-primary">TOTAL ESTIMADO:</span>
                  <span className="font-display font-black text-primary text-base">{totalPresupuesto.toLocaleString("es-ES")} €</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: AI Live Pricing Grounding Assistant (col-span-5) */}
        <aside className="lg:col-span-5 sticky top-20 bg-white border border-outline-variant/25 rounded-2xl p-5 shadow-lg space-y-5 animate-scaleUp">
          
          <div className="border-b border-outline-variant/20 pb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-primary/10 text-primary rounded-xl">
                <Sparkles className="w-5 h-5 text-primary animate-pulse" />
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-primary uppercase tracking-wider">Ayuda de Precios España 🇪🇸</h3>
                <p className="text-[9.5px] text-outline leading-tight mt-0.5">Buscador inteligente con IA con Search Grounding.</p>
              </div>
            </div>

            <HelpCircle className="w-4 h-4 text-outline" title="Accede a tarifas reales de España con referencias web verificadas." />
          </div>

          {/* Quick instructions alert */}
          <div className="p-3 bg-[#e8edff]/30 text-xs border border-primary/15 text-[#101b30]/85 rounded-xl flex gap-2 items-start">
            <AlertCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <p className="text-[10px] leading-relaxed">
              Selecciona cualquier partida del presupuesto a la izquierda, escribe tu búsqueda y la IA extraerá precios reales españoles y fuentes de internet contratantes.
            </p>
          </div>

          {/* Search box input with chip suggestions */}
          <div className="space-y-3">
            <form onSubmit={(e) => { e.preventDefault(); handleSearchPrices(""); }} className="relative flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
                <input
                  type="text"
                  placeholder="Ej. m2 pintura plastica lisa madrid mano de obra..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-xs pl-9 pr-3 py-2.5 border border-outline-variant rounded-xl outline-none focus:ring-1 focus:ring-primary/20 bg-surface-container-low/20"
                />
              </div>
              <button
                type="submit"
                disabled={isSearching}
                className="bg-primary hover:brightness-110 disabled:brightness-95 text-white p-2.5 px-4 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer shadow"
              >
                {isSearching ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Search className="w-3.5 h-3.5" />}
                <span>Buscar</span>
              </button>
            </form>

            {/* QUICK PRE-SET España queries chips */}
            <div className="space-y-1.5">
              <span className="block text-[8px] font-black text-outline uppercase tracking-wider">Búsquedas rápidas frecuentes en España:</span>
              <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
                {SUGGESTIONS.map((chip, cid) => (
                  <button
                    key={cid}
                    type="button"
                    onClick={() => handleSearchPrices(chip.query)}
                    className="text-[9px] bg-surface-container-low hover:bg-primary/5 border border-outline-variant/15 hover:border-primary/30 text-on-surface-variant font-medium p-1 px-2 rounded-lg transition-all cursor-pointer whitespace-nowrap"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* AI Results Display */}
          <div className="border border-outline-variant/15 rounded-xl overflow-hidden bg-surface-container-low/10 flex flex-col min-h-[300px]">
            {isSearching ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 space-y-3.5 text-center min-h-[300px]">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
                <div className="space-y-1">
                  <p className="text-xs font-bold text-primary">Consiguiendo tarifas vigentes...</p>
                  <p className="text-[10px] text-outline italic animate-pulse">{loadingSteps[loadingStep]}</p>
                </div>
              </div>
            ) : searchResult ? (
              <div className="p-4 space-y-4 flex-1 flex flex-col">
                <div className="flex justify-between items-center border-b border-outline-variant/15 pb-2">
                  <span className="text-[9px] font-black uppercase text-primary tracking-widest flex items-center gap-1 select-none">
                    <Sparkles className="w-3.5 h-3.5 text-primary" /> Resultados IA de España
                  </span>
                  
                  {/* Web check mark */}
                  <span className="text-[8px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full uppercase flex items-center gap-0.5">
                    <Globe className="w-2.5 h-2.5" /> Verificado por Búsqueda
                  </span>
                </div>

                {/* Markdown text results */}
                <div className="text-xs text-on-surface-variant leading-relaxed overflow-y-auto max-h-[320px] scrollbar-thin bg-white p-3 border border-outline-variant/15 rounded-xl shadow-inner pr-2">
                  {renderFormattedText(searchResult)}
                </div>

                {/* AUTO-DETECTED SPANISH PRICES APPLY BOX */}
                {detectedPrices.length > 0 && (
                  <div className="p-3 bg-primary/[0.03] border border-primary/20 rounded-xl space-y-2">
                    <span className="block text-[8px] font-black text-primary uppercase tracking-widest leading-none select-none">
                      Tarifas detectadas (€) en la red:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {detectedPrices.map((price) => (
                        <div key={price} className="flex flex-col gap-1 inline-block shrink-0">
                          <button
                            type="button"
                            onClick={() => handleApplyPriceToSelectedRow(price)}
                            className="bg-white hover:bg-primary/5 hover:border-primary border border-outline-variant rounded-lg p-1.5 px-3.5 text-xs font-black text-primary flex items-center gap-1 transition-all cursor-pointer shadow-sm"
                            title="Aplicar a la fila en foco"
                          >
                            <span>{price.toLocaleString("es-ES")}€</span>
                          </button>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between items-center pt-1 text-[9px] text-[#4f7396]/95">
                      <button
                        type="button"
                        onClick={() => {
                          const firstPrice = detectedPrices[0] || 15;
                          handleInsertPriceAsNewRow(firstPrice, `Partida de estimación: ${searchQuery}`);
                        }}
                        className="underline font-bold hover:text-primary transition-colors cursor-pointer"
                      >
                        Crear como Capítulo Nuevo
                      </button>
                      <span>Clic para aplicar a la Partida en Foco</span>
                    </div>
                  </div>
                )}

                {/* CITATIONS / WEB SOURCES list */}
                {sources.length > 0 && (
                  <div className="space-y-1.5 pt-2 border-t border-outline-variant/15">
                    <span className="block text-[8px] font-black text-outline uppercase tracking-wider">Enlaces fuentes e informes de España:</span>
                    <div className="space-y-1 max-h-24 overflow-y-auto pr-1">
                      {sources.map((src, idx) => (
                        <a
                          key={idx}
                          href={src.uri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-1.5 bg-white border border-outline-variant/20 hover:border-primary/30 rounded-lg text-[10px] text-[#4f7396] hover:text-primary transition-all font-sans"
                        >
                          <span className="truncate max-w-[200px] font-medium">{src.title}</span>
                          <ExternalLink className="w-3 h-3 text-outline shrink-0 ml-2" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-outline min-h-[300px]">
                <HelpCircle className="w-10 h-10 mx-auto mb-2 opacity-35 text-primary" />
                <p className="text-xs font-bold text-[#101b30]">Listo para buscar precios</p>
                <p className="text-[10px] text-outline mt-1 max-w-[200px] mx-auto leading-relaxed">
                  Inserta un capítulo de presupuesto o haz clic en alguna fila y oprime "PREGUNTAR PRECIO A IA 🇪🇸" para consultar bases web de España en vivo.
                </p>
              </div>
            )}
          </div>
        </aside>

      </div>
    </div>
  );
}
