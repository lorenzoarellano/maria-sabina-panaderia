import { site } from '../config/site.ts';

/**
 * Estado del corte de pedidos calculado en el servidor con la hora de Durango.
 * Regla de negocio (SPEC): hasta las 18:00 inclusive → horneado de mañana (+1 día);
 * después del corte → ciclo posterior (+2 días).
 */
export interface EstadoCorte {
  abierto: boolean;
  horaLocal: string;
  restante: string;
  /** Segundos hasta el corte (0 si ya cerró): alimenta la cuenta regresiva en CSS. */
  segundos: number;
  fechaHorneado: string;
  fechaHorneadoISO: string;
}

const partes = (fecha: Date) => {
  const p = new Intl.DateTimeFormat('en-CA', {
    timeZone: site.zonaHoraria,
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
  }).formatToParts(fecha);
  const get = (t: Intl.DateTimeFormatPartTypes) => Number(p.find((x) => x.type === t)?.value ?? 0);
  return { y: get('year'), m: get('month'), d: get('day'), h: get('hour'), min: get('minute'), s: get('second') };
};

export function estadoCorte(ahora: Date = new Date()): EstadoCorte {
  const { y, m, d, h, min, s } = partes(ahora);
  const minutos = h * 60 + min;
  const abierto = minutos <= site.operacion.corteMinutos;
  const dias = abierto ? 1 : 2;

  // Fecha civil de Durango + N días (UTC al mediodía para evitar saltos de zona).
  const objetivo = new Date(Date.UTC(y, m - 1, d + dias, 12));
  const fechaHorneado = new Intl.DateTimeFormat('es-MX', {
    weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC',
  }).format(objetivo);

  const faltan = site.operacion.corteMinutos - minutos;
  const restante = abierto
    ? faltan >= 60 ? `${Math.floor(faltan / 60)} h ${String(faltan % 60).padStart(2, '0')} min` : `${faltan} min`
    : '';

  return {
    abierto,
    horaLocal: `${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}`,
    restante,
    segundos: abierto ? Math.max(0, faltan * 60 - s) : 0,
    fechaHorneado,
    fechaHorneadoISO: objetivo.toISOString().slice(0, 10),
  };
}
