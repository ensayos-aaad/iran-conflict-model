# Línea de investigación post-cierre — evaluación del método ICM

**Iniciada:** 9–10 de octubre de 2026, durante y después del seguimiento extraoficial S15.
**Estado:** en construcción. El prerregistro (`protocolo-evaluacion-cierre-2026.md`) se **congeló el 25 de octubre de 2026** ([OSF](https://osf.io/xtrc8), etiqueta `prerregistro-2026-10-25`).

## Qué es esto

El modelo ICM está cerrado (v0.2.0, S13, 7 de junio de 2026), y nada de esta carpeta reabre ni corrige ese registro. Esta carpeta abre otra cosa: **una línea de investigación sobre el método**, no sobre el conflicto. La pregunta ya no es qué pasará con Irán, sino:

> **¿La dialéctica humano-IA estructurada produce conciliencia genuina (hipótesis que aciertan en hechos nuevos de otros dominios) o falsa conciliencia (coherencia narrativa que no se sostiene)?**

El objetivo declarado del operador es poder sacar conclusiones con respaldo al cierre de 2026, **incluida la conclusión de que el trabajo fue "humo"**, y hacerlo con estrictez ética en el uso de la IA.

## Casos de estudio

| Caso | Dominio | Duración | Estado | Repositorio |
|---|---|---|---|---|
| ICM — Iran Conflict Model | Geopolítica (guerra EEUU-Israel-Irán) | 98 días + seguimientos S14, S15… | Abierto: se evalúa al 31 dic 2026 | este repositorio |
| CEM — Colombia Electoral Model ("ICM Lite") | Elecciones (segunda vuelta Colombia 2026) | 21 días | **Resuelto: el modelo se equivocó** | [ensayos-aaad/modelo-electoral-colombia](https://github.com/ensayos-aaad/modelo-electoral-colombia) |

## Documentos

| Archivo | Contenido | Estado |
|---|---|---|
| [estado-del-arte.md](estado-del-arte.md) | Literatura relacionada, en ocho líneas | Borrador: las referencias con † deben verificarse |
| [marco-conceptual.md](marco-conceptual.md) | Conciliencia, el ciclo de Peirce, sesgo de automatización, detección de señales, lazo cerrado y disciplinas | Borrador |
| [patrones-candidatos.md](patrones-candidatos.md) | 12 patrones de diseño latentes del protocolo, con su evidencia | Borrador |
| [linea-de-procesos.md](linea-de-procesos.md) | El ICM, el CEM y los seguimientos como una línea de procesos, con su modelo de características y sus restricciones | Borrador |
| [caso-cem.md](caso-cem.md) | El CEM como segundo caso: resultado, puntaje y lecciones | Borrador |
| [protocolo-evaluacion-cierre-2026.md](protocolo-evaluacion-cierre-2026.md) | **Prerregistro** | **Congelado el 25 oct 2026**: etiqueta `prerregistro-2026-10-25`, [registro en OSF](https://osf.io/xtrc8) y [sello de OpenTimestamps](sello-prerregistro-2026-10-25/LEEME.md). No se edita más |
| [linea-base-k26n-2026-10.md](linea-base-k26n-2026-10.md) | Inventario de la conducta de Netanyahu del 6 al 25 oct, línea base de K26-N, más el contexto de EEUU antes de las midterms | 25 oct; se congela con el prerregistro |
| [precios-mercado-2026-10-25.md](precios-mercado-2026-10-25.md) | Precios de mercado de referencia (sección 6.5 del prerregistro) | 25 oct; se congela con el prerregistro |
| [registro-errores.csv](registro-errores.csv) | Quién detectó y quién corrigió cada error | 55 filas al 21 nov (E01–E55); solo se agregan filas |
| [especificacion-protocolo.md](especificacion-protocolo.md) | El protocolo de seguimiento especificado como artefacto | SEG v1.0 (10 oct) |
| [diseno-experimento-ab.md](diseno-experimento-ab.md) | La S16 en dos brazos: Claude solo frente al protocolo completo. Gemini no puede ser un brazo, porque es el segundo evaluador | **Congelado el 1 nov 2026** (etiqueta `diseno-ab-2026-11-01`), después de dos rondas de revisión de ChatGPT. Brazo A el 9 nov; brazo B = S16 el 9 nov; moneda X/Y el 9 nov |
| [ab-s16/](ab-s16/) | Material del experimento A/B: preguntas comunes, brazo A (no se abre hasta enero), registro del día C y clave X/Y (nunca se entrega a Gemini) | Cerrado el 9 nov 2026 |
| [inventario-k26n-posterior-2026-11.md](inventario-k26n-posterior-2026-11.md) | Inventario de la conducta de Netanyahu del 28 oct al 17 nov, para comparar con la línea base. Sin calificar | 21 nov 2026 |
| [interconexiones-candidatas-2026-11-21.md](interconexiones-candidatas-2026-11-21.md) | 13 noticias del operador verificadas, patrones candidatos con lectura adversa y predicciones I-1 a I-4 | 21 nov 2026; incluye la fotografía del día |
| [img/2026-11-21-fotografia.png](img/2026-11-21-fotografia.png) | Fotografía del 21 nov: solo hechos verificados, sin pronósticos ni precios | 21 nov 2026 |
| [proyecciones-claude-2026-11-21.md](proyecciones-claude-2026-11-21.md) | Proyecciones de Claude C-01 a C-20 y su métrica de éxito. **Se recomienda que el operador no lo lea hasta después de calificar en enero** | 21 nov 2026 |
| [guia-operador-enero-2027.md](guia-operador-enero-2027.md) | **Empezar por aquí en enero.** Fases, casillas y mensajes exactos para Claude y Gemini | 30 dic 2026 |
| [evaluacion-2027-01/](evaluacion-2027-01/LEEME.md) | Hoja corta para evaluadores humanos (Word y PDF), su generador y la correspondencia con los ítems | Borrador sin fuentes, 30 dic 2026 |
| [adenda-herramientas-2026-12-30.md](adenda-herramientas-2026-12-30.md) | Las Gems pasaron a *skills*, el evaluador será Gemini 4 Neon en High, Claude pasó a Opus 5.6 y la participación del operador cambia (§6) | 30 dic 2026 |
| [declaraciones-operador.md](declaraciones-operador.md) | Declaraciones del operador sobre su saturación y su papel, citadas textualmente; se leen junto a sus calificaciones | Solo se agregan entradas |

## Reglas de esta carpeta

1. **No se toca el registro cerrado** (README v0.2.0, S01–S13, CHANGELOG). Esta carpeta lo cita; no lo corrige.
2. **Toda afirmación apunta a evidencia**: un archivo, un commit o una fuente externa.
3. **Las referencias citadas de memoria llevan †** hasta verificarse. No se usan en un texto académico sin verificar.
4. **El prerregistro no se edita después de congelado.** Las correcciones van en un documento nuevo, con fecha, que explica qué cambió y por qué.
5. **Lo producido por la IA es material de estudio, no texto de tesis.** Una tesis basada en esta carpeta la escribe el operador, declarando el uso de IA según la política de su institución.

## Calendario

| Fecha | Hito |
|---|---|
| 24 oct 2026 | Revisión externa del borrador por Gemini y revisión del operador |
| 25 oct 2026 | Línea base de K26-N, precios de mercado y congelamiento del prerregistro (commit con etiqueta, push, OSF y OpenTimestamps) |
| 27 oct 2026 | Elección en Israel. Empieza la ventana de K26-N (28 oct – 17 nov) |
| 28 oct 2026 | Reunión de la Fed (contexto para la S16) |
| 29–30 oct 2026 | Cumbre Canadá–UE (contexto para la S16) |
| 3 nov 2026 | Midterms en EEUU: se resuelve 3.1; cierran las ventanas de P-1 (que ya parece Sí) y P-3 |
| 4 nov 2026 | Fin de la pausa declarada por Trump. Abren las ventanas de T1 (hasta el 31 dic) y K26-T (hasta el 2 ene 2027) |
| 17 nov 2026 | Fin de la ventana de K26-N: ya se puede comparar con la línea base |
| 18–19 nov 2026 | APEC de Shenzhen: primera cumbre Trump-Putin-Xi (19 nov) |
| 21 nov 2026 | Inventario de K26-N, interconexiones, proyecciones de Claude, fotografía del día y declaraciones del operador |
| 29 nov 2026 | Elecciones anticipadas en España (contexto para la S16) |
| 3 dic 2026 | Fusilamiento transmitido en vivo por el Pentágono (caso de prueba de las "cortinas de humo") |
| 31 dic 2026 | Corte del Grupo 3: se resuelven 3.2–3.6, P-2 y T1 |
| 2 ene 2027 | Fin de la ventana de K26-T |
| enero 2027 | Veredicto, con calificación independiente |
| feb–mar 2027 | Archivo en Zenodo, artículo y kit de réplica |

## Pendientes

Se marcan aquí a medida que se cumplen, con su fecha.

**Después del congelamiento**
- [x] Actualizar el sello de OpenTimestamps (`ots upgrade`) cuando se ancle en Bitcoin, y hacer commit de la prueba actualizada. Instrucciones en el [LEEME del sello](sello-prerregistro-2026-10-25/LEEME.md) (1 nov: prueba completa, anclada en los bloques 973177 y 973186 de Bitcoin)
- [x] Comprobar que el registro de OSF (https://osf.io/xtrc8) quedó público; aprobarlo si OSF lo pide (1 nov: público según la API de OSF, sin aprobación pendiente)

**Seguimientos**
- [x] Decidir si se hace el experimento A/B (31 oct: sí, en versión mínima, con revisión externa de ChatGPT)
- [x] Revisar `diseno-experimento-ab.md` con ChatGPT (hasta dos rondas) y congelarlo **antes** de empezar la S16 (1 nov: dos rondas; congelado con la etiqueta `diseno-ab-2026-11-01`)
- [x] S16 = brazo B del A/B (9 nov: `simulaciones/2026-11-09-sesion-16-seguimiento-extraoficial.md`)
- [x] En lugar de una S17 completa, solo el inventario de K26-N (21 nov, decisión del operador por saturación)
- [ ] Auditoría externa del proceso del 21 nov con ChatGPT u otra IA, nunca Gemini ([prompts/2026-11-21/P1-auditoria-externa-proceso.md](../prompts/2026-11-21/P1-auditoria-externa-proceso.md)); opcional, después del resultado provisional ([adenda](adenda-herramientas-2026-12-30.md), §5)
- [ ] Agregar filas a `registro-errores.csv` en cada seguimiento

**Evaluación (enero de 2027)**
- [ ] Claude prepara el archivo de fuentes de resolución: solo enlaces y citas, sin conclusiones ni calificaciones. El operador revisa que no las tenga
- [ ] El operador crea la *skill* `evaluador-icm-2027` (antes, una Gem) con el anexo A del prerregistro y los pasos de la [adenda](adenda-herramientas-2026-12-30.md), §4, y archiva su respuesta en `prompts/2027-01-.../`
- [ ] El operador llena su hoja corta antes de ver a Gemini; la auditoría humana queda abierta, sin plazo ([adenda](adenda-herramientas-2026-12-30.md), §6; [guía](guia-operador-enero-2027.md))
- [ ] Experimento A/B: búsquedas fijas del anexo D (3 al 10 ene), código de puntuación que reproduzca T-1 a T-9, clasificación de la contaminación y una *skill* distinta con el anexo B (adenda, §4)
- [ ] Construir el pipeline en Python: Brier por ítem con intervalos por *bootstrap*, entropía y métricas del registro de errores. Claude puede programarlo, pero no califica
- [ ] Aplicar la tabla de la sección 7 del prerregistro tal cual y publicar el veredicto, sea "humo" o "valor"

**Sin fecha**
- [ ] Verificar las referencias marcadas con † en `estado-del-arte.md` antes de usarlas en un texto académico
