
# Pensum — pasada de fidelidad visual 100%

Objetivo: que Pensum se sienta diseñada por el mismo autor que Inicio y Detalle de Clase. Nada de rediseño funcional, sin cambiar navegación, jerarquía, componentes lógicos, orden ni contenido. Sólo lenguaje visual.

## 1. Sistema de diseño extraído de las referencias (única fuente de verdad)

Antes de tocar Pensum, congelo los patrones que aparecen en las dos pantallas de referencia. Todo lo que se aplique debe salir de aquí.

**Paleta** (ya en tokens, ajusto valores para calcarlos):
- `--background` hueso cálido (bone) muy claro
- `--card` blanco cálido con contorno casi invisible
- `--foreground` grafito verdoso oscuro (no negro)
- `--olive` verde oliva profundo, casi negro-verde — usado en la **card oscura destacada**, iconos activos, progress fill, texto de marca
- `--olive-soft` oliva medio para acentos secundarios y "ETAPA ACTIVA"
- `--gold` dorado arena — CTA principal, fills de progreso, avatar del usuario
- `--gold-soft` dorado pálido para chips (`12 días`), fondos de "recomendado hoy"
- `--ember` no se usa como rojo/naranja fuerte: en refs los labels en mayúsculas espaciadas son **oliva-soft o dorado apagado**, no ámbar. Retiro el uso ember en labels.
- Éxito (asistencia +8%) verde bosque discreto — sólo si se necesita
- Sin gradientes, sin brillos, sin glows.

**Tipografía**:
- Display serif itálica (Cormorant) para: nombre del usuario/etapa/título de sesión (mayúscula inicial, tamaño grande, tracking normal). Confirmar itálica sólo en títulos principales.
- Sans (Inter) para todo lo demás.
- Labels: **mayúsculas con tracking amplio (~0.14em)**, peso medium, tamaño 10–11px, color oliva-soft o muted. Nunca ember.
- Cuerpos 14–15px, line-height generoso.

**Espaciado / ritmo**:
- Márgenes laterales 20–24px (`px-5`/`px-6`).
- Padding interno de cards 20–24px.
- Separación entre bloques verticales 24–32px.
- Mucho aire arriba y abajo dentro de cada card.

**Bordes / radios**:
- Cards grandes: ~28px (`rounded-3xl`/`rounded-[28px]`).
- Chips y pills: fully rounded.
- Botones: fully rounded (pill) — NO rectangulares con esquinas suaves.
- Bordes casi imperceptibles (`border-border/40`) o sin borde con sombra suave.

**Sombras**:
- Una sola sombra base muy difusa y baja opacidad (`0 10px 30px -18px rgba(...)`).
- Nada de anillos, glows, ni sombras dobles.
- Card oscura: sin sombra, se apoya sola.

**Iconografía**:
- Lucide, stroke 1.75, tamaño 16–20px, color muted por defecto.
- Iconos con contenedor: círculo blanco con sombra muy suave.

**Componentes tipo de las refs (a reusar en Pensum)**:
- **Card oscura destacada** (fondo oliva profundo, texto crema, CTA dorado pill, chip semi-transparente arriba a la izquierda con label en oliva-soft).
- **Card clara** (fondo card, radio grande, label en mayúsculas espaciadas + título serif + contenido).
- **Chip informativo** (fondo dorado-suave o beige, icono + valor + etiqueta).
- **Progress bar** finita (2px), fondo `secondary`, fill oliva o dorado, sin animación aparatosa.
- **Pill/badge "ETAPA ACTIVA"** con icono + texto en mayúsculas.
- **Bottom nav** minimal: icono + label en mayúsculas espaciadas, sin punto ember bajo el activo (las refs usan sólo un punto neutro pequeño y el icono más marcado).

## 2. Aplicación a Pensum

Mantengo componentes existentes (`StickyHeader`, `Journey`, `JourneyPath`, `JourneyNodeItem`, `CurrentLessonCard`, `BottomNav`, `FloatingActions`) y su composición. Sólo cambia estilo.

