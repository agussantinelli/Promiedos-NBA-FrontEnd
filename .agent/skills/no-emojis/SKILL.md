---
name: no-emojis
description: Regla obligatoria que prohíbe terminantemente el uso de emojis en la interfaz, componentes y código de Promiedos-NBA FrontEnd, exigiendo el uso de @lucide/svelte.
---

# 🚫 Promiedos-NBA — Prohibición Absoluta de Emojis en UI y Código

Regla normativa de diseño y calidad visual para **Promiedos-NBA FrontEnd**.

## 📏 Regla Obligatoria

1. **Cero Emojis en UI y Código Productivo:** Queda terminantemente prohibido usar emojis Unicode (`🏀`, `🔥`, `📅`, `⚠️`, `🏆`, etc.) en componentes `.svelte`, textos de interfaz, estados vacíos, badges, botones o código TypeScript en `src/`.
2. **Librería Oficial de Iconos (`@lucide/svelte`):** Todo icono de interfaz debe importarse desde `@lucide/svelte` (ej.: `Calendar`, `ChevronLeft`, `ChevronRight`, `Menu`, `X`, `CalendarOff`, `Trophy`).
3. **Accesibilidad de Iconos (`accessibility`):**
   - Los iconos decorativos o acompañados de texto visible **DEBEN** llevar `aria-hidden="true"`.
   - Los botones compuestos únicamente por un icono **DEBEN** definir `aria-label` descriptivo en español.
4. **Consistencia Visual:** Usar tamaños y grosores uniformes (`size={15..20}`, `strokeWidth={1.75..2}`) respetando los tokens de color de `src/app.css`.

## ✅ Checklist de Verificación

- [ ] Ningún archivo dentro de `src/` contiene emojis Unicode.
- [ ] Todos los iconos provienen de `@lucide/svelte` con `aria-hidden="true"`.
