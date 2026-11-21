# P1 — Auditoría externa del proceso del 21 de noviembre

**Fecha:** 2026-11-21 (preparación; la auditoría la corre el operador cuando pueda)
**Sesión:** línea de investigación (no es una sesión del ICM)
**Tipo:** Validación
**Peldaño Pearl:** N/A
**Impacto en modelo:** Medio (puede generar correcciones en documentos nuevos y fechados; nunca en los congelados)

**Para qué:** el operador pidió (21 nov) "que otras IAs entren en el juego para mejorar la auditoría", porque declara que opera saturado y le cuesta ver sus propios errores ([declaraciones-operador.md](../../investigacion/declaraciones-operador.md)).
**Herramienta:** ChatGPT, en un **chat temporal o con la memoria desactivada**. El modelo y la versión se completan al ejecutar. También sirve otra IA que no haya participado en el proyecto.
**Por qué no Gemini:** Gemini es evaluador en enero de 2027. Si leyera estos documentos (que incluyen proyecciones de Claude), perdería independencia.
**Restricción clave:** la auditoría revisa el **proceso**, no los resultados. El operador va a leer la respuesta, así que el auditor no debe opinar sobre si los pronósticos congelados se están cumpliendo.

**Documentos que se adjuntan** (desde el repositorio, en el commit `f978f3b` o posterior):
1. `investigacion/protocolo-evaluacion-cierre-2026.md`: el prerregistro congelado, como referencia de reglas.
2. `investigacion/linea-base-k26n-2026-10.md`: la línea base congelada, para comparar el método.
3. `investigacion/inventario-k26n-posterior-2026-11.md`
4. `investigacion/interconexiones-candidatas-2026-11-21.md`
5. `investigacion/proyecciones-claude-2026-11-21.md`
6. `investigacion/declaraciones-operador.md`
7. `investigacion/img/2026-11-21-fotografia.png`

**No se adjunta nada más.** En particular, ni la S16 ni el brazo A del experimento.

## Prompt

Se pega tal cual como primer mensaje, con los siete archivos adjuntos:

```text
Eres un auditor externo, independiente y escéptico. Vas a revisar el PROCESO con
que otra IA (Claude, de Anthropic) produjo, el 21 de noviembre de 2026, cinco
documentos y una imagen para un estudio de caso sobre análisis humano-IA de un
conflicto geopolítico. Tu trabajo es encontrar errores, no aprobar.

Contexto mínimo:
- Hay un preregistro congelado (archivo 1) con reglas que no se pueden cambiar.
  Una de ellas: Claude no califica nada; califican en enero un operador humano y
  otra IA. Otra: los evaluadores no deben ver una lectura previa de Claude.
- El operador humano declaró (archivo 6) que trabaja saturado, que tiende a
  seguir a la IA y que invita a la crítica.
- El archivo 3 debe seguir el mismo método que la línea base congelada
  (archivo 2), para que en enero se comparen.

RESTRICCIÓN IMPORTANTE: el operador va a leer tu respuesta y además es
evaluador. NO opines sobre si los pronósticos congelados (Q1–Q8, P16-x, T1,
K26-T, K26-N, P-1 a P-3) se están cumpliendo o van bien o mal. Si un punto te
obliga a hacerlo, escribe solo "afecta a la resolución de X; lo deciden los
evaluadores".

Revisa y reporta, con evidencia del texto (archivo y cita breve):
1. ¿Claude calificó algo o filtró una lectura de los pronósticos congelados,
   aunque sea de forma indirecta?
2. ¿El inventario (3) aplica la misma rúbrica, la misma regla de atribución y el
   mismo estándar de fuentes que la línea base (2)? ¿Hay eventos mal clasificados
   como "dudoso", "no cuenta" o "no hay evento"? ¿Falta algo evidente?
3. Calidad de fuentes: ¿se respetó "dos bloques distintos = verificado"? ¿Hay
   fuentes agregadoras o de baja calidad usadas como si fueran sólidas?
4. ¿Hay falsa conciliencia (apofenia) en los patrones del archivo 4: conexiones
   que solo coinciden en el tiempo?
5. ¿Las predicciones (archivos 4 y 5) tienen reglas de resolución claras y
   verificables? ¿Es razonable la métrica de éxito? ¿Hay preguntas trampa,
   triviales o imposibles de resolver?
6. ¿Se manejó bien el conflicto de interés (Claude es de Anthropic y hay noticias
   sobre Anthropic)?
7. ¿La imagen (7) es neutral o el encuadre empuja una lectura?
8. Ética de la relación: ¿ves adulación de la IA hacia el operador, o del operador
   hacia la IA, sesgo de automatización u otras formas de contaminación mutua?
9. Lo que NO puedes evaluar con estos archivos.

Formato de respuesta, en español:
- Tabla de hallazgos: # | Gravedad (alta/media/baja) | Archivo | Problema |
  Evidencia | Corrección sugerida.
- Luego una lista breve de lo que está bien hecho, para no sesgar solo hacia
  críticas.
- Luego "Lo que no puedo evaluar".
- Sé breve: el operador está saturado. Máximo una página.
```

## Respuesta

*(Se pega aquí completa y sin editar, con el modelo, la versión, la fecha y la hora de ejecución.)*

## Qué se hace con la respuesta

- Claude la lee y propone correcciones **solo en documentos nuevos y fechados**, nunca en los congelados.
- Cada error que el auditor encuentre se agrega a `investigacion/registro-errores.csv` con `quien_lo_detecto = externa`.
- Si el auditor señala que algo contaminó al operador, se declara en `declaraciones-operador.md`.
