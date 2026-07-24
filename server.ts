import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI Client
  const getAi = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return null;
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // API Route: Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // API Route: AI Technical Parts Diagnostic & Recommendations
  app.post("/api/diagnose", async (req, res) => {
    try {
      const { vehicle, symptom, partCategory } = req.body;
      const ai = getAi();

      if (!ai) {
        return res.status(503).json({
          error: "API Key de Gemini no configurada en el servidor.",
          fallback: true,
        });
      }

      const prompt = `Actúa como un Ingeniero Automotriz y Especialista en Piezas de Alto Rendimiento OEM para el vehículo: "${vehicle || "Vehículo Deportivo General"}".
El usuario describe el siguiente síntoma o requerimiento técnico: "${symptom}". Categoría preferida: "${partCategory || "Cualquiera"}".

Genera una respuesta en JSON estructurado con:
1. "diagnosis": Análisis técnico detallado de la falla o requerimiento (2-3 oraciones claras).
2. "recommendedPartTypes": Lista de 2 a 3 tipos de componentes OEM/Performance requeridos (ej. "Discos Ventilados de Carbono Cerámico", "Pastillas Brembo HP2000", "Líquido de Frenos Motul RBF 660").
3. "technicalNote": Recomendación de torque de apriete, tolerancia o recomendación de instalación crítica.
4. "urgency": Nivel de urgencia ("Alta", "Media", "Mantenimiento Preventivo").
5. "suggestedOEMNumbers": Lista de 2 códigos de parte de ejemplo o referencia OEM (ej. "991.351.031.81", "B-2004-GT").`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              diagnosis: { type: Type.STRING },
              recommendedPartTypes: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              technicalNote: { type: Type.STRING },
              urgency: { type: Type.STRING },
              suggestedOEMNumbers: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: ["diagnosis", "recommendedPartTypes", "technicalNote", "urgency"],
          },
        },
      });

      if (!response.text) {
        throw new Error("Respuesta vacía del modelo");
      }

      const result = JSON.parse(response.text);
      res.json({ success: true, data: result });
    } catch (err: any) {
      console.error("Error en /api/diagnose:", err);
      res.status(500).json({
        error: "Error procesando el diagnóstico con IA: " + (err.message || err),
      });
    }
  });

  // API Route: VIN Decoder AI Assistant
  app.post("/api/vin-decode", async (req, res) => {
    try {
      const { vin } = req.body;
      const ai = getAi();

      if (!vin || vin.length < 5) {
        return res.status(400).json({ error: "VIN inválido o muy corto." });
      }

      if (!ai) {
        // Fallback VIN decode mock
        return res.json({
          success: true,
          data: {
            vin,
            make: "Porsche",
            model: "911 GT3 RS",
            year: 2023,
            engine: "4.0L Atmospheric Flat-6 (525 HP)",
            drivetrain: "RWD / 7-Speed PDK",
            brakeSpec: "PCCB Ceramic 410mm front / 390mm rear",
            chassisCode: "992.1 GT3RS",
            compatiblePlatform: true,
          },
        });
      }

      const prompt = `Analiza o decodifica el número de chasis / VIN o código de vehículo: "${vin}".
Genera la especificación del vehículo en formato JSON:
1. "vin": el código analizado
2. "make": marca del auto (ej. Porsche, BMW, Audi, Mercedes-AMG, Ferrari, Ford)
3. "model": modelo exacto (ej. 911 GT3 RS, M4 Competition, RS6 Avant, Mustang Shelby GT500)
4. "year": año de fabricación (número)
5. "engine": motorización y potencia (ej. 4.0L Flat-6 525HP, 3.0L Twin-Turbo Inline 6 510HP)
6. "drivetrain": tracción y transmisión
7. "brakeSpec": especificación de frenado OEM de fábrica
8. "chassisCode": código de chasis (ej. 992, G82, C8, S550)
9. "compatiblePlatform": boolean true`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              vin: { type: Type.STRING },
              make: { type: Type.STRING },
              model: { type: Type.STRING },
              year: { type: Type.NUMBER },
              engine: { type: Type.STRING },
              drivetrain: { type: Type.STRING },
              brakeSpec: { type: Type.STRING },
              chassisCode: { type: Type.STRING },
              compatiblePlatform: { type: Type.BOOLEAN },
            },
            required: ["make", "model", "year", "engine", "chassisCode"],
          },
        },
      });

      const result = JSON.parse(response.text || "{}");
      res.json({ success: true, data: result });
    } catch (err: any) {
      console.error("Error en /api/vin-decode:", err);
      res.status(500).json({ error: "Error decodificando el VIN." });
    }
  });

  // Vite development or static files setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Precision & Performance] Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
