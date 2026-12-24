# 🧩 Catálogo y Organización de Componentes — FrontEnd

> **Documento:** `docs/code/09_COMPONENTS_CATALOG.md` · **Repositorio:** `Promiedos-NBA-FrontEnd`

---

## 1. Filosofía de Granularización (Fase 13)

A partir de la **Fase 13** (`file-size-and-modularization`), el FrontEnd adopta una arquitectura estrictamente modular para evitar archivos `+page.svelte` monolíticos:

- **Límites de tamaño:** Blando `500` líneas / Duro `700` líneas por archivo `.svelte` o `.ts`.
- **Responsabilidad única:** Las rutas (`src/routes/**/+page.svelte`) orquestan el estado de navegación, filtros de URL o tabs, y delegan cada bloque visual a componentes específicos dentro de `src/lib/components/<dominio>/`.
- **Estilos compartidos (`src/app.css`):** Clases base reutilizables (`.ui-panel`, `.ui-segmented`, `.ui-segmented__btn`, `.ui-sr-only`) y tokens CSS globales viven en `src/app.css`, evitando duplicar CSS idéntico en múltiples componentes.
- **Svelte 5 Runes Mode:** Todos los componentes usan `$props()`, `$state()`, `$derived()` y snippets (`{@render ...}`), sin sintaxis legacy de Svelte 4.
- **Zero Emojis (`no-emojis`):** Toda la iconografía proviene de `@lucide/svelte` o SVG nativo accesible.

---

## 2. Mapa Completo de Directorios (`src/lib/components/`)

```text
src/lib/components/
├── common/          # Primitivas de UI transversales (7 componentes)
├── layout/          # Estructura global de la aplicación (2 componentes)
├── widgets/         # Bloques reutilizables de contenido NBA (5 componentes)
├── games/           # Detalle de partido y previa (3 componentes)
├── standings/       # Tabla de posiciones, divisiones y Playoff Bracket (4 componentes)
├── stats/           # Líderes estadísticos y MVP Tracker (2 componentes)
├── teams/           # Ficha de franquicia, plantel, historia, estadio y leyendas (8 componentes)
├── players/         # Ficha personal, bio, promedios, premios y trayectoria (6 componentes)
└── palmares/        # Archivo histórico de campeones y premios NBA/ABA (4 componentes)
```

Total: **41 componentes Svelte 5** organizados en **9 carpetas**.

---

## 3. Detalle por Carpeta y Componente

### 3.1 `common/` — Primitivas UI Transversales
| Componente | Responsabilidad |
|---|---|
| `BackLink.svelte` | Enlace de retorno accesible con flecha `@lucide/svelte` y área táctil `>= 44px`. |
| `Badge.svelte` | Insignia semántica reutilizable (conferencia, división, estado en vivo, premios). |
| `EmptyState.svelte` | Estado vacío uniforme cuando una búsqueda, fecha o pestaña no posee registros. |
| `ErrorBanner.svelte` | Alerta visual controlada con mensaje en español y botón opcional de reintento. |
| `PageHeader.svelte` | Cabecera estándar de sección con título, subtítulo descriptivo y slot opcional de acciones. |
| `SkeletonCard.svelte` | Placeholder animado de carga para prevenir layout shifts durante fetch/hidratación. |
| `TeamLogo.svelte` | Renderiza el escudo oficial de la franquicia con tamaños configurables y fallback seguro. |

### 3.2 `layout/` — Estructura Global
| Componente | Responsabilidad |
|---|---|
| `Navbar.svelte` | Barra de navegación principal de 5 pestañas (`Partidos`, `Posiciones`, `Líderes`, `Noticias`, `Palmarés`) con menú móvil accesible. |
| `Footer.svelte` | Pie de página institucional con enlaces rápidos y atribución del ecosistema Promiedos NBA. |

