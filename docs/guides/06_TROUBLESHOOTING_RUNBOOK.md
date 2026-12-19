# 🛠️ Runbook de Troubleshooting — FrontEnd

> **Documento:** `docs/guides/06_TROUBLESHOOTING_RUNBOOK.md`

---

## 1. Diagnóstico Rápido

1. Ejecutar `pnpm check` para descartar errores de tipos TS, runes Svelte 5 o advertencias A11y.
2. Ejecutar `pnpm build` para confirmar que el bundle SSR y cliente compila limpio.
3. Verificar conectividad con el BackEnd (`curl -i <PUBLIC_API_URL>/health`).

---

## 2. Incidentes Comunes y Resolución

### A. Error CORS al navegar en cliente (pero SSR funciona)
- **Síntoma:** La primera carga SSR renderiza datos, pero al navegar entre rutas en cliente falla `fetch` con error CORS.
- **Causa:** En SSR el fetch sale de servidor a servidor (sin política CORS del navegador); en CSR el navegador exige `Access-Control-Allow-Origin` exacto.
- **Solución:** Verificar que `CORS_ORIGIN` en `Promiedos-NBA-BackEnd` coincida exactamente con el protocolo + dominio + puerto del FrontEnd (`http://localhost:5173` o dominio HTTPS productivo, sin barra final).

### B. Error de compilación en Svelte 5 por sintaxis legacy
- **Síntoma:** Error del compilador indicando que `export let`, `$:` o `<slot>` no están permitidos en runes mode.
- **Causa:** `svelte.config.js` exige `runes: true` en todo el proyecto.
- **Solución:** Migrar a `$props()`, `$state()`, `$derived()` y `{@render children()}` según [`.agent/skills/svelte5/SKILL.md`](../../.agent/skills/svelte5/SKILL.md).

### C. `PUBLIC_API_URL` undefined o apuntando a `localhost` en producción
- **Síntoma:** Fallos `ECONNREFUSED` en SSR productivo o requests hacia `http://localhost:3000` en navegador.
- **Solución:** Confirmar que `PUBLIC_API_URL` está configurada en el entorno de build/runtime de la plataforma cloud y re-desplegar (las variables `$env/static/public` se inyectan en tiempo de build).

### D. `svelte-check` falla por tipos desactualizados de rutas
- **Síntoma:** Errores en `./$types` al crear o renombrar rutas en `src/routes/`.
- **Solución:** Ejecutar `pnpm prepare` (`svelte-kit sync`) y luego `pnpm check`.

### E. Fallo de Adapter en Deploy Productivo
- **Síntoma:** `@sveltejs/adapter-auto` no detecta el entorno o genera build incompatible.
- **Solución:** Instalar y configurar el adapter explícito de la plataforma (`@sveltejs/adapter-vercel`, `adapter-cloudflare`, `adapter-netlify` o `adapter-node`) en `svelte.config.js`.
