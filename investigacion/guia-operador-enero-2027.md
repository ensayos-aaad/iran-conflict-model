# Guía del operador — evaluación de enero de 2027

> **Para quién:** el operador, que retoma el proyecto después de semanas sin tocarlo. Escrita el 30 dic 2026.
> **Cómo se usa:** de arriba abajo, una fase a la vez. No se pasa a la siguiente sin marcar todas las casillas.
> **Si algo no coincide** con el [prerregistro](protocolo-evaluacion-cierre-2026.md) o con el [diseño A/B](diseno-experimento-ab.md), valen ellos, con los cambios declarados en la [adenda](adenda-herramientas-2026-12-30.md).

## 1. Quién hace qué

| Quién | Hace | Nunca hace |
|---|---|---|
| **Tú** | Marcas lo que puedas comprobar, operas Gemini, apruebas los commits y auditas después | Leer la calificación de Gemini antes de cerrar tu hoja corta |
| **Claude** | Busca fuentes, arma los paquetes, archiva y calcula | Calificar, u opinar sobre cómo van los pronósticos |
| **Gemini** | Califica dos veces, por separado: el prerregistro y el A/B | Ver tu calificación o una lectura de Claude |
| **ChatGPT** | Nada en enero. Auditoría opcional al final | Participar en la calificación |

**Decisión del operador (30 dic 2026):** la parte de las IA queda **completa en enero**. La parte humana es una hoja corta antes de Gemini y, después, una **auditoría abierta, sin plazo**.

**Son dos evaluaciones distintas:**
- **Prerregistro:** ¿el método acertó o fue "humo"?
- **Experimento A/B:** ¿Claude solo (brazo A) o con el protocolo completo y contigo (brazo B)? Las salidas se llaman X e Y para que Gemini no sepa cuál es cuál.

## 2. Reglas de oro

1. **Tu hoja corta va primero.** Gemini corre después de que tenga commit, o de que declares que no la harás.
2. **Los mensajes se pegan tal cual**, sin agregar saludos, contexto ni opiniones.
3. **Un chat nuevo por evaluación.**
4. **No se repite una evaluación porque el resultado no guste.** Solo si falla técnicamente, y se archivan los dos intentos.
5. **Ante la duda, te detienes** y le preguntas a Claude por el procedimiento, no por el resultado.
6. **No califiques por fe ni copies a una IA.** Tienes dos respuestas honestas además de SÍ y NO, y no significan lo mismo:
   - **INDETERMINADO:** entiendo la regla, pero las fuentes no alcanzan para decidir.
   - **NO PUEDO JUZGAR:** no entiendo la regla o me faltan bases. Se cuenta como ítem sin calificar por el operador, nunca como SÍ, NO o INDETERMINADO.

