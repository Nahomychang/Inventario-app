import React from "react";
import { Equipment } from "../types/equipment";

interface EquipmentTableProps {
  equipments: Equipment[];
  totalCount: number;
  onEdit: (equipment: Equipment) => void;
  onDelete: (equipment: Equipment) => void;
}

export const EquipmentTable: React.FC<EquipmentTableProps> = ({
  equipments,
  totalCount,
  onEdit,
  onDelete,
}) => {
  if (totalCount === 0) {
    return (
      <div className="bg-[#12141c] border border-white/10 rounded-2xl p-12 text-center text-slate-400 animate-fadeIn">
        <div className="w-10 h-10 mx-auto mb-3 text-slate-500 flex items-center justify-center">
          <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
        </div>
        No hay equipos registrados en el inventario.
      </div>
    );
  }

  if (equipments.length === 0) {
    return (
      <div className="bg-[#12141c] border border-white/10 rounded-2xl p-12 text-center text-slate-400 animate-fadeIn">
        <div className="w-10 h-10 mx-auto mb-3 text-slate-500 flex items-center justify-center">
          <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        No se encontraron equipos que coincidan con tu búsqueda.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 w-full">
      {equipments.map((equipo, idx) => (
        <div
          key={equipo.id}
          className="bg-[#12141c] border border-white/10 rounded-2xl p-5 shadow-xl flex flex-col justify-between gap-4 hover:border-indigo-500/50 hover:-translate-y-0.5 transition-all group animate-slideUpFade"
          style={{ animationDelay: `${Math.min(idx, 12) * 40}ms` }}
        >
          <div>
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-bold text-white text-base tracking-tight line-clamp-1 group-hover:text-indigo-400 transition-colors">
                {equipo.nombre}
              </h3>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium shrink-0 ${
                  equipo.estado.toLowerCase() === "operativo"
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    : equipo.estado.toLowerCase().includes("mantenimiento")
                    ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                    : equipo.estado.toLowerCase().includes("fuera de servicio")
                    ? "bg-slate-500/10 text-slate-400 border border-slate-500/20"
                    : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                }`}
              >
                {equipo.estado}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">
              {equipo.marca} • <span className="text-indigo-400 font-normal">{equipo.tipo}</span>
            </p>
          </div>
          <div className="space-y-2 py-2 border-t border-b border-white/5 text-xs text-slate-300">
            <div className="flex justify-between items-center">
              <span className="text-slate-500">N. Serie:</span>
              <span className="font-mono text-slate-300">{equipo.numeroSerie}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Ubicación:</span>
              <div className="flex items-center gap-1.5 text-slate-300 font-medium">
                {/* Icono SVG de Ubicación minimalista */}
                <svg className="w-3.5 h-3.5 text-slate-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{equipo.ubicacion || "Sin especificar"}</span>
              </div>
            </div>
          </div>

          {/* Botones de Acción */}
          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              onClick={() => onEdit(equipo)}
              className="flex-1 bg-slate-800/80 hover:bg-indigo-600 text-slate-200 hover:text-white py-2 px-3 rounded-xl text-xs font-medium transition-all flex items-center justify-center gap-1.5 shadow-sm active:scale-95"
              title="Editar equipo"
            >
              {/* Icono SVG de Editar limpio */}
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              <span>Editar</span>
            </button>
            <button
              onClick={() => onDelete(equipo)}
              className="bg-slate-800/80 hover:bg-rose-600 text-slate-200 hover:text-white py-2 px-3 rounded-xl text-xs font-medium transition-all flex items-center justify-center gap-1.5 shadow-sm active:scale-95"
              title="Eliminar equipo"
            >
              {/* Icono SVG de Eliminar / Papelera */}
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              <span>Eliminar</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};