### 3.3 `widgets/` — Widgets NBA Reutilizables
| Componente | Responsabilidad |
|---|---|
| `ScoreCard.svelte` | Tarjeta de partido con estado en vivo (`LIVE` arriba a la derecha), parciales, canales oficiales y diseño especial según fase (Regular, Play-In, Playoffs, Finales). |
| `DateNavigator.svelte` | Selector de fecha con calendario desplegable custom, botones anterior/siguiente y soporte de huso horario argentino. |
| `BoxscoreTable.svelte` | Tabla responsiva de boxscore individual por equipo con fotos circulares, métricas (`MIN`, `PTS`, `REB`, `AST`, `ROB`, `TAP`, `STK`, `+/-`) y sección colapsable *No jugaron*. |
| `DailyFactWidget.svelte` | Tarjeta de *Dato del día* en el dashboard principal con acceso directo a crónicas relacionadas. |
| `NewsFeedWidget.svelte` | Feed compacto de últimas noticias RSS NBA con enlace al portal completo `/news`. |

### 3.4 `games/` — Detalle de Partido (`/games/[id]`)
| Componente | Responsabilidad |
|---|---|
| `GameMatchupHeader.svelte` | Marcador principal del encuentro, estado en vivo, parciales por cuarto, estadio y señales de TV/streaming. |
| `GameTeamComparison.svelte` | Comparativa estadística equipo vs. equipo (porcentajes de tiro, rebotes, asistencias, pérdidas y puntos en la pintura). |
| `GamePreviewPanel.svelte` | Previa de partidos programados con racha y últimos 5 encuentros de cada franquicia. |

### 3.5 `standings/` — Posiciones y Playoffs (`/standings`)
| Componente | Responsabilidad |
|---|---|
| `StandingsTable.svelte` | Tabla de posiciones por conferencia (`Este`, `Oeste`, `Ambas`) con zonas de clasificación a Playoffs/Play-In e insignia `NBA Cup`. |
| `StandingsDivisionsGrid.svelte` | Grilla de las 6 divisiones NBA con récord y diferencia de juegos. |
| `PlayoffBracketView.svelte` | Cuadro completo de Play-In y Playoffs (desktop unificado Este/Oeste y selector por conferencia en mobile), con banner explicativo de proyección temporal hasta el cierre de los 82 partidos. |
| `PlayoffMatchupCard.svelte` | Tarjeta compacta de serie/llave del bracket con seeds, abreviaturas y estado del cruce. |

### 3.6 `stats/` — Líderes y MVP Tracker (`/stats`)
| Componente | Responsabilidad |
|---|---|
| `StatsLeadersPanel.svelte` | Selector de 8 métricas (`PPG`, `APG`, `RPG`, `STK`, `SPG`, `BPG`, `TC%`, `3P%`) y tabla de líderes de temporada. |
| `MvpTrackerPanel.svelte` | Ranking **MVP Tracker** con algoritmo propio de Promiedos NBA, elegibilidad de partidos, fila destacada del líder actual y explicación transparente del modelo. |

### 3.7 `teams/` — Franquicias (`/teams/[id]`)
| Componente | Responsabilidad |
|---|---|
| `TeamHero.svelte` | Cabecera de franquicia con escudo, ciudad, nombre y badges alineados (conferencia, división y campeonatos). |
| `TeamRecentGamesPanel.svelte` | Lista de últimos 5 partidos con resultado, rival y enlace al boxscore. |
| `TeamRosterPanel.svelte` | Plantel vigente con fotos circulares, dorsal, posición y acceso al perfil de cada jugador. |
| `TeamLegendsPodium.svelte` | Podio **Mejor Jugador + Top 3 Leyendas** de la franquicia con etapas, logros y reseña en español. |
| `TeamIconicSquads.svelte` | Tarjetas de **Equipos Históricos** icónicos del club con récord, coach, quinteto titular centrado, sexto hombre y momento insignia. |
| `TeamHistoryTab.svelte` | Pestaña *Historia* completa: resumen histórico, mudanzas/relocalizaciones, galería de escudos vintage locales (`PNG`), dorsales retirados y rivalidades. |
| `TeamFranchiseDetails.svelte` | Ficha técnica de la franquicia (fundación, récord histórico, títulos de conferencia/división y coach actual). |
| `TeamArenaTab.svelte` | Pestaña *Estadio* con ficha del pabellón, capacidad, mapa embebido de OpenStreetMap y acceso al mapa interactivo `/teams/map`. |

