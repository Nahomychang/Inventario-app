import { useCallback, useEffect, useMemo, useState } from "react";
import { isAxiosError } from "axios";
import { equipmentApi } from "./api/equipmentApi";
import { EquipmentForm } from "./components/EquipmentForm";
import { EquipmentTable } from "./components/EquipmentTable";
import { SearchBar } from "./components/SearchBar";
import { StatsBar } from "./components/StatsBar";
import { ConfirmDialog } from "./components/ConfirmDialog";
import { ToastProvider, useToast } from "./context/ToastContext";
import {
  ApiErrorResponse,
  CreateEquipmentInput,
  Equipment,
} from "./types/equipment";

function extractErrorMessage(error: unknown): string {
  if (isAxiosError<ApiErrorResponse>(error)) {
    const data = error.response?.data;
    if (data?.errors) {
      return Object.values(data.errors).flat().join(" | ");
    }
    if (data?.message) {
      return data.message;
    }
  }
  return "Ocurrió un error inesperado. Intenta nuevamente.";
}

function InventoryApp(): JSX.Element {
  const { showToast } = useToast();

  const [equipments, setEquipments] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [showForm, setShowForm] = useState<boolean>(false);
  const [editingEquipment, setEditingEquipment] = useState<Equipment | null>(
    null
  );
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [equipmentToDelete, setEquipmentToDelete] = useState<Equipment | null>(
    null
  );
  const [deleting, setDeleting] = useState<boolean>(false);

  const loadEquipments = useCallback(
    async (silent = false): Promise<void> => {
      if (!silent) setLoading(true);
      setError(null);
      try {
        const data = await equipmentApi.getAll();
        setEquipments(data);
      } catch (err) {
        const message = extractErrorMessage(err);
        setError(message);
        showToast(message, "error");
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [showToast]
  );

  useEffect(() => {
    void loadEquipments();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredEquipments = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return equipments;
    return equipments.filter((equipo) =>
      [
        equipo.nombre,
        equipo.marca,
        equipo.numeroSerie,
        equipo.tipo,
        equipo.estado,
        equipo.ubicacion,
      ]
        .filter(Boolean)
        .some((field) => field!.toLowerCase().includes(term))
    );
  }, [equipments, searchTerm]);

  function handleOpenCreate(): void {
    setEditingEquipment(null);
    setShowForm(true);
    showToast("Completa el formulario para registrar un nuevo equipo.", "info", 2200);
  }

  function handleOpenEdit(equipment: Equipment): void {
    setEditingEquipment(equipment);
    setShowForm(true);
    showToast(`Editando "${equipment.nombre}".`, "info", 2200);
  }

  function handleCancelForm(): void {
    setShowForm(false);
    setEditingEquipment(null);
    showToast("Cambios descartados.", "info", 2000);
  }

  async function handleSubmit(payload: CreateEquipmentInput): Promise<void> {
    setSubmitting(true);
    setError(null);
    const isEditing = Boolean(editingEquipment);
    try {
      if (editingEquipment) {
        await equipmentApi.update(editingEquipment.id, payload);
      } else {
        await equipmentApi.create(payload);
      }
      setShowForm(false);
      setEditingEquipment(null);
      await loadEquipments(true);
      showToast(
        isEditing
          ? `El equipo "${payload.nombre}" se actualizó correctamente.`
          : `El equipo "${payload.nombre}" se agregó correctamente.`,
        "success"
      );
    } catch (err) {
      const message = extractErrorMessage(err);
      setError(message);
      showToast(message, "error");
    } finally {
      setSubmitting(false);
    }
  }

  function handleRequestDelete(equipment: Equipment): void {
    setEquipmentToDelete(equipment);
  }

  function handleCancelDelete(): void {
    setEquipmentToDelete(null);
  }

  async function handleConfirmDelete(): Promise<void> {
    if (!equipmentToDelete) return;
    setDeleting(true);
    setError(null);
    try {
      await equipmentApi.remove(equipmentToDelete.id);
      showToast(
        `El equipo "${equipmentToDelete.nombre}" fue eliminado del inventario.`,
        "success"
      );
      setEquipmentToDelete(null);
      await loadEquipments(true);
    } catch (err) {
      const message = extractErrorMessage(err);
      setError(message);
      showToast(message, "error");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#090a0f] text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      {/* Encabezado Principal */}
      <header className="bg-[#12141c]/90 backdrop-blur-xl border-b border-white/[0.08] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl text-indigo-400 shadow-inner flex items-center justify-center">
              {/* Icono SVG Profesional de Laptop */}
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                Inventario de Equipos
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">
                Gestión y control de activos tecnológicos y hardware del laboratorio
              </p>
            </div>
          </div>
          <button
            onClick={handleOpenCreate}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-4.5 py-2.5 rounded-xl font-medium shadow-lg shadow-indigo-500/20 transition-all text-sm flex items-center justify-center gap-2 active:scale-95 border border-indigo-400/30 group"
          >
            <svg className="w-4 h-4 transition-transform group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 4v16m8-8H4" />
            </svg>
            <span> Nuevo Equipo</span>
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {error && !loading && (
          <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 px-4 py-3.5 rounded-2xl text-sm flex items-center gap-3 animate-fadeIn shadow-lg shadow-rose-950/20">
            <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {!loading && equipments.length > 0 && (
          <StatsBar equipments={equipments} />
        )}

        {!loading && equipments.length > 0 && (
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            resultCount={filteredEquipments.length}
            totalCount={equipments.length}
          />
        )}

        {showForm && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fadeIn">
            <div className="bg-[#12141c] text-slate-100 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden border border-white/10 transform transition-all animate-scaleIn">
              <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center bg-[#181b26]/50">
                <div>
                  <h3 className="text-base font-bold text-white">
                    {editingEquipment ? "Editar Equipo" : "Registrar Nuevo Equipo"}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Completa los datos correspondientes del dispositivo.
                  </p>
                </div>
                <button
                  onClick={handleCancelForm}
                  className="text-slate-400 hover:text-white w-8 h-8 flex items-center justify-center rounded-xl hover:bg-white/5 transition-colors text-lg font-bold"
                >
                  &times;
                </button>
              </div>

              <div className="p-6 max-h-[80vh] overflow-y-auto">
                <EquipmentForm
                  initialData={editingEquipment}
                  onSubmit={handleSubmit}
                  onCancel={handleCancelForm}
                  submitting={submitting}
                />
              </div>
            </div>
          </div>
        )}

        <ConfirmDialog
          open={Boolean(equipmentToDelete)}
          title="Eliminar"
          description={
            equipmentToDelete
              ? `¿Deseas eliminar este inventario?`
              : undefined
          }
          confirmLabel="Eliminar"
          cancelLabel="Cancelar"
          danger
          loading={deleting}
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />

        {loading ? (
          <div className="bg-[#12141c] border border-white/[0.08] rounded-2xl shadow-xl p-12 text-center text-slate-400 flex flex-col items-center justify-center gap-3">
            <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-sm font-medium"> Cargando equipos del inventario...</p>
          </div>
        ) : (
          <div className="rounded-2xl overflow-hidden shadow-xl border border-white/[0.04]">
            <EquipmentTable
              equipments={filteredEquipments}
              totalCount={equipments.length}
              onEdit={handleOpenEdit}
              onDelete={handleRequestDelete}
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default function App(): JSX.Element {
  return (
    <ToastProvider>
      <InventoryApp />
    </ToastProvider>
  );
}