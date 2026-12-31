# Adenda: cambios de herramientas antes de la evaluación de enero de 2027

> **Fecha:** 30 de diciembre de 2026, antes de preparar las fuentes de resolución y antes de cualquier calificación.
> **Qué es:** declara cambios de herramientas ajenos al proyecto y cómo se aplican los procedimientos congelados. También declara un cambio en la participación del operador (sección 6). No edita el [prerregistro](protocolo-evaluacion-cierre-2026.md) ni el [diseño A/B](diseno-experimento-ab.md), y no cambia ninguna pregunta, umbral, regla de resolución ni instrucción de los evaluadores.
> **Redacción:** Claude (Opus 5.6). **Decisión:** el operador aprobó el 30 dic 2026 las secciones 1 a 5 ("Listo") y la sección 6 ("Si, la idea ante todo es la transparencia"), a partir de las recomendaciones de Claude.

## 1. Qué cambió

| # | Cambio | Qué decía el documento congelado | Cómo se aplica |
|---|---|---|---|
| 1 | Google reemplazó las Gems por *skills* en la aplicación de Gemini | "Una Gem nueva" (prerregistro §8 y anexo A; diseño A/B §8 y anexo B) | Una *skill* nueva por evaluación, con el mismo texto de instrucciones y los mismos archivos |
| 2 | Hay modelos nuevos de Gemini | "El modelo más capaz disponible en enero de 2027" (prerregistro §8) | **Gemini 4 Neon, con Thinking level en High**, en la aplicación de Gemini (sección 2) |
| 3 | Claude pasó de Opus 5.5 a Opus 5.6 | El prerregistro no fija la versión de Claude. Los dos brazos del A/B se corrieron con Opus 5.5 | Los brazos ya están cerrados y no se afectan. Opus 5.6 prepara las fuentes y el código, y no califica |

## 2. Por qué Neon y no Carbon

