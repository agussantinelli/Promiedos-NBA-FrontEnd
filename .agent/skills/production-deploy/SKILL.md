---
name: production-deploy
description: Reglas y checklist para seleccionar adapter SvelteKit, configurar variables y desplegar Promiedos-NBA FrontEnd en producción.
---

# 🚀 Promiedos-NBA FrontEnd — Production Deploy

Directrices para construir y desplegar la aplicación SvelteKit en producción sin sorpresas entre SSR y CSR.

## 📏 Reglas Obligatorias

1. **Verificación Pre-Deploy:** Deben pasar en verde `pnpm check`, `pnpm build`, tests unitarios/integración (Fase 1+), E2E (Fase 4) y `pnpm audit --prod`.
2. **Adapter Explícito en Producción:** Reemplazar `@sveltejs/adapter-auto` en Fase 4 por el adapter oficial de la plataforma elegida (`@sveltejs/adapter-vercel`, `@sveltejs/adapter-cloudflare`, `@sveltejs/adapter-netlify` o `@sveltejs/adapter-node`) para evitar comportamientos implícitos.
3. **Variable `PUBLIC_API_URL`:** Apuntar a la URL HTTPS productiva de `Promiedos-NBA-BackEnd` sin barra final y confirmar que dicho origen está autorizado en `CORS_ORIGIN` del BackEnd.
4. **Preview Local Obligatorio:** Validar cambios de configuración/routing con `pnpm build && pnpm preview` antes de liberar.
5. **Sin Secretos en Bundle Cliente:** Confirmar que ninguna clave privada usa el prefijo `PUBLIC_`.
