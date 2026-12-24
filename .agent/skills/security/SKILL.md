---
name: security
description: Reglas de seguridad FrontEnd para Promiedos-NBA: prevención XSS, variables de entorno públicas vs privadas, CSP y manejo seguro de respuestas API.
---

# 🔐 Promiedos-NBA FrontEnd — Seguridad

Estándares de seguridad del lado cliente y servidor SSR en SvelteKit.

## 📏 Reglas Obligatorias

1. **Prevención XSS (Cero `{@html}` sin sanitizar):** Prohibido usar `{@html ...}` con contenido proveniente de la API o parámetros de URL. Renderizar siempre como texto escapado por Svelte.
2. **Separación de Variables de Entorno:**
   - Solo exponer variables no sensibles con prefijo `PUBLIC_` (`$env/static/public` o `$env/dynamic/public`), como `PUBLIC_API_URL`.
   - Cualquier token o clave privada debe importarse exclusivamente en código servidor (`+page.server.ts`, `hooks.server.ts`) desde `$env/static/private` o `$env/dynamic/private`.
3. **Headers de Seguridad y CSP (Fase 14 ✅):** Configurar `kit.csp` en `svelte.config.js` y cabeceras OWASP (`X-Content-Type-Options: nosniff`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, `Strict-Transport-Security`) en `src/hooks.server.ts`.
4. **Validación de Respuestas HTTP:** Centralizar la validación y errores en `src/lib/api/client.ts` (`unwrapEdenResponse`, `AbortSignal.timeout`) antes de exponer datos a la UI; nunca confiar ciegamente en `as any`.
5. **Links Externos Seguros:** Todo `<a target="_blank">` debe incluir `rel="noopener noreferrer"`.
6. **Auditoría:** Ejecutar `pnpm audit` antes de cada release productivo.
