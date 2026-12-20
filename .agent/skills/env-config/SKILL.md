---
name: env-config
description: Regla obligatoria que prohíbe declarar URLs o valores de variables de entorno hardcodeados en código fuente de Promiedos-NBA FrontEnd, exigiendo su definición en .env.
---

# 🔐 Promiedos-NBA FrontEnd — Gestión Segura de Variables de Entorno

Directriz obligatoria para evitar URLs, puertos o valores de entorno hardcodeados en el código fuente del FrontEnd.

## 📏 Reglas Obligatorias

1. **Todo en `.env` (y documentado en `.env.example`):**
   - Toda variable pública (`PUBLIC_API_URL`, `PUBLIC_SENTRY_DSN`, etc.) debe definirse en `.env` (ignorado por Git) y documentarse en `.env.example`.
2. **Prohibido Hardcodear Fallbacks de Entorno en Código:**
   - **Prohibido** escribir URLs por defecto como `'http://localhost:3000'` dentro de `src/lib/api/client.ts`, servicios o componentes `.svelte`.
   - Si falta una variable obligatoria (como `PUBLIC_API_URL`), el cliente debe lanzar un error explícito en lugar de asumir silenciosamente un entorno local.
3. **Separación Público vs Privado:**
   - Variables de cliente usan prefijo `PUBLIC_` vía `$env/dynamic/public` o `$env/static/public`.
   - Variables privadas (si existen en server hooks) solo en `+page.server.ts` / `hooks.server.ts` vía `$env/static/private` o `$env/dynamic/private`.

## ✅ Checklist de Verificación

- [ ] Cero URLs o puertos de entorno hardcodeados en `src/`.
- [ ] `.env` creado localmente (ignorado por Git) y `.env.example` actualizado.
- [ ] Fallo explícito cuando falta `PUBLIC_API_URL`.
