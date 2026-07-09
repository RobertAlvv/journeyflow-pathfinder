# UX Architecture — Pantalla "Ruta"

Entregable de diseño (sin código). Resuelve modos de pantalla, jerarquía de estados, patrones de navegación y anatomía de cada situación antes de tocar implementación.

---

## 1. Mapa de modos de pantalla

Clasificación por naturaleza del cambio en la UI. Cada situación pertenece a **una y solo una** categoría:

| Modo | Naturaleza | Situación disparadora | Reversible por el usuario |
|---|---|---|---|
| **Base** | Estado por defecto del journey | Ninguna condición especial activa | — |
| **Overlay contextual** | Muta un card existente en el journey, no interrumpe scroll | Falta <60 min para clase / racha en hito / recién desbloqueada | Sí (auto al pasar la ventana temporal) |
| **Banner persistente** | Franja fija bajo el header, journey intacto | Pago próximo a vencer (T-7 a T-1 días) | Descartable por sesión |
| **Modo bloqueado** | Reemplaza el journey por una vista de pago; header degradado | Pago vencido (T+0 en adelante) | Solo al regularizar |
| **Sección adicional** | Se agrega bajo el journey, no lo modifica | Sin clase en las próximas 72h | No dismissible como conjunto, sí ítem a ítem |
| **Modal (interrupción)** | Bloquea interacción con la pantalla | *Reservado* — solo hito de racha significativo (≥10) y celebración de etapa | Cierre explícito |

Principio rector: **el journey siempre gana el foco visual**, salvo cuando el negocio exige detener el flujo (pago vencido, hito celebratorio). Todo lo demás vive *dentro* de la narrativa del camino.

---

## 2. Anatomía por modo

### ① Modo base — Visualización del programa

**Elementos presentes:** Sticky header (título, avatar, chip de racha, chip de progreso, card de etapa activa), journey serpenteante, bottom nav.

**Tres tipos de nodo:**

**Clase completada** *(tappable)*
- Patrón de navegación: **bottom sheet** de ~85% de alto, no pantalla nueva.
  - *Justificación:* preserva el contexto del camino (el usuario mantiene su lugar de scroll y ve el mapa detrás), es dismissible con swipe-down, y evita una jerarquía de rutas que no aporta valor. Una pantalla nueva se justificaría si hubiera acciones destructivas o edición — aquí es lectura.
- Contenido mínimo del sheet (orden vertical):
  1. Eyebrow: `Clase N · Etapa X` + fecha real
  2. Título de la clase (serif itálica, mismo tratamiento que en el journey)
  3. **Estado de asistencia** con icono y color semántico: `Asistida` (oliva) / `Faltó` (arcilla) / `Justificada` (neutro)
  4. **Recursos del profesor** — lista de items con tipo (video/audio/PDF), duración, y CTA "Ver" o "Escuchar". Sin thumbnails grandes: fila compacta con icono + título + duración. Reproductor abre en overlay dentro del mismo sheet, no reemplaza vista.
  5. **Observaciones del profesor** — bloque tipográfico editorial, con nombre del profesor y firma visual (una línea sutil dorada al inicio). Si no hay observaciones: estado vacío honesto ("Tu profesor no dejó notas para esta clase").
  6. CTA secundario al pie: "Volver al camino" (cerrar sheet).
- Estado visual del nodo en el journey: círculo oliva sólido con check, sin halo. Tap feedback: leve escala.

**Clase activa o próxima** *(card actual expandida)*
- Información **irremplazable** en orden de jerarquía:
  1. Eyebrow contextual (varía por variante)
  2. Título de la clase (dominante visualmente)
  3. Logística tripleta: horario + profesor + ubicación
  4. CTA primario único (Confirmar / Entrar al aula / según variante)
- Información **secundaria** (puede omitirse si compite): objetivo, "al completar desbloquearás X", enlaces auxiliares (recursos, detalle).
- Regla: **una sola llamada de acción dominante por card**. Nada compite con el CTA.

**Clases bloqueadas**
- Se revela: **número de clase + título**. Nada más por defecto.
- *Justificación:* el título genera anticipación sin spoiler; la descripción completa quitaría motivación al llegar. El logro desbloqueado ya se comunica en la card actual como "al completar desbloquearás X", no se repite en cada nodo bloqueado.
- Patrón visual: círculo bone con borde punteado oliva-suave, título en gris cálido, sin sombra. No tappable (o tap = tooltip breve "Se desbloquea al completar la clase anterior"), evita frustración por interacción muerta.
- Excepción: la **primera** clase bloqueada tras la actual muestra un teaser corto de una línea ("Aprenderás · …") para tender el puente narrativo. Las siguientes, no.

