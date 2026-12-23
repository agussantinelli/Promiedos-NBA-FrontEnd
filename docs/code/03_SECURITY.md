# 🔐 Seguridad del FrontEnd — Promiedos NBA

> **Documento:** `docs/code/03_SECURITY.md` · **Skill normativa:** [`.agent/skills/security/SKILL.md`](../../.agent/skills/security/SKILL.md)

---

## 1. Principios de Seguridad en SvelteKit

Aunque el MVP no maneja autenticación ni datos personales de usuarios finales, una aplicación web SSR/CSR debe proteger a sus visitantes y la integridad de su canal con la API.

| Vector / Control | Estado Actual (Fase 0) | Regla / Objetivo Productivo |
|---|---|---|
| **Prevención XSS** | Svelte escapa interpolaciones por defecto. | Prohibido usar `{@html ...}` con datos de API o query params. |
| **Variables de Entorno** | Sin `.env` aún (`.gitignore` protege `.env` y `.env.*`). | Solo `PUBLIC_API_URL` (y `PUBLIC_SENTRY_DSN`) en bundle cliente vía `$env/static/public`. Nunca prefijar secretos con `PUBLIC_`. |
| **CSP y Headers OWASP** | Pendiente (Fase 15). | Configurar `kit.csp` en `svelte.config.js` y headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`) en `src/hooks.server.ts`. |
| **CORS / Frontera API** | BackEnd local permite `http://localhost:5173`. | En producción, el BackEnd autoriza únicamente el origen HTTPS exacto de este FrontEnd. |
| **Validación de Respuestas** | Pendiente (Fase 1). | `src/lib/services/` verifica `response.ok`, timeouts y estructura mínima del DTO antes de pasarlo a la UI. |
| **Links Externos** | Regla normativa activa. | Todo `<a target="_blank">` incluye `rel="noopener noreferrer"`. |
| **Anti-Bot / Feature Gates** | No aplica en Fase 0. | Si se incorporan formularios futuros (contacto/feedback), proteger con anti-bot en edge; flags públicos controlables vía `PUBLIC_FEATURE_*`. |

---

## 2. Manejo de Secretos y Dependencias

- El archivo `.gitignore` excluye `.env` y `.env.*` (permitiendo únicamente `.env.example` y `.env.test`).
- Ninguna credencial de base de datos ni llave de API externa de la NBA debe existir en este repositorio: todo acceso a proveedores externos o PostgreSQL ocurre exclusivamente en `Promiedos-NBA-BackEnd`.
- Ejecutar `pnpm audit` antes de cada deploy a producción y en CI para detectar vulnerabilidades en dependencias de Vite/SvelteKit.
