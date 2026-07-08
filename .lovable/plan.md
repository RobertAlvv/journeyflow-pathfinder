
# Evolución de "Tu camino" — Gamificación + Estados Contextuales

Iteración evolutiva, no rediseño. Se mantiene la identidad Ceres (crema/oliva/dorado), la columna única scrolleable, y la jerarquía actual.

---

## 1. Sistema de estados de la tarjeta activa

La `CurrentLessonCard` deja de ser un único bloque verde-oscuro con "Confirmar asistencia" y se convierte en un componente con **variantes tipadas** (`variant: LessonCardState`). Regla dura: **cada estado añade máximo 1 elemento nuevo** (un chip *o* un banner *o* un contador — nunca dos).

Tokens nuevos en `styles.css` (compatibles con la paleta):
- `--state-amber` (clase por comenzar) — dorado ámbar cálido, deriva de `--gold`
- `--state-olive` (confirmar asistencia) — actual `--surface-dark`, sin cambios
- `--state-clay` (pago) — terracota apagado, no rojo puro, compatible con la paleta cálida
- `--state-sage` (desbloqueo) — verde salvia claro
- `--state-ink` (video nuevo) — oliva profundo con acento crema
- `--state-parchment` (examen) — crema tostada con borde oliva
- `--state-gold-bright` (etapa completada) — variante saturada de `--gold`

Ficha por estado:

| Estado | Trigger | Fondo tarjeta | Elemento único añadido | Icono | Headline (eyebrow) | Copy CTA | Animación entrada |
|---|---|---|---|---|---|---|---|
| Clase por comenzar | `startsAt - now < 60min` | `--state-amber` suave sobre oliva | Chip pulsante "Comienza en 42 min" | `Clock` | "Tu sesión está por comenzar" | **Entrar al aula** | pulso suave del chip (2.4s) |
| Confirmar asistencia | default cuando falta >60min | `--surface-dark` (actual) | — (baseline, sin extras) | — | "Tu próxima sesión · Clase N" | **Confirmar asistencia** | ninguna |
| Recordatorio de pago | cuota vencida/próxima | `--surface-dark` + borde `--state-clay` | Banner superior 1 línea | `AlertCircle` | "Tu próxima sesión · Clase N" | **Regularizar pago** (secundaria: Confirmar asistencia queda como link) | fade-in del banner (300ms) |
| Nueva clase desbloqueada | transición locked→available | `--state-sage` sobre oliva | Sello "Desbloqueada" en esquina | `Unlock` | "Nueva clase disponible" | **Comenzar clase** | scale-in del sello + halo dorado 1x |
| Nuevo video disponible | recurso agregado a clase vista | `--surface-dark` | Chip inferior "1 recurso nuevo" | `Play` | "Contenido nuevo en tu clase" | **Ver video** | fade + slide-up 12px del chip |
| Examen próximo | `nextLesson.kind === 'exam'` | `--state-parchment` con borde `--olive` | Chip "Evaluación" arriba del título | `FileText` | "Prepara tu evaluación" | **Ver temario** | ninguna (tono sobrio) |
| Etapa completada | todas las lecciones de etapa `completed` | `--state-gold-bright` (celebratorio) | Medalla circular con nombre de etapa | `Award` | "Etapa Sămânță completada" | **Comenzar Rădăcină** | confetti dorado + escala 0.96→1 del sello (única vez, ver §3) |

Todos los estados conservan la estructura editorial actual: eyebrow → título → descripción → logística → divisor → CTA → links secundarios.

---

## 2. Gamificación — jerarquía de visibilidad

Tres niveles, del más discreto al más excepcional:

**Siempre visible (header):**
- Racha (`streak`) — chip existente, se refuerza con:
  - Icono `Flame` que se llena progresivamente según días consecutivos (0/3/7/14/30)
  - Micro-pulso del icono al montar cuando la racha creció hoy (1 sola vez, 600ms)
- Barra de progreso de etapa — la actual (3px oliva). Se le añade:
  - Un punto dorado que "viaja" hasta la nueva posición cuando el % sube (transición width 500ms ya existente + dot con `translateX`)
  - Sin XP numérico explícito: el % ya es el XP implícito. No se agrega barra adicional para no saturar.

**Al completar una clase (nodo current → completed):**
- El nodo cambia de dorado a oliva con un **check-stamp**: escala 0→1 con overshoot suave (spring 220ms), + halo dorado que se expande y desvanece (700ms)
- Micro-confetti local de 6-8 partículas doradas alrededor del nodo (no pantalla completa)
- La línea punteada del `JourneyPath` entre el nodo completado y el siguiente se "rellena" de puntos oliva sólidos (stroke-dashoffset animado, 800ms)

**Momento excepcional — hito de etapa completada:**
Nuevo componente `StageMilestoneCard` que se inserta en el flujo justo después del último nodo de la etapa (mismo ancho que la current card, misma familia visual). No es modal, no interrumpe el scroll.