### ② Overlay de asistencia — <60 min para la clase

**Decisión: mutación del card existente, NO popup modal.**
- *Justificación:* la clase por comenzar YA es el elemento dominante de la pantalla; un modal duplicaría foco y competería con el propio card. La contextualidad supera a la interrupción cuando el contenido a destacar ya es el hero de la vista.
- Reservamos el modal para eventos que **no viven en la pantalla** (celebración de racha, etapa completada).

**Aparición y persistencia:**
- Aparece a **T-60 min** exacto, se mantiene hasta T-0 (inicio) y muta a variante `in_progress` durante la clase.
- No se descarta manualmente — es información de valor, no publicidad.

**Si el usuario ya confirmó:**
- El card conserva el estado `starting_soon` pero:
  - El chip pulsante "Comienza en 42 min" **permanece** (información útil).
  - El CTA cambia de "Confirmar asistencia" → **"Ver ubicación"** o **"Cómo llegar"** (siguiente acción lógica).
  - Aparece una línea sutil bajo el CTA: `Asistencia confirmada · Editar` (permite deshacer con fricción baja).

**Campos que cambian vs. permanecen (variante `starting_soon`):**

| Campo | En `confirm` (base) | En `starting_soon` |
|---|---|---|
| Eyebrow | "Tu próxima sesión · Clase N" | **"Tu sesión está por comenzar"** |
| Título | ✓ mismo | ✓ mismo |
| Chip temporal | — | **"Comienza en X min"** (nuevo) |
| Logística | ✓ misma | ✓ misma |
| CTA | "Confirmar asistencia" | **"Entrar al aula" / "Cómo llegar"** |
| Bloque "al completar desbloquearás" | Visible | **Oculto** (reduce ruido en el momento crítico) |
| Enlaces auxiliares | Visibles | **Ocultos** |

### ③ Estados de pago

**Pago próximo a vencer → Banner persistente contextual (NO modal)**
- *Justificación:* el usuario está al día. Interrumpir con modal daña la relación premium. Un banner discreto bajo el sticky header cumple la función informativa sin castigar.
- Ventana de aparición: **T-7 días** antes del vencimiento.
- Ubicación: franja delgada entre el header y el journey, tono arcilla-suave sobre bone, icono + copy corto + CTA "Regularizar".
- Copy escalado por urgencia:
  - T-7 a T-4: `Tu cuota vence en X días`
  - T-3 a T-1: `Tu cuota vence en X días · Renueva para no interrumpir tu camino`
  - T-0 (día del vencimiento): copy más firme, mismo lugar, no modal aún.
- **Descartable:** sí, con "x". Reaparece:
  - Al siguiente día si aún no se regularizó.
  - Inmediatamente si T ≤ 2 días (recordatorio no ignorable las últimas 48h).
- **NO** se muestra simultáneamente el chip de `payment_due` en la card actual — el banner absorbe esa señal. Evita redundancia.

**Pago vencido → Modo bloqueado**
- El journey **se oculta**. En su lugar: una vista centrada tipo "estado de pausa".
- Elementos que **permanecen** (motivación / continuidad):
  - Sticky header con nombre del programa y **progreso de etapa actual** (barra + "X de Y clases completadas") — recuerda al usuario lo que ha construido.
  - Racha: **se conserva visible en el header pero congelada** con eyebrow `Racha en pausa`. No se resetea automáticamente (regla de negocio: 48h de gracia post-regularización para no romper la racha).
- Elementos que **se ocultan:**
  - Nodos del journey (bloqueados todos, no accesibles).
  - Sección de recomendaciones.
  - Overlay de asistencia (aunque haya clase en <60 min — sin pago no hay acceso).
- Vista de pago (contenido central):
  - Eyebrow: `Tu camino está en pausa`
  - Título editorial serif: `Renueva tu suscripción para continuar`
  - Bloque de contexto: `Llevas X clases completadas · Etapa Y en curso` (imagen mental del progreso conservado).
  - CTA dominante dorado: `Regularizar pago`
  - Enlace secundario: `Contactar a la academia`
