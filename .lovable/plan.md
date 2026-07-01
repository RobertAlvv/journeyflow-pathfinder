
# Journey — arquitectura mobile-first (React + TanStack Start)

Migración de la pantalla de recorrido académico a la arquitectura del wireframe: **Sticky Header de contexto** + **Journey continuo de clases**, en viewport móvil, reutilizando el stack ya presente (React 19, Tailwind v4, tokens en `src/styles.css`, shadcn/ui).

Aclaración: este proyecto está vacío (solo el placeholder por defecto). No existe todavía un Design System propio ni componentes previos que reutilizar, así que se establece una base mínima de tokens (paleta tierra/oliva/dorado, tipografía serif display + sans body, sombras suaves, radios generosos) alineada al wireframe adjunto, y **toda** la pantalla se construye contra esa base para que se sienta coherente desde el primer render. Nada de esta base se rediseñará después: es el DS del proyecto.

## Arquitectura funcional

Dos responsabilidades independientes, sin acoplamiento cruzado:

1. **StickyHeader** — solo contexto (marca, racha, avatar, etapa activa, progreso). Fijo durante el scroll. Deriva la etapa activa observando qué `JourneyNode` están visibles (IntersectionObserver). Nunca se inserta dentro del Journey.
2. **Journey** — solo clases. Un único camino SVG continuo, nodos alternados horizontalmente (`center → left → right → left → center → right`), tarjeta expandida en el nodo `current`. Sin `StageCard`, `StageHeader`, `StageDivider`, agrupaciones ni separadores por etapa.

## Restricción arquitectónica

El renderer del Journey **no conoce `Stage`**. Consume solo `JourneyNode[]`:

```ts
type JourneyNode = {
  id: string;
  journeyIndex: number;      // 0..N-1 continuo
  stageId: string;
  stageName: string;         // solo para que el header lo lea, no para renderizar en el camino
  lesson: Lesson;
  lane: "left" | "center" | "right";
  state: "completed" | "current" | "locked";
};
```

Un selector puro `buildJourneyNodes(program: Program): JourneyNode[]` aplana etapas → clases, calcula `lane` por `journeyIndex % patrón` y asigna `state`. El componente `Journey` recibe únicamente ese array.

## Estructura de archivos

```text
src/
  styles.css                          # tokens (paleta, tipografía, sombras, radios)
  routes/
    __root.tsx                        # head() con título/description reales + fuentes
    index.tsx                         # monta <PensumScreen />
  features/journey/
    types.ts                          # Program, Stage, Lesson, JourneyNode
    data/program.mock.ts              # mock tipado (Sămânță + etapas siguientes)
    lib/buildJourneyNodes.ts          # selector puro etapas → JourneyNode[]
    lib/useActiveStage.ts             # IntersectionObserver → stageId activo
    components/
      PensumScreen.tsx                # layout: StickyHeader + Journey + BottomNav
      StickyHeader.tsx                # marca, racha, avatar, etapa activa, progreso
      Journey.tsx                     # contenedor scroll + path SVG continuo
      JourneyPath.tsx                 # un único <svg> que dibuja la carretera
      JourneyNodeItem.tsx             # nodo (completed/current/locked) posicionado por lane
      CurrentLessonCard.tsx           # tarjeta expandida del nodo current
      BottomNav.tsx                   # Inicio/Clases/Pensum/Perfil
      FloatingActions.tsx             # botones Mapa / Meta
```

## Camino continuo

Un único `<svg>` absoluto detrás de los nodos, altura = `nodes.length * SPACING`. La `path d=""` se genera a partir de las posiciones `(x, y)` de cada nodo (x por `lane`, y por `journeyIndex`), suavizada con curvas cúbicas. Los nodos se posicionan absolutamente sobre ese mismo sistema de coordenadas, así que camino y nodos siempre coinciden y el recorrido no se reinicia por etapa.

## Sticky Header reactivo

`useActiveStage(nodeRefs)` registra cada nodo en un `IntersectionObserver` con `rootMargin` centrado en el viewport, mantiene el `stageId` del nodo más cercano al centro y lo publica vía un pequeño store local (sin sincronización imperativa desde el Journey). El header lee ese `stageId` + progreso derivado (`completadas / total` de esa etapa) y actualiza título y barra.

## Rendimiento

- `JourneyNodeItem` y `JourneyPath` envueltos en `React.memo`.
- `buildJourneyNodes` y las coordenadas del path memoizados con `useMemo`.
- Claves estables por `node.id`.
- Separación estricta datos ↔ presentación; el renderer no importa nada de `Stage`.

## Detalles visuales (una sola vez, aquí)

Tokens en `src/styles.css` (oklch): fondo hueso, oliva oscuro para `completed`/CTA, dorado luminoso para `current`, gris cálido para `locked`, texto grafito, acento ámbar para etiquetas ("ETAPA ACTIVA", "Clase N"). Tipografía: `Cormorant Garamond` (display, nombre de etapa y título de clase) + `Inter` (UI/meta), cargadas como `<link>` en el `head()` del root (Tailwind v4). Sombras suaves, radios `2xl`, tarjeta actual con borde sutil y sombra elevada. Iconografía `lucide-react` (ya disponible).

## Fuera de alcance

- Backend / persistencia (mock estático).
- Rediseño posterior de tokens.
- Cualquier `StageCard`, `StageHeader`, `StageSection`, `StageDivider` o agrupación visual por etapa.
- Múltiples SVG o caminos independientes.

## Verificación

Playwright headless en viewport 390×844: screenshot inicial (header muestra "Sămânță (Semilla)"), scroll hasta clases de la siguiente etapa y screenshot (header debe cambiar de etapa y actualizar progreso), sin errores en consola.