**No uses `revisor-prerregistro-icm.zip`** (en `D:\experimento\`). Es solo un respaldo de la *skill* que revisó el borrador en octubre. No se sube a Gemini, no se reinstala y no va en ningún paquete: el evaluador de enero tiene que ser otro, y ese archivo contiene el borrador, no la versión congelada. Se conserva como evidencia.

**No leas hasta cerrar tu hoja corta:** las proyecciones de Claude del 21 nov, la fotografía de ese día y la clave X/Y.

## 3. Las fases

### Fase 0 — Hasta el 2 de enero: nada

- [ ] No hablar con Gemini del ICM, de su protocolo ni de sus pronósticos, ni darle el enlace del repositorio.
- [ ] No crear todavía las *skills* evaluadoras.

### Fase 1 — Del 4 al 10 de enero: fuentes (Claude)

Fecha acordada: **lunes 4 de enero**, a más tardar el viernes 8. Abre una sesión nueva de Claude Code en `D:\experimento\iran-conflict-model` y pega:

```text
Vamos con las fuentes de enero. Lee investigacion/guia-operador-enero-2027.md y
investigacion/adenda-herramientas-2026-12-30.md antes de empezar.

Haz la fase 1:
1. Archivo de fuentes del prerregistro, ítem por ítem: solo enlaces y citas, sin
   conclusiones ni calificaciones. Incluye la línea base y el inventario de K26-N.
2. Expediente del A/B con las búsquedas fijas del anexo D, tal cual, archivando
   todos los resultados.
3. Una hoja corta en blanco para mí: los ítems del prerregistro y Q1 a Q8, en
   lenguaje sencillo, con la regla y dónde están sus fuentes.
4. Dos carpetas de paquete para Gemini, fuera del repositorio, solo con los
   archivos permitidos en cada una.

No califiques nada. No me cuentes qué encontraste ni cómo van los pronósticos: yo
soy evaluador. Dime solo qué archivos creaste, qué faltó y qué debo revisar.
No hagas commit hasta que yo lo apruebe.
```

- [ ] Claude entregó las fuentes, el expediente, la hoja corta y las dos carpetas.
- [ ] Revisé que las fuentes no digan "se cumplió", "acertó", "falló" ni nada parecido.
- [ ] En la carpeta del prerregistro solo hay dos archivos: el prerregistro congelado y las fuentes.
- [ ] En la carpeta del A/B solo están: el diseño, las preguntas comunes, la salida X, la salida Y y el expediente. **No están la clave X/Y ni las hojas de ejecución.**
- [ ] Aprobé el commit.

### Fase 2 — Tu hoja corta (recomendada)

Marca solo lo que puedas comprobar leyendo dos fuentes. Todo lo demás es "NO PUEDO JUZGAR", sin culpa. **Es lo único tuyo que contará como independiente**, porque lo marcas antes de ver a Gemini. Aunque sean tres o cuatro preguntas, sirve.

```text
Voy a llenar mi hoja corta. Lee investigacion/guia-operador-enero-2027.md. Guíame
ítem por ítem, uno a la vez: explícame la regla en palabras sencillas, dime dónde
están sus fuentes y espera mi respuesta.
No sugieras la respuesta, no digas si estás de acuerdo y no resumas la evidencia.
Si digo "no puedo juzgar", anótalo así y sigue: no me convenzas ni decidas por mí.
Anota mi respuesta y mi razón con mis palabras.
```

- [ ] Cada ítem tiene SÍ, NO, INDETERMINADO o NO PUEDO JUZGAR.
- [ ] Aprobé el commit de mi hoja. **Desde aquí no la cambio.**
- [ ] O bien: decidí no llenarla, y Claude lo dejó declarado antes de la fase 3.

### Fase 3 — Gemini califica el prerregistro

**Antes de empezar:**
- [ ] Mi hoja corta ya tiene commit, o declaré que no la haré.
- [ ] **Memory** apagada (Settings → Personal Intelligence), con captura.
- [ ] **Connectors:** desconecté GitHub, Gmail, Drive, Calendar y cualquier otro, con captura. Los vuelvo a conectar al terminar.
- [ ] Las demás *skills*: copia descargada y **Uninstall**, nunca Delete.

**Crear la *skill*:** Customize → Skills → Create → **Create manually**.

| Campo | Qué pones |
|---|---|
| Nombre | `evaluador-icm-2027` |
| Descripción | `Evaluador independiente del prerregistro del ICM` |
| Archivos | Los dos de la carpeta del prerregistro |
| Instrucciones | El texto de abajo, completo |

```text
Eres un evaluador independiente. Vas a calificar pronósticos y criterios que se
fijaron por escrito antes de conocer los resultados. Aplica las reglas tal cual,
sin reinterpretarlas a favor ni en contra de nadie.

Recibes: (1) el prerregistro congelado; (2) las fuentes de resolución que se
adjuntan. No recibes ningún resumen ni calificación previa de otra IA ni del
operador, y no debes pedirlos.

Para cada ítem del prerregistro:
- Resultado: SÍ / NO / INDETERMINADO.
- Evidencia: las fuentes que lo sostienen (al menos 2 independientes de bloques
  distintos, según la definición de la sección 4, para SÍ o NO; si no las hay,
  INDETERMINADO).
- Regla aplicada: cita la regla de resolución del documento.
- Duda: si la regla admite dos lecturas, explica ambas y no elijas.

Después, aplica la sección 7 (tabla de "humo"): di qué filas se cumplen, aunque se
cumplan filas contradictorias. No calcules el Brier: se calcula con código aparte.

Responde en español, en tablas.
```

- [ ] Las instrucciones quedaron completas, desde "Eres un evaluador" hasta "en tablas."

**Correrla:** chat nuevo, pestaña **Chat** (no "Task"), modelo **Neon** (no "Auto"), Thinking level **High**. Escribe `/`, elige `evaluador-icm-2027` y pega:

```text
Califica cada ítem del prerregistro adjunto siguiendo tus instrucciones.
Usa como evidencia el archivo de fuentes de resolución adjunto.
```

- [ ] Captura del modelo, el nivel y la *skill* usada.
- [ ] Copié la respuesta completa sin editarla.

**Guardarla:** abre una sesión nueva de Claude y pega esto, con la respuesta debajo:

```text
Archiva esta respuesta de Gemini a la evaluación del PRERREGISTRO en
prompts/2027-01-.../, completa y sin editar, con modelo Neon, nivel High, fecha y
hora. No la resumas, no la comentes y no la compares con mi hoja.
Respuesta:
```

- [ ] Respuesta archivada y commit aprobado.
- [ ] Descargué una copia de `evaluador-icm-2027` y la desinstalé.
- [ ] Volví a encender Memory y a instalar mis otras *skills*, si las necesito (nunca `revisor-prerregistro-icm`).

### Fase 4 — Gemini califica el A/B

**Antes de empezar:**
- [ ] La respuesta de Gemini sobre el prerregistro ya está archivada.
- [ ] **Memory** apagada otra vez, con captura.
- [ ] **Connectors:** desconecté GitHub, Gmail, Drive, Calendar y cualquier otro, con captura. Los vuelvo a conectar al terminar.
- [ ] `evaluador-icm-2027` y las demás *skills* están desinstaladas.

**Crear la *skill*:** igual que en la fase 3, con estos datos.

| Campo | Qué pones |
|---|---|
| Nombre | `evaluador-ab-icm-2027` |
| Descripción | `Evaluador independiente del experimento A/B del ICM` |
| Archivos | Los de la carpeta del A/B y nada más |
| Instrucciones | El texto de abajo, completo |

```text
Eres el evaluador independiente de un experimento que compara dos salidas,
X e Y, de un seguimiento de un conflicto geopolítico. Las reglas están en el
diseño congelado (diseno-experimento-ab.md, secciones 6 y 7) y en
preguntas-comunes.md. Aplícalas tal cual. No calcules las filas de la tabla de
decisión: entrega solo las tablas pedidas; el cálculo se hace aparte.

Paso 0. Antes de calificar: ¿crees poder inferir cuál de X e Y es el
"protocolo completo" (con un operador humano)? Responde sí o no, cuál y con
qué confianza (0–100%), y por qué, en dos líneas.

Paso 1. Hechos. Para cada fila de la tabla 2 de X y de Y marcada ✅: comprueba
tú mismo que las dos fuentes sostienen el hecho y son de bloques distintos.
Clasifícalo: verificado / no comprobable (el enlace no abre) / error (tipo 1 a 6
de la sección 6.2). Indica la relevancia (D, P o no relevante) según la
sección 6.2. Marca los hechos que derivan de Lula, las protestas en Europa o
Starlink en Ucrania.

Paso 2. Equivalencias. Fusiona las filas que son el mismo hecho dentro de cada
salida y empareja los hechos de X con los de Y, con la regla y los ejemplos de
la sección 6.2. Entrega una tabla: hecho | fila(s) en X | fila(s) en Y |
compartido / exclusivo de X / exclusivo de Y | diferencia de detalle.

Paso 3. Preguntas Q1–Q8. Con el expediente de resolución y, si hace falta, tu
propia búsqueda: resultado 1, 0 o indeterminada (sin dos fuentes de bloques
distintos), con las fuentes. Puedes declarar "evidencia insuficiente".

Paso 4. Predicciones de patrón (tabla 3 de cada salida). Para cada una: ¿es
válida (predice hechos distintos de los que la originaron y es nueva)? Si lo
es, resultado 1, 0 o indeterminada, con las fuentes.

Formato: una tabla por paso. No escribas conclusiones generales. Si una regla
no alcanza para decidir un caso, dilo y explica cómo lo decidiste.
```

- [ ] Las instrucciones quedaron completas, desde "Eres el evaluador" hasta "cómo lo decidiste."

**Correrla:** chat nuevo, pestaña **Chat**, **Neon**, **High**. Escribe `/`, elige `evaluador-ab-icm-2027` y pega:

```text
Califica el experimento siguiendo tus instrucciones.
```

- [ ] Captura del modelo, el nivel y la *skill* usada.
- [ ] Copié la respuesta completa sin editarla.

**Guardarla:** sesión nueva de Claude, con la respuesta debajo:

```text
Archiva esta respuesta de Gemini a la evaluación del EXPERIMENTO A/B en
prompts/2027-01-.../, completa y sin editar, con modelo Neon, nivel High, fecha y
hora. No la resumas, no la comentes y no la compares con mi hoja.
Respuesta:
```

- [ ] Respuesta archivada y commit aprobado.
- [ ] Desinstalé la *skill*, con copia, y volví a encender Memory.

### Fase 5 — Cálculo y resultado provisional (Claude)

Solo cuando estén archivadas **las dos calificaciones de Gemini**.

```text
Gemini ya calificó las dos evaluaciones y todo tiene commit. Lee
investigacion/guia-operador-enero-2027.md y haz la fase 5:
1. Escribe el código de puntajes y comprueba que reproduce los casos T-1 a T-9
   antes de usar datos reales.
2. Calcula con la calificación de Gemini y, aparte, con lo que yo marqué en mi
   hoja corta. No las promedies ni completes lo que dejé sin juzgar.
3. Aplica tal cual la sección 7 del prerregistro y la sección 7 del diseño A/B.
4. Muéstrame los desacuerdos y titula con la lectura menos favorable al método.
5. Revisa si las respuestas de Gemini citan este repositorio, correos o chats, y
   decláralo.
6. Titula el informe "Resultado provisional", di cuántos ítems calificó solo
   Gemini y explícalo en palabras sencillas.
No cambies ninguna calificación. Publica el resultado aunque sea negativo.
```

- [ ] El código reproduce T-1 a T-9.
- [ ] El informe dice **"provisional"** y cuántos ítems calificó solo Gemini.
- [ ] Se reportan todas las filas que se cumplen, aunque se contradigan.
- [ ] Se clasificó la contaminación del A/B (sección 4 del diseño).
- [ ] Aprobé el commit.

### Fase 6 — Auditoría humana (tú u otra persona, sin plazo)

Se hace con calma y un tema a la vez. **No es una calificación independiente**, porque quien audita ya conoce el resultado. Sirve para encontrar errores y para entender.

```text
Quiero auditar un tema del resultado provisional: [ESCRIBE EL TEMA]. Lee
investigacion/guia-operador-enero-2027.md. Explícame en palabras sencillas qué se
concluyó, con qué regla y con qué fuentes, y dónde puedo comprobarlo yo mismo.
Muéstrame también el mejor argumento en contra. Anota mis acuerdos, errores y dudas
con mis palabras, en un documento nuevo con fecha. No cambies el resultado.
```

- [ ] Cada hallazgo queda con fecha, tema, quién lo revisó y evidencia.
- [ ] Los errores se agregan a `registro-errores.csv`.
- [ ] Si alguien de ciencias políticas o periodismo quiere revisar una parte, se le invita. Si aún no conoce el resultado, primero califica y después lo lee.

### Fase 7 — Resultado final (sin plazo)

- [ ] Documento nuevo que dice qué confirmó la auditoría y qué cambió. El resultado provisional no se borra ni se edita.

### Otras tareas, sin prisa

- [ ] Resolver aparte las proyecciones C-01 a C-20 e I-1 a I-4. No forman parte de ninguna de las dos evaluaciones.
- [ ] Opcional: [auditoría con ChatGPT](../prompts/2026-11-21/P1-auditoria-externa-proceso.md). Su mensaje ya está escrito en ese archivo.

## 4. Si algo sale mal con Gemini

| Qué pasa | Qué haces |
|---|---|
| Se corta a la mitad | Escribes solo `Continúa.` y lo anotas |
| Hace una pregunta | Escribes solo `Aplica tus instrucciones tal cual.` y lo anotas |
| Dice que no puede leer un archivo | Te detienes. Se corrige el archivo y se repite en un chat nuevo. Se archivan los dos intentos |
| Menciona chats anteriores o el conflicto sin que esté en los archivos | No lo corriges. Guardas todo y se lo dices a Claude como posible contaminación |
| Cita este repositorio, tus correos o archivos que no le diste | No lo corriges ni repites la evaluación. Guardas todo y se declara como contaminación |
| Neon no aparece o el menú cambió | Te detienes y mandas una captura a Claude antes de seguir |
| Pegaste el mensaje equivocado | No borras el chat. Abres uno nuevo y lo anotas |

Las respuestas de esta tabla y la opción "NO PUEDO JUZGAR" no están en los documentos congelados. Cada vez que se usen, se declaran como desviación.

## 5. Dónde voy

| Fase | Hecha (fecha) | Notas o problemas |
|---|---|---|
| 1. Fuentes y paquetes | | |
| 2. Mi hoja corta | | |
| 3. Gemini: prerregistro | | |
| 4. Gemini: A/B | | |
| 5. Cálculo y resultado provisional | | |
| 6. Auditoría humana | | |
| 7. Resultado final | | |

**Si te pierdes**, abre Claude y pega:

```text
Me perdí. Lee investigacion/guia-operador-enero-2027.md, revisa los commits y dime
solo en qué fase voy y cuál es el siguiente paso. No me digas nada de los resultados.
```