```text
┌─────────────────────────────┐
│  ✦ HITO ALCANZADO           │  ← eyebrow dorado
│                             │
│  Sămânță                    │  ← serif italic 30px
│  completada                 │
│                             │
│  6 clases · 12 semanas      │
│  ─────────────────────      │
│  Rădăcină te espera         │
│  [ Comenzar nueva etapa ]   │
└─────────────────────────────┘
```
- Fondo `--state-gold-bright` con arcos decorativos (misma familia que la dark card)
- Al aparecer en viewport (IntersectionObserver): confetti sutil dorado + oliva (12 partículas, gravedad suave, 1.4s), una sola vez por hito
- Persiste al hacer scroll (no desaparece), sirve como marcador editorial del recorrido

---

## 3. Micro-interacciones — guía

Todas cumplen: **duración 200–800ms, ease-out o spring suave, respeta `prefers-reduced-motion`**.

| Momento | Animación | Duración | Propósito |
|---|---|---|---|
| Completar clase | check-stamp + halo dorado en nodo | 220 + 700ms | feedback físico de logro |
| Completar clase | 6–8 partículas doradas locales | 900ms | recompensa contenida |
| Completar clase | path punteado → sólido hasta siguiente nodo | 800ms | progreso visible |
| Racha aumenta hoy | pulso del `Flame` en el chip | 600ms, 1x | refuerzo del hábito |
| % de etapa sube | width del bar + dot dorado deslizándose | 500ms | continuidad |
| Hito de etapa | confetti dorado+oliva al entrar en viewport | 1.4s, 1x | celebración editorial |
| Desbloqueo de clase | scale-in del sello "Desbloqueada" + halo 1x | 400ms | claridad del cambio de estado |
| Clase por comenzar | pulso del chip "Comienza en X min" | loop 2.4s | urgencia sin ansiedad |
| Video nuevo | slide-up 12px + fade del chip inferior | 300ms | descubrimiento silencioso |
| Recordatorio de pago | fade-in del banner | 300ms | serio, no alarmante |

Confetti: implementado con partículas SVG/DOM ligeras (sin librería), colores `--gold`, `--gold-soft`, `--olive-soft`. Nunca a pantalla completa — siempre acotado al componente que celebra.

---

## Cambios técnicos

**Tipos** (`src/features/journey/types.ts`)
- `LessonCardState = 'starting_soon' | 'confirm' | 'payment_due' | 'unlocked' | 'new_video' | 'exam' | 'stage_completed'`
- Añadir a `Lesson`: `startsAt?: string`, `kind?: 'class' | 'exam'`, `newResources?: number`
- Nuevo tipo `PaymentStatus = { due: boolean; label: string }` en `Program`
- Nuevo tipo `StageMilestone` derivado en `buildJourneyNodes`

**Mock** (`program.mock.ts`)
- Añadir `startsAt`, `paymentStatus`, un `kind: 'exam'` de ejemplo, y variantes para poder previsualizar cada estado

**Componentes**
- `CurrentLessonCard.tsx` — refactor a switch por `variant`, mismos slots editoriales, solo cambia el "elemento único" añadido, el color y el CTA
- `JourneyNodeItem.tsx` — añadir animación `data-just-completed` (props opcional) para el stamp + halo + partículas
- `JourneyPath.tsx` — soporte para `filledUpToIndex` que anima el `stroke-dashoffset` del segmento completado
- `StickyHeader.tsx` — llama de racha progresiva + dot en la barra de progreso
- **Nuevo** `StageMilestoneCard.tsx` — se inyecta en `Journey.tsx` entre el último nodo de una etapa completada y el primero de la siguiente
- **Nuevo** `useConfetti.ts` — hook reutilizable para partículas locales (sin librería)
- `Journey.tsx` — recalcula spacing cuando hay un `StageMilestoneCard` intercalado (bump equivalente a `CURRENT_EXTRA_AFTER`)

**Estilos** (`styles.css`)
- Añadir los 7 tokens de estado listados en §1
- Keyframes: `stamp-in`, `halo-out`, `flame-pulse`, `chip-pulse`, `dot-glide`
- Respetar `@media (prefers-reduced-motion: reduce)` — todas las animaciones se degradan a `opacity` simple

**Sin cambios**
- Estructura del recorrido, navegación, `BottomNav`, tipografías, radios, sombras base
- No se introduce ninguna librería nueva (ni framer-motion, ni canvas-confetti) — todo con CSS + pequeñas utilidades

---

## Orden de implementación sugerido

1. Tokens + tipos + mock ampliado (base para todo lo demás)
2. Variantes de `CurrentLessonCard` (los 7 estados)
3. Animaciones del nodo al completar + path rellenable
4. Refuerzo de racha + dot en barra de progreso
5. `StageMilestoneCard` + confetti local
6. QA con `prefers-reduced-motion` y viewport 390×844
