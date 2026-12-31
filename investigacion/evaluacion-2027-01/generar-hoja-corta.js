// Genera la hoja corta para evaluadores humanos, en dos Word (cuadernillo de citas y hoja de
// respuestas), y reglas-exactas.md. Los PDF se exportan desde Word con exportar-pdf.ps1.
// Uso: NODE_PATH=<carpeta con el paquete docx>/node_modules node generar-hoja-corta.js
// Las reglas exactas se leen de las etiquetas congeladas de git, no de este archivo.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const D = require('docx');
const BORRADOR = true;
const archivo = n => path.join(__dirname, `${n}${BORRADOR ? '-BORRADOR' : ''}.docx`);

// ---------- Reglas congeladas ----------
const git = (tag, f) => execFileSync('git', ['show', `${tag}:investigacion/${f}`], { cwd: __dirname, encoding: 'utf8', maxBuffer: 1e7 }).replace(/\r\n/g, '\n');
const PRE = git('prerregistro-2026-10-25', 'protocolo-evaluacion-cierre-2026.md');
const PC = git('diseno-ab-2026-11-01', 'ab-s16/preguntas-comunes.md');
const limpio = s => s.replace(/\*\*/g, '').trim();
const una = (doc, re) => { const m = [...doc.matchAll(re)]; if (m.length !== 1) throw Error(`${re}: ${m.length} coincidencias`); return limpio(m[0][1]); };
const fila3 = id => una(PRE, new RegExp(`^\\| ${id.replace('.', '\\.')} \\| (\\*\\*¿.*?) \\|`, 'gm'));
const filaP = id => una(PRE, new RegExp(`^\\| ${id} \\| [^|]*\\| (.*?) \\| 0,\\d+ \\|`, 'gm'));
const filaQ = id => una(PC, new RegExp(`^\\| ${id} \\| (.*?) \\| \\d+ \\w+ 202\\d \\|`, 'gm'));
// P-2 dice al final qué significaría cada respuesta; eso se omite para no influir.
const sinLectura = t => { const i = t.indexOf(' Sí = externalización'); if (i < 0) throw Error('P-2 cambió'); return t.slice(0, i); };
const R = {
  bloques: una(PRE, /^\*\*Bloques de fuentes\*\* \(.*?\): (.*)$/gm),
  excl: una(PRE, /^\*\*Exclusión:\*\* (.*)$/gm),
  t1a: una(PRE, /^\| \*\*Confirmada\*\* \| (.*?) \|/gm),
  t1b: una(PRE, /^\| \*\*Debilitada\*\* \| (.*?) \|/gm),
  k26: una(PRE, /^- \*\*Se cumple\*\* si (entre el 4 nov.*)$/gm),
  esp: una(PRE, /^\*\*Caso especial:\*\* si hay (.*?\(la pausa se rompe\))/gm),
};

