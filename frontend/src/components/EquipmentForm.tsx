import React, { useState, useEffect } from "react";
import { Equipment, CreateEquipmentInput, TipoEquipo, EstadoEquipo } from "../types/equipment";

interface EquipmentFormProps {
  initialData: Equipment | null;
  onSubmit: (data: CreateEquipmentInput) => void;
  onCancel: () => void;
  submitting: boolean;
}

export const EquipmentForm: React.FC<EquipmentFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  submitting,
}) => {
  const [nombre, setNombre] = useState("");
  const [marca, setMarca] = useState("");
  const [numeroSerie, setNumeroSerie] = useState("");
  const [tipo, setTipo] = useState<TipoEquipo>(TipoEquipo.LAPTOP);
  const [estado, setEstado] = useState<EstadoEquipo>(EstadoEquipo.OPERATIVO);
  const [ubicacion, setUbicacion] = useState("");
  const [observaciones, setObservaciones] = useState("");

  useEffect(() => {
    if (initialData) {
      setNombre(initialData.nombre);
      setMarca(initialData.marca);
      setNumeroSerie(initialData.numeroSerie);
      setTipo(initialData.tipo);
      setEstado(initialData.estado);
      setUbicacion(initialData.ubicacion || "");
      setObservaciones(initialData.observaciones || "");
    }
  }, [initialData]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      nombre,
      marca,
      numeroSerie,
      tipo,
      estado,
      ubicacion: ubicacion.trim() || undefined,
      observaciones: observaciones.trim() || undefined,
    });
  };

  return (
    <form onSubmit={handleFormSubmit} className="space-y-4">
      {/* Nombre */}
      <div>
        <label className="block text-xs font-semibold text-slate-400 uppercase mb-1 tracking-wider">
          Nombre del Equipo
        </label>
        <input
          type="text"
          required
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="w-full bg-[#181b26] text-slate-100 placeholder-slate-500 px-4 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-sm transition-all"
          placeholder="Ej. Laptop Laboratorio 01"
          disabled={submitting}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Marca */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase mb-1 tracking-wider">
            Marca
          </label>
          <input
            type="text"
            required
            value={marca}
            onChange={(e) => setMarca(e.target.value)}
            className="w-full bg-[#181b26] text-slate-100 placeholder-slate-500 px-4 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-sm transition-all"
            placeholder="Ej. Lenovo, HP"
            disabled={submitting}
          />
        </div>

        {/* Número de Serie */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase mb-1 tracking-wider">
            Nº de Serie
          </label>
          <input
            type="text"
            required
            value={numeroSerie}
            onChange={(e) => setNumeroSerie(e.target.value)}
            className="w-full bg-[#181b26] text-slate-100 placeholder-slate-500 px-4 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-sm transition-all"
            placeholder="Ej. SN-982341"
            disabled={submitting}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Tipo de Equipo */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase mb-1 tracking-wider">
            Tipo de Equipo
          </label>
          <select
            value={tipo}
            onChange={(e) => setTipo(e.target.value as TipoEquipo)}
            className="w-full bg-[#181b26] text-slate-100 px-4 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-sm transition-all"
            disabled={submitting}
          >
            {Object.values(TipoEquipo).map((t) => (
              <option key={t} value={t} className="bg-[#12141c] text-slate-100">
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* Estado */}
        <div>
          <label className="block text-xs font-semibold text-slate-400 uppercase mb-1 tracking-wider">
            Estado
          </label>
          <select
            value={estado}
            onChange={(e) => setEstado(e.target.value as EstadoEquipo)}
            className="w-full bg-[#181b26] text-slate-100 px-4 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-sm transition-all"
            disabled={submitting}
          >
            {Object.values(EstadoEquipo).map((est) => (
              <option key={est} value={est} className="bg-[#12141c] text-slate-100">
                {est}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Ubicación opcional */}
      <div>
        <label className="block text-xs font-semibold text-slate-400 uppercase mb-1 tracking-wider">
          Ubicación (Opcional)
        </label>
        <input
          type="text"
          value={ubicacion}
          onChange={(e) => setUbicacion(e.target.value)}
          className="w-full bg-[#181b26] text-slate-100 placeholder-slate-500 px-4 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-sm transition-all"
          placeholder="Ej. Lab 2 - Estación 4"
          disabled={submitting}
        />
      </div>

      {/* Botones de Acción */}
      <div className="flex justify-end gap-3 pt-5 border-t border-white/5 mt-6">
        <button
          type="button"
          onClick={onCancel}
          disabled={submitting}
          className="px-4 py-2.5 text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-colors disabled:opacity-50"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="px-5 py-2.5 text-sm font-medium bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl shadow-lg shadow-indigo-500/25 transition-all flex items-center justify-center gap-2 min-w-[130px] disabled:opacity-70 disabled:cursor-not-allowed border border-indigo-400/20"
        >
          {submitting ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <span>Guardar Equipo</span>
          )}
        </button>
      </div>
    </form>
  );
};