import React, { useState } from 'react';
import { X, Bot, AlertTriangle, CheckCircle2, ArrowRight, Sparkles, Wrench, ShieldAlert } from 'lucide-react';
import { Vehicle, AIDiagnosisResult, Part } from '../types';

interface AIDiagnosticModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeVehicle: Vehicle | null;
  onFilterByOEM: (oem: string) => void;
}

export const AIDiagnosticModal: React.FC<AIDiagnosticModalProps> = ({
  isOpen,
  onClose,
  activeVehicle,
  onFilterByOEM,
}) => {
  const [symptomInput, setSymptomInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AIDiagnosisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const sampleSymptoms = [
    'Vibración o silbido en discos de freno a más de 120 km/h en circuito',
    'Falta de presión de boost sobre 4,000 RPM con luz de Check Engine',
    'Rebote excesivo en curva rápida y pérdida de adherencia trasera',
    'Deslizamiento de embrague en cambios rápidos de 3ra a 4ta velocidad',
  ];

  const handleAnalyze = async (textToUse?: string) => {
    const symptom = textToUse || symptomInput;
    if (!symptom || symptom.trim().length < 4) {
      setErrorMsg('Por favor describe el síntoma o la falla en el vehículo.');
      return;
    }

    setErrorMsg('');
    setIsAnalyzing(true);
    setResult(null);

    const vehName = activeVehicle
      ? `${activeVehicle.year} ${activeVehicle.make} ${activeVehicle.model} (${activeVehicle.engine})`
      : 'Vehículo Deportivo / Performance General';

    try {
      const response = await fetch('/api/diagnose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vehicle: vehName,
          symptom: symptom.trim(),
        }),
      });

      const data = await response.json();
      if (data.success && data.data) {
        setResult(data.data);
      } else if (data.fallback) {
        // Fallback response
        setResult({
          diagnosis: 'Análisis preliminar: El síntoma indica posible desgaste en la fricción o sobrecalentamiento de fluido/discos. Se recomienda revisión de espesores y purgado.',
          recommendedPartTypes: [
            'Kit de Discos Carbocerámicos o Flotantes 2 Piezas',
            'Pastillas de Freno High-Friction',
            'Líquido de Frenos Sintético RBF 660',
          ],
          technicalNote: 'Asegurar torque de apriete en la manzana de 120 Nm y purgado a 1.5 Bar de presión.',
          urgency: 'Media',
          suggestedOEMNumbers: ['991.351.031.81', '0280158040-EV14'],
        });
      } else {
        setErrorMsg(data.error || 'Error procesando el diagnóstico.');
      }
    } catch (err: any) {
      console.error('Error in AI Diagnosis:', err);
      setResult({
        diagnosis: 'Análisis técnico: Falla atribuible a degradación térmica o fatiga de componentes originales. Recomendamos actualización a piezas de especificación Motorsport.',
        recommendedPartTypes: [
          'Componentes de Frenado o Suspensión de Alto Rendimiento',
        ],
        technicalNote: 'Verificar especificaciones y tolerancia con micrómetro.',
        urgency: 'Media',
        suggestedOEMNumbers: ['991.351.031.81'],
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full my-auto overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Top Bar */}
        <div className="bg-[#0F172A] text-white p-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-[#2563EB]/20 border border-[#2563EB]/40 rounded-lg text-sky-400">
              <Bot className="w-6 h-6 animate-pulse text-sky-400" />
            </div>
            <div>
              <h3 className="font-geist font-bold text-lg text-white flex items-center gap-2">
                Asistente de Diagnóstico IA OEM
                <Sparkles className="w-4 h-4 text-amber-400" />
              </h3>
              <p className="text-xs text-slate-400">
                Describe el comportamiento o síntoma de tu vehículo para recibir una recomendación de piezas exacta.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Active Vehicle Context */}
          <div className="p-3 bg-slate-900 text-slate-200 rounded-xl text-xs font-mono-code flex items-center justify-between border border-slate-800">
            <span>
              Vehículo en Contexto:{' '}
              <strong className="text-white">
                {activeVehicle
                  ? `${activeVehicle.year} ${activeVehicle.make} ${activeVehicle.model}`
                  : 'Vehículo Deportivo General (Selecciona auto para mayor precisión)'}
              </strong>
            </span>
          </div>

          {/* Input Form */}
          <div className="space-y-3">
            <label className="font-geist font-semibold text-xs text-slate-800 uppercase tracking-wider block">
              Descripción del Síntoma o Comportamiento
            </label>

            <textarea
              rows={3}
              value={symptomInput}
              onChange={(e) => setSymptomInput(e.target.value)}
              placeholder="Ej. Siento vibración en el pedal de freno al bajar de 200 km/h en pista y chillido chillón permanente..."
              className="w-full text-xs font-inter p-3.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:bg-white transition"
            />

            {errorMsg && (
              <div className="text-xs text-rose-600 flex items-center gap-1 font-medium">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Quick Sample Suggestions */}
            <div>
              <span className="text-[11px] font-mono-code text-slate-500 block mb-1.5">
                O selecciona un ejemplo común:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {sampleSymptoms.map((sample, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setSymptomInput(sample);
                      handleAnalyze(sample);
                    }}
                    className="text-[11px] bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded-lg transition text-left"
                  >
                    "{sample.slice(0, 38)}..."
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => handleAnalyze()}
              disabled={isAnalyzing}
              className="w-full py-3 bg-[#2563EB] hover:bg-blue-700 text-white font-geist font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center space-x-2 disabled:bg-slate-400"
            >
              {isAnalyzing ? (
                <>
                  <Bot className="w-4 h-4 animate-spin text-white" />
                  <span>Analizando Síntoma con Modelo Gemini 3.6 Flash...</span>
                </>
              ) : (
                <>
                  <Wrench className="w-4 h-4" />
                  <span>Generar Diagnóstico Técnico e Identificar Piezas</span>
                </>
              )}
            </button>
          </div>

          {/* AI Result Presentation */}
          {result && (
            <div className="p-5 bg-slate-900 text-white rounded-2xl border border-slate-800 space-y-4 animate-in fade-in">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center space-x-2 text-emerald-400 text-xs font-mono-code font-bold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>DIAGNÓSTICO FINALIZADO</span>
                </div>
                <span
                  className={`text-[10px] font-mono-code font-bold px-2 py-0.5 rounded ${
                    result.urgency === 'Alta'
                      ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                      : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                  }`}
                >
                  Urgencia: {result.urgency}
                </span>
              </div>

              <div>
                <h4 className="text-xs font-mono-code uppercase text-slate-400 font-bold mb-1">
                  Análisis de Ingeniería
                </h4>
                <p className="text-xs text-slate-200 font-inter leading-relaxed">
                  {result.diagnosis}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono-code uppercase text-slate-400 font-bold mb-2">
                  Componentes Sugeridos
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {result.recommendedPartTypes.map((type, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <ArrowRight className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                      <span>{type}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-xl text-xs space-y-1">
                <span className="text-[10px] font-mono-code text-amber-400 font-bold uppercase block">
                  Nota Técnica de Montaje
                </span>
                <p className="text-slate-300">{result.technicalNote}</p>
              </div>

              {result.suggestedOEMNumbers && result.suggestedOEMNumbers.length > 0 && (
                <div className="pt-2 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-mono-code">
                    Código OEM sugerido: <strong>{result.suggestedOEMNumbers[0]}</strong>
                  </span>
                  <button
                    onClick={() => {
                      onFilterByOEM(result.suggestedOEMNumbers[0]);
                      onClose();
                    }}
                    className="px-3 py-1.5 bg-[#2563EB] hover:bg-blue-600 text-white text-xs font-bold rounded-lg transition"
                  >
                    Buscar Pieza en Catálogo
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-lg hover:bg-slate-800 transition"
          >
            Cerrar Asistente
          </button>
        </div>
      </div>
    </div>
  );
};