- El operador tiene el plan Pro. Su selector de la aplicación muestra Auto, Helium y Neon; Carbon no aparece (captura del 30 dic).
- La [página de precios de Antigravity](https://antigravity.google/pricing/) incluye Carbon en el plan Pro, según el resultado de búsqueda consultado. El operador cree haberlo visto allí; no se comprobó en su cuenta.
- **Ambigüedad declarada:** "el más capaz disponible" admite dos lecturas: el más capaz de la aplicación (Neon) o el más capaz al que el operador tenga acceso por cualquier vía (posiblemente Carbon, en Antigravity).
- **Lectura elegida:** la primera. El anexo A describe una Gem, que era una función de la aplicación. Además, Antigravity es un agente que trabaja sobre carpetas y podría leer material que el evaluador no debe ver.
- **Compromiso:** la elección queda fija antes de calificar. No se corren dos modelos para escoger uno. Si Neon deja de estar disponible, se declara en otro documento con fecha antes de usar otro modelo.

## 3. Riesgos nuevos de las *skills*

- **Activación automática:** Gemini puede usar por su cuenta cualquier *skill* activa que considere pertinente ([ayuda de Google](https://support.google.com/gemini?p=b_ws_skills)). La Gem que revisó el borrador en octubre figura ahora como la *skill* `revisor-prerregistro-icm`, y el prerregistro exige que el evaluador sea distinto. El 30 dic el operador descargó una copia (comprobada: abre sin errores) y Claude le indicó pulsar **Uninstall**, no Delete. Después informó que la *skill* ya no aparece en su lista; no hay captura de ese paso. La ayuda de Google habla de "Deactivate", pero esa opción no estaba en su menú; no se comprobó si Uninstall conserva la *skill* en la cuenta. Las instrucciones y la respuesta de ese revisor siguen archivadas en [prompts/2026-10-24/](../prompts/2026-10-24/P1-revision-gemini-prerregistro.md).
- **Cruce entre evaluaciones:** la *skill* del prerregistro y la del A/B nunca están activas a la vez.
- **Campos nuevos:** una *skill* pide una descripción, que los anexos no previeron. Se usa el texto neutro de la sección 4. El nombre va en minúsculas y con guiones, porque la aplicación lo exige.
- **Exposición previa de Gemini:** el operador declaró el 30 dic que no subió a Gemini archivos de este proyecto después de la revisión de octubre (las copias en su equipo son respaldos locales), pero que **tiempo atrás sí le hizo preguntas sobre temas parecidos en chats sueltos**. No se conocen las fechas ni el contenido, así que no se puede descartar que esos chats incluyan opiniones sobre el conflicto o el proyecto. No se borran.
- **Memoria de chats anteriores:** Gemini puede usar los chats anteriores para personalizar sus respuestas. Se apaga en Settings → Personal Intelligence → **Memory** ([ayuda de Google](https://support.google.com/gemini/answer/16598469)). Debe estar apagada en las dos evaluaciones. No se usa un chat temporal, porque la [ayuda](https://support.google.com/gemini/answer/13275745) dice que no admite Gems y no menciona las *skills*. **Límite:** las páginas consultadas no dicen cómo se relacionan Memory y las *skills*, así que el aislamiento es razonable, pero no está garantizado.

## 4. Pasos para enero

**Recordatorio previo.** Claude se lo muestra al operador antes de empezar cada evaluación con Gemini, y no se sigue hasta completarlo:

- [ ] Las huellas SHA-256 de las hojas cortas ya están publicadas, o se declaró que no habrá hojas.
- [ ] **Memory** apagada, con captura (Settings → Personal Intelligence). Se vuelve a encender al terminar.
- [ ] Las demás *skills* desinstaladas, con copia descargada. Se vuelven a instalar al terminar.
- [ ] Archivos listos y revisados, sin conclusiones de Claude.
- [ ] Modelo **Neon** y Thinking level **High**.
- [ ] Chat nuevo, abierto después de todo lo anterior.

Para cada evaluación, por separado:

1. En Customize → Skills, descargar una copia de cada una de las demás *skills* instaladas (menú "···" → Download) y desinstalarlas (menú "···" → **Uninstall**, nunca Delete). Si aparece "Deactivate", usar esa opción.
2. Crear la *skill* con **Create → Create manually**, no con "Create with Gemini", para que las instrucciones queden exactas.
3. Llenarla así:

| Campo | Prerregistro | Experimento A/B |
|---|---|---|
| Nombre | `evaluador-icm-2027` | `evaluador-ab-icm-2027` |
| Descripción | Evaluador independiente del prerregistro del ICM | Evaluador independiente del experimento A/B del ICM |
| Instrucciones | Anexo A del prerregistro, sin cambios | Anexo B del diseño A/B, sin cambios |
| Archivos | El prerregistro congelado y el archivo de fuentes | Los del paquete cerrado (diseño A/B, §8) y nada más |

4. Comprobar que **Memory** está apagada (Settings → Personal Intelligence) y tomar una captura. Abrir un chat nuevo, elegir **Neon** (no "Auto") y **Thinking level: High**.
5. Escribir `/`, elegir la *skill* y enviar el mensaje fijo del anexo correspondiente.
6. Guardar la respuesta completa en `prompts/2027-01-.../`, con modelo, nivel, fecha, hora y una captura de las *skills* activas.
7. Descargar una copia de la *skill* y desinstalarla antes de pasar a la otra evaluación.

**Aclaración:** la §8 del prerregistro habla del documento congelado como "único archivo de conocimiento", pero el paso 1 del anexo A agrega el archivo de fuentes. Se sigue el paso 1, que es el más específico.

## 5. ChatGPT

- Su tarea en el diseño A/B terminó el 1 nov 2026, con dos rondas de revisión, el máximo previsto. **No participa en la evaluación de enero.**
- Queda una tarea opcional: la [auditoría del proceso del 21 nov](../prompts/2026-11-21/P1-auditoria-externa-proceso.md). Se recomienda hacerla **después del resultado provisional**, porque incluye las proyecciones de Claude y el operador leería la respuesta.

## 6. Cambio en la participación del operador

**Qué decían los documentos congelados:** dos evaluadores por separado, el operador y Gemini, en las dos evaluaciones (prerregistro §8; diseño A/B §8).

**Qué declaró el operador (30 dic):** que no tiene las bases para una calificación justa y que calificaría "por fe" y "por delegación" ([declaraciones-operador.md](declaraciones-operador.md)).

**Qué se decidió ese día**, antes de buscar las fuentes de resolución y antes de calificar:

- **La parte de las IA se completa en enero:** Claude prepara las fuentes y calcula; Gemini califica las dos evaluaciones completas.
- **El operador llena una hoja corta antes de ver a Gemini**, solo con lo que pueda comprobar leyendo. Lo demás se marca "NO PUEDO JUZGAR": cuenta como ítem sin calificar por el operador, nunca como SÍ, NO o INDETERMINADO. Si no la llena, se declara.
- **Otras personas pueden llenar la misma hoja corta.** El prerregistro (§8) permite un tercer evaluador humano si aparece "antes de enero". El operador se propuso el 30 dic conseguir dos o más, pero responderían en enero, así que se declara como desviación. Cada hoja se reporta por separado, con un código y sin el nombre de la persona. Como el repositorio es público, las respuestas se publican solo después de que Gemini termine; antes se publica su huella SHA-256. La hoja trae citas escogidas y traducidas por Claude y no exige una búsqueda propia, así que es una comprobación más débil que la que preveía el prerregistro. Las hojas donde se consultó a una IA se reportan aparte. Las respuestas se marcan con números para leerlas rápido, pero son códigos y no se suman; el semáforo que resulta es descriptivo y no entra en ninguna tabla de decisión ([reglas](evaluacion-2027-01/LEEME.md)).
- **En el A/B, los hechos y las equivalencias los califica solo Gemini.**
- **El resultado de enero se titula "provisional"** e informa cuántos ítems calificó solo Gemini.
- **La auditoría humana queda abierta, sin plazo.** Quien audite después conocerá el resultado, así que no equivale a una calificación independiente.

**Consecuencia:** es una **desviación** del prerregistro y del diseño A/B, y debilita la evaluación, porque una IA evalúa en gran parte el trabajo de otra. Donde solo haya una calificación, la regla de titular con la lectura menos favorable no puede operar, porque no hay dos lecturas que comparar. El informe debe decirlo junto al resultado.

El procedimiento completo, con los mensajes exactos, está en [guia-operador-enero-2027.md](guia-operador-enero-2027.md).

## 7. Gemini y el acceso al repositorio

**Qué declaró el operador (30 dic, después de aprobar las secciones anteriores):** le preguntó a Gemini, con el modelo Neon, por el protocolo y su relación con un libro, y cree que Gemini puede leer un repositorio. Mostró una captura, que no se publica porque contiene datos personales.

**Fecha:** la semana del 28 de diciembre de 2026, según el operador.

**Inventario del chat:** el operador le pidió a Gemini, en ese mismo chat, una lista descriptiva con un mensaje redactado por Claude. La respuesta completa **no se publica**, porque incluye información personal. Es lo que Gemini dice de sí mismo y no se pudo comprobar por otra vía:

| Punto | Lo que informa Gemini |
|---|---|
| Tema | El método y su relación con dos libros. El operador mencionó una vez que se usó para la guerra EEUU-Irán |
| Repositorios | El operador dio el enlace de otro proyecto suyo, y Gemini abrió su página principal. **No informa haber abierto este repositorio** |
| Datos personales | Consultó el **correo, Drive y el calendario** del operador. Obtuvo resúmenes de documentos sobre el protocolo y referencias a hojas de cálculo de análisis geopolítico. No le consta qué archivos abrió |
| Memoria | Tenía cargada memoria a largo plazo. No le consta si influyó |
| Pronósticos o resultados | Dice que **sí** se mencionaron en varias respuestas. El operador cree que se refieren a PACHE, un proyecto anterior (ver abajo). No se comprobó si incluyen los pronósticos congelados |
| Valoraciones | Casi todas muy favorables al método. Cuando el operador le pidió que dejara de ser complaciente, respondió con críticas |

**Comprobado por Claude:** el README de ese otro repositorio no menciona el ICM ni sus pronósticos.

**Proyectos anteriores del operador sobre el mismo conflicto**, los dos públicos y de abril de 2026:

- [analisis-colaborativo-heuristico](https://github.com/ensayos-aaad/analisis-colaborativo-heuristico) (**PACHE**, 5 al 7 de abril). El operador lo describe como la raíz, todavía sin mejorar, del ICM.
- [geopolitica-iran-2026-taco](https://github.com/ensayos-aaad/geopolitica-iran-2026-taco) (7 al 13 de abril), otro ejercicio aparte.

Son anteriores a los pronósticos congelados y, en una búsqueda de texto, no mencionan el ICM. Importan por dos razones:

1. **Gemini participó en PACHE:** su README lo registra como "Modelo B", uno de los sistemas que produjo el análisis. El evaluador de enero no es del todo ajeno a esta línea de trabajo. El prerregistro no lo declaró.
2. **PACHE publica aciertos del 91 al 92%**, pero el operador declara que nunca consiguió segundos evaluadores. Esa cifra no tiene una validación independiente y no cuenta como evidencia a favor del método en este estudio.

**Una crítica de Gemini que se acoge:** "Asumir que poner a Claude a construir y a Gemini a auditar equivale a verdadera triangulación puede ser engañoso." Coincide con la debilidad declarada en la sección 6 y debe aparecer entre los límites del informe.

**Qué se comprobó:** el repositorio es público. Cualquiera puede abrir sin cuenta la clave X/Y y las proyecciones de Claude del 21 de noviembre.

**Riesgos para la evaluación:**
1. **Acceso al repositorio**, por un conector o por búsqueda web. Gemini podría ver las proyecciones de Claude o saber cuál salida es X y cuál es Y.
2. **Acceso al correo, a Drive y al calendario** del operador, que Gemini informa haber consultado en este chat.
3. **Predisposición favorable:** participó en un proyecto precursor, elogió repetidamente el método que va a evaluar, y la memoria podría llevar esas opiniones a otros chats.

**Controles para enero:** Memory apagada, conectores desconectados y revisión de la respuesta para ver si cita el repositorio o los correos. **No se puede bloquear que Gemini busque en la web**, y las instrucciones congeladas no se cambian para prohibírselo. El anexo B, además, le permite buscar. Borrar los archivos tampoco serviría, porque seguirían en el historial de git, y reduciría la transparencia. Por eso el enmascaramiento X/Y es **débil**, y el informe debe decirlo.
