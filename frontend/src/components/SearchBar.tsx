import React from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  resultCount: number;
  totalCount: number;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  resultCount,
  totalCount,
}) => {
  return (
    <div className="w-full sm:max-w-sm">
      <div className="relative">
        {/* Icono SVG de Lupa profesional */}
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none flex items-center justify-center">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </span>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Buscar por nombre, marca, serie, tipo o ubicación..."
          className="w-full bg-[#12141c] border border-white/10 rounded-xl pl-10 pr-9 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/60 focus:border-indigo-500/50 transition-all"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 w-5 h-5 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors text-sm"
            aria-label="Limpiar búsqueda"
          >
            &times;
          </button>
        )}
      </div>
      {value && (
        <p className="text-xs text-slate-500 mt-1.5 pl-1 animate-fadeIn">
          {resultCount === 0
            ? "No se encontraron equipos que coincidan con tu búsqueda."
            : `Mostrando ${resultCount} de ${totalCount} equipo${totalCount === 1 ? "" : "s"}.`}
        </p>
      )}
    </div>
  );
};