// ---------- Preguntas en lenguaje sencillo ----------
// q: pregunta; r: cuándo cuenta como SÍ; id: ítem congelado; f: regla congelada
const Q = [
  { id: '3.1', c: 'Los demócratas ganaron la Cámara de Representantes de Estados Unidos', q: '¿El Partido Demócrata ganó la mayoría de la Cámara de Representantes de Estados Unidos en las elecciones del 3 de noviembre?',
    r: 'consiguió 218 puestos o más, según la agencia AP o los resultados oficiales conocidos hasta el 31 de diciembre.', f: [fila3('3.1')] },
  { id: '3.4 y Q3', c: 'Netanyahu era primer ministro de Israel el 31 de diciembre', q: '¿Benjamín Netanyahu era primer ministro de Israel el 31 de diciembre?',
    r: 'estaba en el cargo, aunque fuera de manera interina.', f: [fila3('3.4')] },
  { id: '3.5 y Q4', c: 'Estados Unidos estaba en recesión', q: '¿Estados Unidos estaba en recesión, según los datos publicados hasta el 31 de diciembre?',
    r: 'la oficina oficial de estadísticas (BEA) reportó dos trimestres seguidos de caída de la economía (PIB real) en 2026, o el comité que declara las recesiones (NBER) anunció una que empezó en 2026.', f: [fila3('3.5')] },
  { id: '3.2 y Q1', c: 'Había acuerdo nuclear entre Estados Unidos e Irán', q: '¿Había un acuerdo nuclear entre Estados Unidos e Irán al 31 de diciembre?',
    r: 'se cumplen las tres cosas: el texto es público, incluye inspecciones de la agencia nuclear de la ONU (OIEA) y Estados Unidos anunció oficialmente algún alivio de sanciones. No cuentan los permisos humanitarios de rutina.', f: [fila3('3.2')] },
  { id: '3.3 y Q2', c: 'Irán tenía un arma nuclear lista para usar', q: '¿Irán tenía un arma nuclear lista para usar al 31 de diciembre?',
    r: 'se detectó una prueba nuclear, o Irán lo anunció oficialmente, o lo afirmó en público la OIEA o el director de inteligencia nacional de Estados Unidos.', f: [fila3('3.3')] },
  { id: '3.6 y Q5', c: 'Israel se anexó parte del Líbano, o dejó de funcionar el gobierno libanés', q: '¿Israel se anexó parte del Líbano, o dejó de funcionar el gobierno libanés, al 31 de diciembre?',
    r: 'Israel declaró que ese territorio es suyo de forma permanente, o el Líbano se quedó sin gabinete (ni siquiera interino) o sin control de Beirut, su capital.', f: [fila3('3.6')] },
  { id: 'P-1', c: 'Sanciones, sabotajes o ataques de aliados de Irán (10 oct – 3 nov)', q: 'Entre el 10 de octubre y el 3 de noviembre, ¿pasó al menos una de estas tres cosas?',
    r: 'Estados Unidos puso sanciones nuevas a Irán; o un gobierno acusó a Irán o a sus aliados de un ciberataque, sabotaje o complot fuera de Irán; o los hutíes de Yemen u otras milicias aliadas de Irán atacaron fuerzas o instalaciones de Estados Unidos o de Arabia Saudita.', f: [filaP('P-1')] },
  { id: 'P-3', c: 'Irán o sus aliados dejaron estadounidenses muertos o heridos (20 oct – 3 nov)', q: 'Entre el 20 de octubre y el 3 de noviembre, ¿Irán o sus aliados atacaron fuerzas o instalaciones de Estados Unidos y dejaron estadounidenses muertos o heridos?',
    r: 'los muertos o heridos estadounidenses están confirmados.', f: [filaP('P-3')] },
  { id: 'P-2 y Q6', c: 'Estados Unidos apoyó con ataques aéreos propios la ofensiva saudí en Yemen', q: 'Antes del 31 de diciembre, ¿Estados Unidos anunció o confirmó que apoyaba con sus propios ataques aéreos la ofensiva de Arabia Saudita en Yemen?',
    r: 'son ataques aéreos de Estados Unidos en apoyo directo a esa ofensiva.', f: [sinLectura(filaP('P-2'))] },
  { id: 'T1 (acuerdo o alto el fuego)', c: 'Había acuerdo o alto el fuego entre Estados Unidos e Irán', q: '¿Había un acuerdo o un alto el fuego entre Estados Unidos e Irán al 31 de diciembre?',
    r: 'se publicó un texto escrito, o voceros oficiales de los dos gobiernos confirmaron que pararon los ataques, aunque no haya texto.', f: [R.t1b] },
];
const TABLA = [
  ['A', 'Estados Unidos atacó territorio de Irán', '8 oct – 2 nov'],
  ['B', 'Estados Unidos atacó territorio de Irán', '4 – 9 nov'],
  ['C', 'Estados Unidos atacó territorio de Irán', '10 nov – 31 dic'],
  ['D', 'Estados Unidos atacó territorio de Irán', '1 – 2 ene 2027'],
  ['E', 'Israel atacó territorio de Irán', '4 – 9 nov'],
  ['F', 'Israel atacó territorio de Irán', '10 nov – 31 dic'],
  ['G', 'Trump le dio a Irán un ultimátum con plazo exacto', '4 – 9 nov'],
  ['H', 'Trump le dio a Irán un ultimátum con plazo exacto', '10 nov – 2 ene'],
];
const N = Q.length + 1;

// ---------- Reglas exactas (archivo aparte, no se imprime con la hoja) ----------
const reglas = ['# Reglas exactas de la hoja corta', '',
  '> Generado por `generar-hoja-corta.js` a partir de las etiquetas congeladas de git. Si una pregunta de la hoja no coincide con estas reglas, **valen estas**.',
  '> Se omiten las hipótesis, las probabilidades y lo que significaría cada respuesta. No se reparte con la hoja; se le muestra a quien la pida.', '',
  ...Q.flatMap((x, i) => [`**Pregunta ${i + 1}.** ${x.f.join(' ')}`, '']),
  `**Pregunta ${N}** (ataques y ultimátums):`, '',
  `- ${R.t1a}`, `- ${R.k26}`, `- ${R.esp}`, `- ${filaQ('Q7')} (C = 9 de noviembre de 2026)`, `- ${filaQ('Q8')} (C = 9 de noviembre de 2026)`, `- Exclusión: ${R.excl}`, '',
  `**Bloques de fuentes.** ${R.bloques}`, ''].join('\n');