### `src/styles.css`
- Ajustar `--background`, `--card`, `--foreground`, `--olive`, `--gold`, `--gold-soft`, `--path`, `--path-dash` para calcar las capturas.
- Redefinir `--shadow-soft` como sombra única, muy difusa y baja opacidad. Eliminar `--shadow-lifted` fuerte y `--shadow-glow` (el "current" no lleva halo). Reemplazar por variantes suaves.
- Añadir tokens de superficie oscura: `--surface-dark` (oliva profundo), `--surface-dark-foreground` (crema).
- Retirar `oklch(...)` inline en gradientes de nodo current.

### `StickyHeader`
- Alinear con Inicio: barra superior más aireada, marca en display serif (no tracking gigante), avatar circular con iniciales sobre fondo dorado-suave (mismo tratamiento que ref).
- "Racha" convertida en **chip beige** con icono + número + label — mismo componente visual que `12 días` / `5 prácticas` en la ref de Inicio.
- Strip de contexto: card clara con label mayúsculas espaciadas ("ETAPA ACTIVA"), título serif itálico de la etapa, línea meta muted, progress finito. Sin ember, sin ring, sin sombra elevada.

### `Journey` + `JourneyPath`
- El camino se integra al fondo: stroke más fino (~18px cuerpo, 28px cushion opaco ~35%), color `--path` casi mimético con el fondo, dash central más discreto o eliminado. Sin filter blur externo (o muy leve).
- Sin cambios de layout ni de posicionamiento (serpenteo intacto).

### `JourneyNodeItem`
- **Completed**: círculo oliva profundo, check crema, sin anillo dorado; sombra base única.
- **Current**: círculo dorado plano (sin gradiente ni glow), número en display serif, borde interno crema muy sutil. Anillo exterior beige finito, no glow.
- **Locked**: círculo `card` con borde `border/60`, icono lock muted; sin ring extra.
- Labels laterales: "CLASE N" en label mayúscula espaciada oliva-soft; título en sans 13px medium; meta en muted 11px con icono lucide 12px.

### `CurrentLessonCard` (hereda de la card de "Tu próxima sesión")
- Convertir en la **card oscura destacada** oliva profundo con:
  - chip "PRÓXIMA SESIÓN" arriba en oliva-soft
  - título serif crema
  - meta (horario / profesor / salón) en crema atenuado
  - CTA pill dorado "Confirmar asistencia" / "Ver clase"
- Mantiene toda la información actual (horario, teacher, location, objetivo, attendance). El bloque "objetivo actual" pasa a un divisor sutil dentro de la misma card oscura.
- Ancho igual al del contenido de la pantalla en su punto de anclaje del nodo current, respetando el layout serpenteante (se posiciona bajo el nodo current, como ya hace).

### `BottomNav`
- Igualar a la ref: icono lucide + label mayúscula tracking amplio, activo con icono más marcado y punto neutro pequeño (no ember). Borde superior casi invisible.

### `FloatingActions`
- Retirar. Las refs no muestran FABs. Si se quieren mantener por lógica, dejarlos ocultos por defecto (fuera de alcance de esta pasada), pero por defecto los quito de la pantalla porque introducen ruido que rompe la sensación premium.

### `PensumScreen`
- Márgenes laterales `px-5`, ritmo vertical `space-y-6`/`space-y-8`, fondo `background` plano.
- Mensaje "Desliza para explorar tu camino" en label mayúscula espaciada muted, sin animación bounce marcada.

## 3. Fuera de alcance

- Cambios de navegación, flujo, lógica de estados, datos mock, comportamiento del `IntersectionObserver`, arquitectura de tipos.
- Añadir componentes nuevos que no existan en las refs.
- Modo oscuro (las refs son claras).
- Backend.

## 4. Verificación

Playwright headless 390×844:
1. Screenshot inicial: header debe leerse como la ref de Inicio (marca serif, chip racha beige, avatar dorado); card de contexto con "ETAPA ACTIVA".
2. Screenshot con nodo current visible: la card actual debe ser oscura oliva con CTA pill dorado, réplica visual de "Tu próxima sesión".
3. Scroll hasta cambio de etapa: header actualiza sin cambiar identidad visual.
4. Comparar contra las dos capturas de referencia lado a lado; ajustar tokens hasta calzar en color, radios, sombras, tipografía y ritmo.
5. Sin errores en consola, sin cambios en tests existentes.
