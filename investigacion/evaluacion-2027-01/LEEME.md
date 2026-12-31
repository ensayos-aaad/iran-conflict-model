# Evaluación de enero de 2027: hoja corta

> **Estado al 30 dic 2026: BORRADOR sin citas. No repartir.** La versión final se genera en la fase 1 de la [guía](../guia-operador-enero-2027.md), con las fuentes ya archivadas.

| Archivo | Qué es |
|---|---|
| `cuadernillo-BORRADOR.docx` y `.pdf` | Instrucciones, preguntas y citas (4 páginas en el borrador). No se escribe en él y se puede reutilizar |
| `hoja-respuestas-BORRADOR.docx` y `.pdf` | Una sola hoja por ambos lados. Es lo único que la persona devuelve |
| `reglas-exactas.md` | Las reglas congeladas de cada pregunta. No se imprime con la hoja; se le muestra a quien la pida |
| `generar-hoja-corta.js` | Genera los dos Word y `reglas-exactas.md` desde las etiquetas congeladas de git |
| `exportar-pdf.ps1` | Exporta los dos PDF con Word |

## Para quién se diseñó

El primer borrador (16 páginas, 13 preguntas) era demasiado largo. El operador explicó el 30 dic que el público es colombiano, que no todos leen prensa internacional, que tienen poco tiempo, que algunos podrían usar la IA del navegador y que quizá no comprueben las respuestas al nivel previsto. Por eso:

- las citas van en la hoja, cortas y en español;
- las preguntas sobre ataques se juntan en una tabla;
- la razón es opcional y se puede parar en cualquier punto;
- las respuestas se marcan con números, en una rejilla parecida a la de los cuestionarios de tamizaje (idea del operador);
- no se prohíbe la IA: se pregunta si se vio o se usó.

## A qué ítem corresponde cada pregunta

Esta sección **no se muestra a quien responde**.

| Pregunta | Ítem congelado |
|---|---|
| 1 | 3.1 |
| 2 | 3.4 y Q3 |
| 3 | 3.5 y Q4 |
| 4 | 3.2 y Q1 |
| 5 | 3.3 y Q2 |
| 6 | 3.6 y Q5 |
| 7 | P-1 |
| 8 | P-3 |
| 9 | P-2 y Q6 |
| 10 | T1, acuerdo o alto el fuego |
| 11 | T1, K26-T, Q7 y Q8, combinando filas |

**Cómo se combinan las filas de la pregunta 11** (lo hace el código, no la persona):

| Ítem | Es SÍ si hay un SÍ en… |
|---|---|
| T1, ataques | B, C, E o F |
| Caso especial de T1 y K26-T | A |
| K26-T | B, C, D, G o H |
| Q7 | C o F |
| Q8 | C, D o H |

Es NO si todas esas filas son NO. Si no hay ningún SÍ y hay algún NO SÉ o fila vacía, el ítem queda **sin calificar** por esa persona. En los demás casos, queda indeterminado.

**Códigos de respuesta:** 1 = SÍ; 0 = NO; 8 = NO ALCANZA (INDETERMINADO); 9 = NO SÉ (NO PUEDO JUZGAR, ítem sin calificar). En blanco se trata como 9.

## Lectura rápida de los números

**No hay puntaje total.** En un tamizaje clínico los puntos se suman porque todas las preguntas miden lo mismo y el cuestionario fue validado. Aquí cada fila es un hecho distinto: sumar los códigos no significa nada y podría confundirse con un "puntaje del método".

Lo que sí se calcula, fijado el 30 dic 2026, antes de tener respuestas:

| Medida | Cómo se calcula |
|---|---|
| **Respondidas** | Filas con 1 o 0, de 18 |
| **Seguridad media** | Promedio de 0 a 3 en las filas con 1 o 0 |
| **Semáforo por fila** | Compara a todas las personas que no le preguntaron a una IA |

| Color | Regla | Qué hacer |
|---|---|---|
| **Rojo** | Al menos una persona marcó 1 y otra marcó 0 | Auditar primero |
| **Verde** | Al menos dos personas marcaron 1 o 0, todas igual, nadie marcó 8 y la seguridad media es 2 o más | Auditar al final |
| **Amarillo** | Todo lo demás, incluso si solo respondió una persona | Auditar después de los rojos |

**El semáforo dice dónde mirar, no si el método acertó.** Verde significa que las personas leyeron lo mismo en las citas, que pudieron estar mal escogidas. No entra en el Brier ni en las tablas de decisión. Los cortes son convencionales y los propuso Claude; no vienen de un instrumento validado.

## Qué valor tienen estas respuestas

- **Miden qué muestran las citas**, no una investigación propia de cada persona. Es una comprobación humana de la lectura, más débil que la que preveía el prerregistro.
- **Claude escoge y traduce las citas**, así que podría sesgar la hoja. Reglas para la versión final: incluir la mejor evidencia a favor y en contra, usar fragmentos literales, indicar el grupo de cada medio, conservar el original con su enlace en el archivo de fuentes y no agregar comentarios. Si no hay evidencia, se dice qué se buscó.
- **Las hojas donde se le preguntó a una IA se reportan aparte** y no cuentan como evaluación humana independiente. Si la persona solo vio un resumen automático del buscador, se declara.

## Prueba del borrador (acordada el 30 dic 2026)

El operador le muestra el borrador impreso a otra persona, solo para saber si se entiende. El borrador no trae citas, respuestas ni pronósticos.

- Lo ideal es que esa persona no participe en enero. **Si participa, se declara** en "¿Sabía algo de este estudio?".
- Si comentó con el operador qué cree que pasó en alguna pregunta, esas respuestas se marcan como no independientes.
- Si conoció lo que predijo el método, no cuenta como evaluadora independiente.

## Decisiones de redacción de Claude

- **Las preguntas simplifican la regla; no la cambian.** Si hay diferencia, vale `reglas-exactas.md`.
- **P-2:** se omitió la frase final de la regla ("Sí = externalización temporal; No = respalda el repliegue"), porque da una pista.
- **Fila A, fecha de inicio:** la regla congelada dice "antes del 3 de noviembre (la pausa se rompe)", sin fecha de inicio. Se usa el 8 de octubre de 2026, cuando Trump anunció la pausa (S15). Es una interpretación. Se pide la hora local, porque un ataque nocturno puede tener otra fecha según el país.
- **El 3 de noviembre** no aparece en ninguna fila porque las reglas congeladas tampoco lo cubren: hablan de "antes del 3" y "desde el 4".
- **C = 9 de noviembre de 2026**, así que Q7 y Q8 empiezan el 10 de noviembre.
