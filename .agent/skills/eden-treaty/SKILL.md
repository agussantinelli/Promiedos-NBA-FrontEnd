---
name: eden-treaty
description: Regla obligatoria que exige usar Eden Treaty (createApiClient + unwrapEdenResponse) en cada llamada HTTP de Promiedos-NBA FrontEnd, prohibiendo fetch crudo.
---

# 🤝 Promiedos-NBA FrontEnd — Uso Obligatorio de Eden Treaty

Directriz normativa para toda comunicación HTTP entre `Promiedos-NBA-FrontEnd` y `Promiedos-NBA-BackEnd`.

## 📏 Reglas Obligatorias

1. **Prohibido `fetch` Crudo:** Ningún archivo en `src/lib/services/`, `src/routes/` o `src/lib/components/` puede invocar `fetch(...)` directamente ni construir URLs manualmente para llamar a la API.
2. **Cliente Eden Treaty en Cada Llamada:** Todo método en `src/lib/services/` **DEBE** instanciar el cliente mediante `createApiClient(options)` y procesar la respuesta con `unwrapEdenResponse(...)` desde `src/lib/api/client.ts`:
   - Nunca guardar una instancia global compartida de `treaty(...)`, para garantizar que cada llamada reciba el `fetchFn` context-aware de `load({ fetch })` sin mezclar cabeceras ni estado entre requests SSR concurrentes.
3. **Contrato Tipado (`src/lib/api/contract.ts`):** Al incorporar nuevos endpoints en el BackEnd, registrar su firma en `PromiedosApi` antes de consumirlos desde `src/lib/services/`.
4. **Preservación de Fechas y Entorno:** Mantener `parseDate: false` en `treaty()` (para conservar fechas `YYYY-MM-DD` como `string`) y leer `PUBLIC_API_URL` exclusivamente desde `.env` (`env-config`).

## ✅ Checklist de Verificación

- [ ] Cero llamadas directas a `fetch(...)` fuera de `src/lib/api/client.ts`.
- [ ] Cada método en `src/lib/services/` usa `createApiClient(options)` y `unwrapEdenResponse(...)`.
- [ ] Nuevos endpoints registrados en `src/lib/api/contract.ts`.