### 3.8 `players/` — Jugadores (`/players/[id]`)
| Componente | Responsabilidad |
|---|---|
| `PlayerHero.svelte` | Cabecera del jugador con foto circular (fallback a iniciales), dorsal, posición completa (`Guard`, `Forward`, `Center`), equipo actual y badges de palmarés agrupados. |
| `PlayerBioCard.svelte` | **Ficha Personal** curada con lugar de nacimiento, nacionalidad, altura, peso, envergadura, mano hábil (`Diestro`/`Zurdo`), Draft, universidad y experiencia NBA. |
| `PlayerStatsPanel.svelte` | Promedios de la temporada regular vigente y últimos partidos registrados. |
| `PlayerAwardsTab.svelte` | Vitrina detallada de premios individuales agrupados por categoría y años. |
| `PlayerTrajectoryTab.svelte` | Línea de tiempo por franquicia y temporada (etapa actual destacada + etapas históricas). |
| `PlayerHistoryShowcase.svelte` | Vitrina compacta de hitos históricos en la pestaña resumen del jugador. |

### 3.9 `palmares/` — Archivo Histórico NBA/ABA (`/palmares`)
| Componente | Responsabilidad |
|---|---|
| `ChampionsRankingView.svelte` | Ranking histórico de franquicias campeonas con desglose NBA y ABA. |
| `ChampionsTimelineView.svelte` | Cronología de finales `1947–2026` con campeón, subcampeón, resultado, Finals MVP y planteles completos desplegables (quinteto titular y rotación). |
| `AwardRankingView.svelte` | Tabla de máximos ganadores históricos por galardón (`MVP`, `FMVP`, `DPOY`, `ROY`, `6MOY`, `MIP`, `All-Star`, `All-NBA`, `All-Defensive`, `Hall of Fame`). |
| `AwardChronologyView.svelte` | Listado cronológico año por año de cada premio o clase del Hall of Fame. |

---

## 4. Composición en Rutas (`src/routes/`)

| Ruta | Archivo | Componentes Principales Compuestos |
|---|---|---|
| `/` | `+page.svelte` | `DateNavigator`, `ScoreCard`, `DailyFactWidget`, `NewsFeedWidget` |
| `/standings` | `standings/+page.svelte` | `PageHeader`, `StandingsTable`, `StandingsDivisionsGrid`, `PlayoffBracketView` |
| `/stats` | `stats/+page.svelte` | `PageHeader`, `StatsLeadersPanel`, `MvpTrackerPanel` |
| `/games/[id]` | `games/[id]/+page.svelte` | `BackLink`, `GameMatchupHeader`, `GameTeamComparison`, `BoxscoreTable`, `GamePreviewPanel` |
| `/teams/[id]` | `teams/[id]/+page.svelte` | `BackLink`, `TeamHero`, `TeamRecentGamesPanel`, `TeamRosterPanel`, `TeamLegendsPodium`, `TeamIconicSquads`, `TeamHistoryTab`, `TeamFranchiseDetails`, `TeamArenaTab` |
| `/players/[id]` | `players/[id]/+page.svelte` | `BackLink`, `PlayerHero`, `PlayerBioCard`, `PlayerStatsPanel`, `PlayerAwardsTab`, `PlayerTrajectoryTab`, `PlayerHistoryShowcase` |
| `/palmares` | `palmares/+page.svelte` | `PageHeader`, `ChampionsRankingView`, `ChampionsTimelineView`, `AwardRankingView`, `AwardChronologyView` |
| `/teams`, `/teams/map`, `/teams/[id]/games`, `/players`, `/news`, `/history/stories` | Subrutas dedicadas | Componen primitivas de `common/` (`PageHeader`, `TeamLogo`, `Badge`, `EmptyState`, `BackLink`) + SVG/mapa o feeds específicos |