- **Tono del copy:** directo, cálido, nunca punitivo. Evitar "bloqueado", "cancelado", "moroso". Preferir "en pausa", "renueva", "continuar tu camino". El modelo mental es **suspensión temporal**, no castigo.

### ④ Sección de recomendaciones — Sin clase en 72h

**Integración visual:**
- Aparece **debajo del último nodo visible del journey**, tras un separador tipográfico editorial:
  - Eyebrow: `Mientras tanto` (o `Para mantener el ritmo`)
  - Título serif: `Práctica sugerida para esta semana`
- Formato: **stack vertical de 2 a 3 cards** (no carrusel horizontal).
  - *Justificación:* el carrusel horizontal introduce un patrón de navegación distinto (scroll horizontal) que rompe con la columna única de la app. El stack vertical mantiene la coherencia del "scroll editorial".

**Anatomía de una tarjeta de recomendación** (orden vertical):
1. Chip de tipo: `Video` · `Audio` · `Ejercicio` · `Lectura`
2. Título (sans, medium, no serif — se diferencia sutilmente de los títulos del journey para señalar que es contenido complementario, no obligatorio)
3. Descripción corta (2 líneas máx)
4. Meta-fila: `⏱ 8 min` · `Sugerido por Diego Montes` o `Área de mejora detectada`
5. CTA texto: `Comenzar` con flecha
6. Acción sutil de dismiss (icono `x` en esquina, no botón prominente)

**Criterio de aparición:**
- Se activa cuando `próxima_clase - now > 72h`.
- Máximo **3 recomendaciones simultáneas**. Más satura y baja la percepción de curaduría.
- Priorización: (1) área de mejora detectada por instructor, (2) repaso de clase reciente con observaciones, (3) contenido de anticipación de próxima clase.

**Dismissal:**
- Individual: al descartar una tarjeta, no reaparece esa recomendación específica. Se puede reemplazar por otra si hay pool disponible.
- La sección completa **no** es dismissible como bloque — es contenido de valor, no promocional.

**Desaparición automática:**
- Cuando `próxima_clase - now ≤ 72h`, la sección **se oculta completamente**. El foco vuelve al journey y su card activa. Justificación: cerca de la clase, cualquier distracción compite con la asistencia (que es el KPI de negocio).

### ⑤ Incentivo de racha

**Ubicación:** El chip en el header **es la casa base** de la racha. No necesita más presencia permanente (evita gamificación intrusiva incompatible con el tono premium). Se enriquece por estado:

**Estados visuales del chip de racha:**

| Estado | Condición | Tratamiento |
|---|---|---|
| **Inactiva** | 0 días | Chip oculto o `Comienza tu racha` sutil |
| **Creciendo** | 1-2 días | Chip base, llama outline |
| **Consolidada** | 3-6 días | Llama fill warm |
| **Fuerte** | 7-13 días | Llama saturada + micro-pulso |
| **Excepcional** | 14-29 días | Dorado + halo suave |
| **En riesgo** | Hay clase en <24h y no confirmada | Chip cambia a tono arcilla, copy: `Tu racha depende de mañana` — se convierte en un mini-CTA que scrollea al card actual al tocarlo |
| **Rota** | Faltó a una clase | Chip degradado a gris cálido, copy: `Retomemos · Nueva racha comienza en tu próxima clase` — no se muestra el "0", se muestra el reencuadre |

**Hitos celebratorios (aparecen SOLO al alcanzarse, una vez):**
- **3 clases:** `Cuajaste el hábito` — micro-animación en el chip, sin modal.
- **5 clases:** micro-toast bajo el header por 4 segundos.
- **10 clases:** **modal celebratorio** único (ilustración serif, copy corto, un botón "Seguir"). Justificado porque es el único caso donde interrumpir suma: el usuario reconoce el logro con pausa deliberada.
- **21 clases (hábito instalado):** medalla en el detalle del perfil, no interrupción en la ruta.

**Copy en racha rota (tono):**
> *Retomemos. Faltar una clase no borra lo que ya construiste — X clases siguen en tu camino.*

Directo, no culpabilizador, ancla en lo conservado (progreso), no en lo perdido (racha).

---

## 3. Tabla de jerarquía de estados

Reglas evaluadas de arriba hacia abajo. La primera que aplica gana:

