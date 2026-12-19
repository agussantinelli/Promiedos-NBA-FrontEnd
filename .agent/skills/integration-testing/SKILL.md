---
name: integration-testing
description: Reglas para tests de integración de SvelteKit load functions y contratos HTTP con Promiedos-NBA-BackEnd.
---

# 🔗 Promiedos-NBA FrontEnd — Integration Testing

Directrices para validar el flujo completo entre las `load` functions de SvelteKit, `src/lib/services/` y los contratos JSON del BackEnd.

## 📏 Reglas Obligatorias

1. **Testing de `load` Functions:** Invocar directamente las funciones `load` de `+page.ts` / `+layout.ts` inyectando un `fetch` simulado con payloads fieles a `docs/code/04_API_ENDPOINTS.md` del BackEnd.
2. **Errores HTTP Propagados:** Verificar que respuestas `404` y `500` de la API disparen `error(status, message)` de `@sveltejs/kit` para activar `+error.svelte`.
3. **Validación de Contrato:** Asegurar que cambios en DTOs (`GameSummary`, `TeamDetail`, `PlayerStats`) no rompan las transformaciones del FrontEnd.
4. **Ubicación:** Colocar las suites en `tests/integration/<modulo>.integration.spec.ts` o junto al `+page.ts` (`+page.spec.ts`).