fs.writeFileSync(path.join(__dirname, 'reglas-exactas.md'), reglas);

// ---------- Formato ----------
const F = 'Arial', W = 12240 - 2 * 1080, GRIS = '595959', AZUL = '1F3864', CLARO = 'E7ECF4';
const T = (t, o = {}) => new D.TextRun({ text: t, font: F, size: 22, ...o });
const P = (c, o = {}) => new D.Paragraph({ children: Array.isArray(c) ? c : [T(c)], spacing: { after: 90, line: 260 }, ...o });
const H = (t, o = {}) => new D.Paragraph({ heading: D.HeadingLevel.HEADING_1, children: [new D.TextRun(t)], ...o });
const V = t => new D.Paragraph({ children: Array.isArray(t) ? t : [T(t)], numbering: { reference: 'num', level: 0 }, spacing: { after: 60, line: 260 } });
const cuadro = () => new D.TextRun({ text: '☐', font: 'Segoe UI Symbol', size: 26 });
const caja = (t, sep = '        ') => [cuadro(), T(' ' + t + sep)];
const raya = { style: D.BorderStyle.SINGLE, size: 6, color: '7F7F7F', space: 1 };
const linea = (o = {}) => new D.Paragraph({ children: [T(' ')], spacing: { before: 0, after: 0, line: 440, lineRule: D.LineRuleType.EXACT }, border: { bottom: raya, between: raya }, ...o });
const borde = { style: D.BorderStyle.SINGLE, size: 4, color: 'A6A6A6' };
const bordes = { top: borde, bottom: borde, left: borde, right: borde };
const celda = (c, w, o = {}) => new D.TableCell({ children: c, width: { size: w, type: D.WidthType.DXA }, borders: bordes, margins: { top: 70, bottom: 70, left: 120, right: 120 }, verticalAlign: D.VerticalAlign.CENTER, ...o });
const tabla = (anchos, filas) => new D.Table({ width: { size: anchos.reduce((a, b) => a + b), type: D.WidthType.DXA }, columnWidths: anchos, rows: filas });
const fila = (celdas, o = {}) => new D.TableRow({ cantSplit: true, children: celdas, ...o });
const K = { keepNext: true };
const C = { spacing: { before: 0, after: 40, line: 250 } };
const FUENTES = n => [P([T('Qué dicen los medios', { bold: true, size: 20 }), T(BORRADOR ? '  (aquí irán citas cortas en español)' : '', { size: 20, color: GRIS })], { ...C, ...K }),
  ...Array.from({ length: n }, (_, i) => P([T(`${i + 1}. Medio, país y fecha: «…»`, { size: 20, color: GRIS })], { ...C, ...K }))];
const espacio = () => P('', { spacing: { before: 0, after: 60, line: 160, lineRule: D.LineRuleType.EXACT } });
const SOMBRA = { shading: { type: D.ShadingType.CLEAR, fill: CLARO } };
const tarjeta = (x, i) => [
  tabla([W], [
    fila([celda([P([T(`${i + 1}. ${x.q}`, { bold: true })], { ...C, ...K }), P([T('Es SÍ si ', { size: 20, bold: true }), T(x.r, { size: 20 })], { ...C, ...K })], W, SOMBRA)]),
    fila([celda(FUENTES(3), W)]),
  ]), espacio() ];