| # | Condición simultánea | Resolución |
|---|---|---|
| 1 | **Pago vencido** + cualquier otra cosa | Modo bloqueado. Se ocultan overlays, recomendaciones, celebraciones. La racha queda congelada visible. Hito de racha se difiere (se muestra al regularizar). |
| 2 | **Celebración de etapa completada** + cualquier overlay | Modal celebratorio primero. Al cerrarlo, se aplica el estado que le seguía en prioridad. |
| 3 | **Clase por comenzar (<60 min)** + banner de pago próximo | Conviven: banner arriba, card mutada a `starting_soon`. El pago próximo NO absorbe el foco de asistencia (retención > cobranza cuando la asistencia es inminente). |
| 4 | **Hito de racha (10)** + clase por comenzar | Card muta a `starting_soon` primero. El hito se dispara **al confirmar asistencia** o al día siguiente — nunca antes que la acción crítica. |
| 5 | **Clase por comenzar (<60 min)** + recomendaciones | Recomendaciones se ocultan (regla ④). Solo card activa. |
| 6 | **Banner de pago próximo** + recomendaciones | Conviven. Banner arriba, journey, luego recomendaciones. |
| 7 | **Racha en riesgo** + banner de pago próximo | Conviven en el header (chip arcilla + banner). Ambos son advertencias contextuales, ninguno interrumpe. |
| 8 | **Nuevo video en clase reciente** + card activa | La card activa mantiene su variante principal; el "nuevo recurso" se degrada a una insignia numérica en el nodo de la clase completada correspondiente (badge). No compite con la card actual. |
| 9 | **Recomendaciones** + clase completada recién con observaciones | Ambas conviven; la sección de recomendaciones incluye entre sus items una recomendación tipo "Revisa las notas de tu clase de ayer" priorizada como #1. |

Principios que resuelven casos no listados:
- **Retención inmediata (asistencia) > cobranza a futuro**.
- **Continuidad de progreso > gamificación de racha**.
- **Un solo elemento dominante por pantalla** — si dos compiten por el hero, el que ejecuta acción de negocio inmediata gana; el otro se degrada a señal secundaria (chip, badge, insignia).
- **Los modales son un recurso escaso** — solo pago vencido (bloqueo), hito racha 10, y etapa completada los ameritan.

---

## 4. Especificación — Detalle de clase completada

*(consolidada aquí para el desarrollador)*

- **Patrón:** bottom sheet 85% alto, dismiss por swipe-down o tap fuera. Preserva scroll del journey.
- **Anatomía en orden vertical:**
  1. Handle superior (indicador de swipe)
  2. Eyebrow: `Clase N · Etapa X` + fecha `Sáb, 15 mar 2026`
  3. Título serif itálica (mismo tratamiento que en el camino)
  4. Fila de asistencia: icono + `Asistida` / `Faltó` / `Justificada` (color semántico)
  5. Divisor editorial
  6. Sección `Recursos del profesor`:
     - Filas compactas: icono tipo + título + duración + CTA "Ver"
     - Estado vacío honesto si no hay
  7. Sección `Notas de tu profesor`:
     - Bloque tipográfico con línea dorada sutil al inicio
     - Firma: `— Diego Montes`
     - Estado vacío: `Tu profesor no dejó notas para esta clase`
  8. Botón secundario al pie: `Volver al camino`
- **NO** incluye: edición, comentarios del estudiante, chat. Es una vista de lectura.

---

## 5. Anatomía de tarjeta de recomendación

*(consolidada)*

**Campos:**
- Chip de tipo (Video / Audio / Ejercicio / Lectura)
- Título (sans-serif medium, diferenciado del serif del journey)
- Descripción corta (2 líneas)
- Meta: duración + origen del criterio
- CTA texto "Comenzar →"
- Dismiss sutil (`x` esquina superior derecha)

**Criterios de origen (visibles como meta):**
- `Área de mejora detectada por Diego Montes`
- `Repaso sugerido de tu última clase`
- `Preparación para tu próxima sesión`

**Aparición:** próxima clase > 72h · máx 3 tarjetas · priorizadas por profesor > repaso > anticipación.

**Dismiss:** individual, no reaparece; sección se oculta cuando faltan <72h para la próxima clase.

---

## Restricciones respetadas

- Sin código, sin componentes implementados.
- Alcance cerrado a los 5 objetivos.
- Decisiones justificadas en retención (asistencia), conversión (pago) y continuidad (racha), no solo en estética.
- Coherencia con identidad premium: modales escasos, tono cálido, gamificación editorial en vez de arcade.
