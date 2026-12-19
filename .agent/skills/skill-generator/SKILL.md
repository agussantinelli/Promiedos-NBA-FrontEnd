---
name: skill-generator
description: Herramienta para crear nuevas skills siguiendo el estándar del proyecto Promiedos-NBA FrontEnd.
---

# 🛠️ Promiedos-NBA FrontEnd — Skill Generator

Usá esta skill cada vez que necesites crear una nueva directriz normativa para el FrontEnd.

## 📝 Instrucciones

1. **Ubicación:** `.agent/skills/<nombre-kebab-case>/SKILL.md`.
2. **Frontmatter YAML obligatorio:** Incluí `name` (igual al nombre de carpeta) y `description` (una línea clara).
3. **Atomicidad:** Cada skill aborda una especialidad puntual (Svelte 5, A11y, testing, seguridad, deploy, etc.).
4. **Registro obligatorio:** Al crear una skill, registrala inmediatamente en:
   - `.agent/skills/global-skills/SKILL.md`
   - `.agent/AGENTS.md` (tabla del catálogo numerado)
   - `README.md` (árbol de archivos si cambió)

## 📄 Plantilla Estándar

```markdown
---
name: <nombre-kebab-case>
description: <Una línea describiendo el propósito y cuándo aplicarla>.
---

# <Emoji> Promiedos-NBA FrontEnd — <Título>

<Descripción breve del propósito de esta skill.>

## 📏 Reglas Obligatorias

1. **Regla 1:** ...
2. **Regla 2:** ...

## ✅ Checklist de Verificación

- [ ] ...
```