// ---------- Cuadernillo ----------
const cuadernillo = [
  new D.Paragraph({ heading: D.HeadingLevel.TITLE, children: [new D.TextRun('Cuadernillo: noticias internacionales de 2026')] }),
  P(`Gracias por ayudar. Son ${N} preguntas sobre cosas que pudieron pasar o no a finales de 2026. Lea aquí las citas y marque en la hoja de respuestas lo que muestran. No tiene que buscar nada ni saber del tema.`),
  H('Cómo responder'),
  P('En cada fila de la hoja de respuestas, encierre dos números: uno de respuesta y uno de seguridad.', K),
  tabla([2300, W - 2300], [
    ['1 = SÍ', 'Al menos dos medios de grupos distintos muestran que pasó.'],
    ['0 = NO', 'Al menos dos medios de grupos distintos muestran que no pasó.'],
    ['8 = NO ALCANZA', 'Entendí la pregunta, pero las citas no alcanzan para decidir.'],
    ['9 = NO SÉ', 'No entendí la pregunta o no me siento capaz de responderla. También sirve.'],
  ].map(([a, b]) => fila([celda([P([T(a, { bold: true })], C)], 2300, SOMBRA), celda([P(b, C)], W - 2300)]))),
  P([T('Seguridad: ', { bold: true }), T('0 = nada, 1 = poca, 2 = bastante, 3 = mucha. Si marcó 9, déjela en blanco.')], { spacing: { before: 120, after: 90, line: 260 } }),
  P('Los números son códigos para leer rápido las respuestas. No son puntos: no hay puntaje bueno ni malo.'),
  P('Hay ocho grupos de medios: agencias internacionales, Estados Unidos, Europa, países árabes, Irán, Israel, China y América Latina. Dos medios del mismo grupo cuentan como uno.'),
  H('Tenga en cuenta'),
  V([T('Marque lo que muestran las citas', { bold: true }), T(', no lo que recuerda ni lo que cree.')]),
  V([T('Responda a solas', { bold: true }), T(' y no lo comente con quien lo invitó ni con otros que la estén llenando.')]),
  V([T('No busque este estudio en internet', { bold: true }), T(' hasta entregar la hoja.')]),
  V([T('Si le falta tiempo, pare donde quiera.', { bold: true }), T(' Lo que alcance a responder sirve.')]),
  P('Las citas las escogió y tradujo un programa de inteligencia artificial (Claude), y puede equivocarse. Si algo le parece raro, escríbalo en la hoja de respuestas. Cuando termine el estudio, puede pedir que le cuenten de qué trataba y qué resultó.', { spacing: { before: 80, after: 90, line: 260 } }),
  H('Las preguntas', { pageBreakBefore: true }),
  P('Si no dice el año, es 2026.', K),
  ...Q.flatMap(tarjeta),
  tabla([W], [
    fila([celda([
      P([T(`${N}. Ataques y ultimátums`, { bold: true })], { ...C, ...K }),
      P([T('Con estas citas se responden las filas A a H. Se separan por fechas a propósito.', { size: 20 })], { ...C, ...K }),
      P([T('Ataque: ', { bold: true, size: 20 }), T('solo cuentan los ataques aéreos o con misiles dentro de Irán. No cuentan ataques a barcos, a grupos aliados de Irán ni ciberataques.', { size: 20 })], { ...C, ...K }),
      P([T('Plazo exacto: ', { bold: true, size: 20 }), T('una fecha o un número de horas o días para atacar. No cuenta «pronto», «muy pronto» ni «en los próximos días».', { size: 20 })], { ...C, ...K })], W, SOMBRA)]),
    fila([celda(FUENTES(8), W)]),
  ]),
];

