import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // Helper for lazy loading or getting GoogleGenAI client nicely
  let aiClient: GoogleGenAI | null = null;
  function getAiClient() {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY is not defined in the environment secrets.");
      }
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
    return aiClient;
  }

  // API router for Spain price search grounding helper
  app.post("/api/prices/search", async (req, res) => {
    try {
      const { query } = req.body;
      if (!query || typeof query !== "string") {
        return res.status(400).json({ error: "La consulta de precio es obligatoria." });
      }

      console.log(`Buscando precios en España para: ${query}`);
      const ai = getAiClient();

      // We use Search Grounding here using gemini-3.5-flash
      const prompt = `Presupuestos de Construcción y Reformas en España.
Busca precios de proveedores, distribuidores o tarifas medias de construcción en España para la siguiente partida: "${query}".

Por favor, proporciona un desglose estructurado y realista que incluya:
1. Precio Medio Unitario en España (por metro cuadrado m², unidad, metro lineal, etc.) indicando si incluye materiales y mano de obra o si se especifican por separado.
2. Rango de costes aproximado (mínimo - máximo) según mercado español actual (Leroy Merlin, Obramat/Bricomart, tarifas de colegios oficiales, etc.).
3. Desglose breve (Mano de obra estimada, Materiales necesarios).
4. Consejos o variaciones habituales (por ejemplo, según calidad de materiales, dificultad de acceso o localización geográfica en España).

Presenta la información de forma muy limpia, con formato Markdown estético, utilizando tablas o viñetas y negritas para resaltar importes en euros (€). No incluyas explicaciones de relleno innecesarias, ve directo a los datos útiles para un contratista o cliente.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });

      const text = response.text || "No se han podido recabar datos para esta partida.";

      // Extract details
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      const sources = chunks
        ? chunks
            .map((chunk: any) => ({
              title: chunk.web?.title || "Enlace de Referencia",
              uri: chunk.web?.uri || "",
            }))
            .filter((s: any) => s.uri)
        : [];

      res.json({
        success: true,
        text,
        sources,
      });
    } catch (error: any) {
      console.error("Error en búsqueda de precios en España:", error);
      res.status(500).json({
        success: false,
        error: error.message || "Error al conectar con la IA de búsqueda de precios.",
      });
    }
  });

  // Serve static assets in production, use Vite middleware in development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor full-stack iniciado en http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Error al iniciar el servidor:", err);
});
