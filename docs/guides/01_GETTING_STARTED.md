# 🚀 Getting Started — Setup Local del FrontEnd

> **Documento:** `docs/guides/01_GETTING_STARTED.md`

---

## 1. Requisitos Previos

| Herramienta | Versión Mínima | Verificación |
|---|---|---|
| **Node.js** | `>= 22.x` | `node -v` |
| **pnpm** | `>= 9.x` | `pnpm -v` |
| **Git** | Cualquier versión moderna | `git --version` |
| **`Promiedos-NBA-BackEnd`** | Opcional en Fase 0 · Requerido desde Fase 1 | `curl http://localhost:3000/health` |

---

## 2. Instalación Paso a Paso

### Paso 1 — Clonar e instalar dependencias
```bash
git clone https://github.com/agussantinelli/Promiedos-NBA-FrontEnd.git
cd Promiedos-NBA-FrontEnd
pnpm install
```

### Paso 2 — Configurar variables de entorno (`.env` — requerido desde Fase 1)
Crear `.env` en la raíz del proyecto (ignorado por git):
```env
PUBLIC_API_URL=http://localhost:3000
```

### Paso 3 — Verificar tipos y accesibilidad estática
```bash
pnpm check
```

### Paso 4 — Levantar el servidor de desarrollo
```bash
pnpm dev
```
Aplicación disponible en `http://localhost:5173`.

---

## 3. Trabajo en Paralelo con el BackEnd

1. En `../Promiedos-NBA-BackEnd`, levantar la API con `pnpm dev` (`http://localhost:3000`) asegurando `CORS_ORIGIN=http://localhost:5173`.
2. En `Promiedos-NBA-FrontEnd`, levantar la web con `pnpm dev` (`http://localhost:5173`).

---

## 4. Comandos Útiles del Día a Día

- `pnpm dev` — Inicia Vite con HMR en `localhost:5173`.
- `pnpm check` — Ejecuta `svelte-kit sync` y `svelte-check`.
- `pnpm check:watch` — Verificación de tipos y A11y continua.
- `pnpm build` — Genera el build optimizado de producción.
- `pnpm preview` — Sirve localmente el build de producción.