// ---------- Hoja de respuestas ----------
const A = [560, W - 560 - 8 * 610, ...Array(8).fill(610)];
const cel = (t, w, o = {}) => celda([new D.Paragraph({ alignment: o.centro ? D.AlignmentType.CENTER : D.AlignmentType.LEFT, children: [T(t, { size: o.size || 19, bold: !!o.bold })] })], w, { margins: { top: 40, bottom: 40, left: o.centro ? 20 : 100, right: o.centro ? 20 : 80 }, ...(o.sombra ? SOMBRA : {}), ...(o.span ? { columnSpan: o.span } : {}) });
const suma = (a, b) => A.slice(a, b).reduce((x, y) => x + y);
const alto = v => ({ height: { value: v, rule: D.HeightRule.ATLEAST } });
const item = (n, t) => fila([cel(n, A[0], { centro: true, bold: true }), cel(t, A[1]), ...['1', '0', '8', '9'].map((x, j) => cel(x, A[2 + j], { centro: true, size: 22 })), ...['0', '1', '2', '3'].map((x, j) => cel(x, A[6 + j], { centro: true, size: 22, sombra: true }))], alto(500));
const rejilla = tabla(A, [
  fila([cel('Según las citas, ¿pasó esto?', suma(0, 2), { bold: true, span: 2 }), cel('Respuesta', suma(2, 6), { bold: true, centro: true, span: 4 }), cel('Seguridad', suma(6, 10), { bold: true, centro: true, span: 4, sombra: true })], { tableHeader: true }),
  fila([cel('Encierre un número de cada lado.', suma(0, 2), { span: 2 }), ...['SÍ', 'NO', 'NO AL- CANZA', 'NO SÉ'].map((x, j) => cel(x, A[2 + j], { centro: true, size: 14, bold: true })), ...['Nada', 'Poca', 'Bas- tante', 'Mucha'].map((x, j) => cel(x, A[6 + j], { centro: true, size: 14, sombra: true }))], { tableHeader: true }),
  ...Q.map((x, i) => item(String(i + 1), x.c)),
  ...TABLA.map(([l, t, f]) => item(`${N}${l}`, `${t} (${f})`)),
]);
const datos = tabla([3900, W - 3900], ['Fecha', 'A qué se dedica o qué estudió', '¿Conoce a quien lo invitó? ¿De dónde?', '¿Sabía algo de este estudio?'].map(t => fila([cel(t, 3900, { size: 20 }), cel('', W - 3900)], alto(420))));
const respuestas = [
  new D.Paragraph({ heading: D.HeadingLevel.TITLE, children: [new D.TextRun('Hoja de respuestas')] }),
  P([T('Código: E_____', { bold: true }), T('  (lo pone quien lo invitó). No escriba su nombre.')]),
  rejilla,
  H('Sobre usted', { pageBreakBefore: true }),
  P('Sus respuestas y estos datos se publicarán en internet con un código, sin su nombre. La hoja de papel no se publica. Participar es voluntario, y puede retirarse antes de que se publiquen.', K),
  datos,
  P(caja('Acepto que mis respuestas se publiquen con un código, sin mi nombre.', ''), { spacing: { before: 140, after: 0 } }),
  H('¿Buscó algo por su cuenta?'),
  P('Marque todo lo que aplique. No hay respuesta mala.', K),
  P(caja('No, solo leí las citas', ''), { ...C, ...K }),
  P(caja('Sí, busqué en internet o en otros medios', ''), { ...C, ...K }),
  P(caja('Al buscar, me salió una respuesta de inteligencia artificial (por ejemplo, la de Google) y la leí', ''), { ...C, ...K }),
  P(caja('Le pregunté a una inteligencia artificial (ChatGPT, Gemini u otra)', ''), { ...C, ...K }),
  P('Si buscó, ¿en qué preguntas?', { spacing: { before: 120, after: 0 }, ...K }), linea(),
  H('Comentarios (si quiere)'),
  P(`Si marcó SÍ en la fila ${N}A, ¿qué fecha y qué hora local dan las citas?`, { ...K, spacing: { before: 0, after: 0 } }), linea(),
  P('¿Algo le pareció confuso, raro o sesgado? ¿Quiere explicar alguna respuesta?', { ...K, spacing: { before: 160, after: 0 } }), linea(K), linea(K), linea(K), linea(),
];

const est = (size, before, after) => ({ run: { font: F, size, bold: true, color: AZUL }, paragraph: { spacing: { before, after }, keepNext: true } });
const guardar = (nombre, titulo, hijos) => D.Packer.toBuffer(new D.Document({
  title: titulo, creator: 'ICM', description: BORRADOR ? 'Borrador sin citas' : '',
  styles: { default: { document: { run: { font: F, size: 22, language: { value: 'es-CO' } } }, title: est(34, 0, 100), heading1: est(26, 220, 100) } },
  numbering: { config: [{ reference: 'num', levels: [{ level: 0, format: D.LevelFormat.DECIMAL, text: '%1.', alignment: D.AlignmentType.LEFT, style: { run: { font: F, size: 22 }, paragraph: { indent: { left: 460, hanging: 340 } } } }] }] },
  sections: [{ properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, bottom: 1000, left: 1080, right: 1080, header: 520, footer: 480 } } },
    headers: { default: new D.Header({ children: [new D.Paragraph({ alignment: D.AlignmentType.RIGHT, children: [T(BORRADOR ? 'BORRADOR — NO REPARTIR' : titulo, { size: 20, bold: BORRADOR, color: BORRADOR ? 'C00000' : GRIS })] })] }) },
    footers: { default: new D.Footer({ children: [new D.Paragraph({ alignment: D.AlignmentType.CENTER, children: [new D.TextRun({ font: F, size: 18, color: GRIS, children: [`${titulo}, página `, D.PageNumber.CURRENT, ' de ', D.PageNumber.TOTAL_PAGES] })] })] }) },
    children: hijos }],
})).then(b => { fs.writeFileSync(archivo(nombre), b); console.log('ok', archivo(nombre), b.length); });
guardar('cuadernillo', 'Cuadernillo', cuadernillo).then(() => guardar('hoja-respuestas', 'Hoja de respuestas', respuestas));
