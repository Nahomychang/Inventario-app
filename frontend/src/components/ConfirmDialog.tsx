import React from "react";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  title,
  description,
  confirmLabel = "Confirmar",
  cancelLabel = "Cancelar",
  danger = false,
  loading = false,
  onConfirm,
  onCancel,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 z-[90] animate-fadeIn">
      <div className="bg-[#12141c] border border-white/10 text-slate-100 w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden animate-scaleIn">
        <div className="p-6 text-center">
          <div
            className={`mx-auto w-12 h-12 rounded-full flex items-center justify-center text-2xl mb-4 ${
              danger
                ? "bg-rose-500/10 border border-rose-500/20"
                : "bg-indigo-500/10 border border-indigo-500/20"
            }`}
          >
            {danger ? "🗑️" : "❓"}
          </div>
          <h3 className="text-base font-bold text-white">{title}</h3>
          {description && (
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              {description}
            </p>
          )}
        </div>
        <div className="flex border-t border-white/10">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="flex-1 py-3 text-sm font-medium text-slate-300 hover:bg-white/5 transition-colors disabled:opacity-50"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={`flex-1 py-3 text-sm font-semibold border-l border-white/10 transition-colors flex items-center justify-center gap-2 disabled:opacity-70 ${
              danger
                ? "text-rose-400 hover:bg-rose-500/10"
                : "text-indigo-400 hover:bg-indigo-500/10"
            }`}
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            ) : (
              confirmLabel
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
