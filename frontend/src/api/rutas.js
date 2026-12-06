import { apiFetch } from './client.js';

/**
 * Rutas de recolección (ECO-16 / ECO-18).
 * Usa apiFetch: toma el token de la sesión (ecoruta_token) y lanza ApiError / NetworkError.
 * El backend responde { datos } y, al guardar, { mensaje, datos }.
 */

/** Lista de rutas: [{ id, nombre, tipo_servicio, estado, tiene_trazado, total_puntos, barrios }] */
export async function listarRutas() {
  const { datos } = await apiFetch('/api/admin/rutas');
  return datos ?? [];
}

/** Una ruta con su trazado: { ..., trazado: [[lat, lng], ...] } */
export async function obtenerRuta(id) {
  const { datos } = await apiFetch(`/api/admin/rutas/${id}`);
  return datos;
}

/** Guarda el trazado dibujado. puntos: [[lat, lng], ...] (mínimo 2). */
export async function guardarTrazado(id, puntos) {
  return apiFetch(`/api/admin/rutas/${id}/trazado`, {
    method: 'PUT',
    body: { trazado: puntos },
  });
}

/** Convierte lo que llegue ([[lat,lng]] o [{lat,lng}]) a [[lat,lng]] con números válidos. */
export function normalizarTrazado(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((pt) => {
      const lat = Number(Array.isArray(pt) ? pt[0] : pt?.lat);
      const lng = Number(Array.isArray(pt) ? pt[1] : pt?.lng);
      return Number.isFinite(lat) && Number.isFinite(lng) ? [lat, lng] : null;
    })
    .filter(Boolean);
}
