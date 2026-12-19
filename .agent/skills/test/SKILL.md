---
name: test
description: Estándares y buenas prácticas para tests unitarios con Vitest y Testing Library Svelte en Promiedos-NBA FrontEnd.
---

# 🧪 Promiedos-NBA FrontEnd — Unit Testing

Directrices para escribir tests unitarios rápidos y confiables (a aplicar desde la configuración de Vitest en Fase 1).

## 📏 Reglas Obligatorias

1. **Stack Oficial:** **Vitest** para lógica pura (`src/lib/utils/`, `src/lib/services/`) y **`@testing-library/svelte`** (con `jsdom`/`happy-dom`) para componentes Svelte 5.
2. **Testear Comportamiento, No Implementación:** En componentes, consultar por roles accesibles (`getByRole`, `getByLabelText`, `getByText`), reforzando automáticamente la accesibilidad WCAG 2.1.
3. **Servicios Aislados:** Mockear `fetch` inyectado (`load`'s `fetch` o `vi.fn()`) en `src/lib/services/*.spec.ts`, validando respuestas `200`, `404`, `500` y fallos de red/timeout.
4. **Utilidades Deterministas:** Cubrir casos borde de formateo NBA (horarios, prórrogas, `0` partidos, valores `null`/`undefined`).
5. **Conteos Reales:** Mantener los conteos exactos (Unit / Integration / E2E) sincronizados en `README.md` y `docs/guides/02_TESTING.md`.
