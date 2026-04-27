// =============================================================================
//  CONFIGURACIÓN GLOBAL DEL SITIO — BritCham Peru
//  Archivo central para controlar los modos de publicación del sitio.
//
//  PARA DEPLOYAR:
//    1. Edita los valores por defecto aquí abajo (recomendado).
//    2. O configura las variables de entorno en Vercel / Railway / etc.
//       Las variables de entorno tienen prioridad sobre los valores por defecto.
// =============================================================================

// ── MODO MANTENIMIENTO ────────────────────────────────────────────────────────
//  true  → Todo el sitio muestra /mantenimiento (503). Máxima prioridad.
//  false → El sitio está accesible.
//  Env var override: NEXT_PUBLIC_MAINTENANCE_MODE=true|false
const _maintenance = process.env.NEXT_PUBLIC_MAINTENANCE_MODE;
const MAINTENANCE_MODE: boolean =
  _maintenance !== undefined ? _maintenance === 'true' : true;

// ── MODO MINIMALISTA ──────────────────────────────────────────────────────────
//  true  → Solo la página de inicio es accesible. Las rutas incompletas
//           (nosotros, investigación, servicios, noticias, eventos, etc.)
//           redirigen a /en-construccion.
//           Las secciones con datos mock (Eventos, Noticias) se ocultan en Home.
//  false → Todo el sitio está accesible y completo.
//  Env var override: NEXT_PUBLIC_MINIMAL_MODE=true|false
const _minimal = process.env.NEXT_PUBLIC_MINIMAL_MODE;
const MINIMAL_MODE: boolean =
  _minimal !== undefined ? _minimal === 'true' : true;

// =============================================================================

export const siteConfig = {
  MAINTENANCE_MODE,
  MINIMAL_MODE,
} as const;
