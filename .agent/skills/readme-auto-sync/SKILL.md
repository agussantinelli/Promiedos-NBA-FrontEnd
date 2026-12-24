---
name: readme-auto-sync
description: Reglas para mantener sincronizados README.md, MANIFEST.md, ROADMAP.md, .agent/AGENTS.md y docs/ en Promiedos-NBA FrontEnd.
---

# 🔄 Promiedos-NBA FrontEnd — README & Docs Auto-Sync

Directrices obligatorias para mantener la documentación del FrontEnd alineada con el código real y con los documentos estratégicos centralizados en este repositorio (`MANIFEST.md` y `ROADMAP.md`, válidos para FrontEnd y BackEnd).

## 📏 Reglas de Sincronización

0. **Formato HTML Obligatorio en `README.md`:**
   - `README.md` **siempre se escribe en HTML puro** (`<h1>`, `<h2>`, `<h3>`, `<p>`, `<ul>`, `<table>`, `<pre><code>`, `<a href="...">`, `<hr/>`). Nunca mezclar sintaxis Markdown (`##`, `|---|`, `` ``` ``) dentro de `README.md`.

0b. **Sección Obligatoria en Documentos Técnicos (`docs/tech/`):**
   - Cada vez que se cree o actualice un documento dedicado a una tecnología específica en `docs/tech/` (ej.: motor Svelte 5 / SvelteKit, librerías de UI/testing), **debe comenzar obligatoriamente con la sección `## 1. Rol en el FrontEnd`** explicando qué responsabilidades cumple en el proyecto, qué límites tiene y cómo encaja con el resto de las capas.

1. **Estructura del Proyecto (`README.md` y `.agent/AGENTS.md`):**
   - **CUÁNDO:** Al crear, mover o eliminar archivos/carpetas clave en `src/`, `.agent/` o `docs/`.
   - **QUÉ HACER:** Actualizar el árbol real en `README.md` (`<pre><code>`) y en `.agent/AGENTS.md`.

2. **Sistema UI y Rutas (`docs/code/04_UI_SYSTEM.md`, `docs/code/08_ROUTES_CATALOG.md` y `README.md`):**
   - **CUÁNDO:** Al crear o modificar páginas en `src/routes/` o tokens globales en `src/app.css`.
   - **QUÉ HACER:** Actualizar la tabla de rutas y su estado (implementada vs planificada) en ambos documentos.

3. **Stack, Comandos y Conteos de Tests (`README.md`, `docs/tech/01_FRONTEND_STACK.md` y `docs/guides/02_TESTING.md`):**
   - **CUÁNDO:** Al sumar/actualizar dependencias o scripts en `package.json`, o agregar/eliminar suites de test.
   - **QUÉ HACER:** Actualizar versiones exactas, comandos y **conteos reales exactos** (Unit / Integration / E2E).

4. **Avance de Fases y Alcance (`ROADMAP.md` y `MANIFEST.md`):**
   - **CUÁNDO:** Al completar tareas listadas en el roadmap (de FrontEnd o BackEnd) o cambiar decisiones de alcance/arquitectura.
   - **QUÉ HACER:** Marcar `- [x]` en `ROADMAP.md`, refrescar su bloque *Contexto Rápido para Nuevas Sesiones*, actualizar la tabla resumen del Roadmap en `README.md`, y si cambia el alcance global, actualizar `MANIFEST.md` (ambos centralizados en este repo para FrontEnd y BackEnd).
