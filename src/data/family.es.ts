// Spanish versions of the family links. Where a sister site has a Spanish
// page, we link to it (DLC /es/oracion/, MOE /es/jugar/ and /es/viaje/,
// Mama Shepherd /es/, Luther's World /es/aprende/). Where it doesn't
// (Free Constitution, Free Scripture, DLC's pastor page), the line says
// "(en inglés)" so nobody is surprised. Checked in each repo, 2 Nov 2026.
import { DLC, MOE, MAMA, FC, FS, LW, type FamilyLink } from "./family";

export const SITES_ES = [
  { name: "Digital Lutheran Church", url: `${DLC}/es/`, line: "Oración a cualquier hora. Abierta a todos." },
  { name: "MOE", url: `${MOE}/es/`, line: "Guías gratis de autismo y TDAH, y juegos tranquilos para niños." },
  { name: "Mama Shepherd", url: `${MAMA}/es/`, line: "Respuestas claras para mamás, en español." },
  { name: "Free Constitution", url: `${FC}/`, line: "Sus derechos en palabras claras (en inglés)." },
  { name: "Free Scripture", url: `${FS}/`, line: "La Biblia, escena por escena (en inglés)." },
  { name: "Luther's World", url: `${LW}/es/aprende/`, line: "Lecciones cortas para familias." },
];

const P = (slug: string) => `${DLC}/es/oracion/${slug}/`;

export const FAMILY_FOR_ES: Record<string, FamilyLink[]> = {
  talk: [
    { site: "Digital Lutheran Church", title: "Una oración para la ansiedad", line: "Palabras cortas para un momento difícil.", url: P("ansiedad") },
    { site: "Digital Lutheran Church", title: "Hablar con un pastor", line: "Gratis, aunque no vaya a ninguna iglesia (en inglés).", url: `${DLC}/care/find-a-pastor/` },
    { site: "MOE", title: "Respirar", line: "Un círculo que calma su respiración.", url: `${MOE}/es/jugar/respirar` },
  ],
  outside: [
    { site: "Free Constitution", title: "Si la policía lo detiene", line: "Qué puede decir y qué no tiene que decir (en inglés).", url: `${FC}/situations/being-questioned-by-police/` },
    { site: "Free Constitution", title: "Si la policía lo registra", line: "Sus derechos sobre registros (en inglés).", url: `${FC}/situations/searched-by-police/` },
    { site: "Digital Lutheran Church", title: "Una oración antes de dormir", line: "Para el final de un día largo.", url: P("antes-de-dormir") },
  ],
  legal: [
    { site: "Free Constitution", title: "Sus derechos, situación por situación", line: "Policía, escuela, trabajo, votar (en inglés).", url: `${FC}/situations/` },
    { site: "Free Constitution", title: "Agentes de inmigración en la puerta", line: "Lo que dice la Constitución (en inglés).", url: `${FC}/situations/immigration-agents-at-the-door/` },
    { site: "Free Constitution", title: "Sus derechos en el trabajo", line: "Respuestas claras para trabajadores (en inglés).", url: `${FC}/situations/at-work/` },
  ],
  kids: [
    { site: "Mama Shepherd", title: "Ayuda para mamás en Flagstaff", line: "Ayuda local en el condado de Coconino.", url: `${MAMA}/es/flagstaff` },
    { site: "MOE", title: "Juegos tranquilos gratis", line: "Sin anuncios, sin cuentas. Buenos para esperar.", url: `${MOE}/es/jugar` },
    { site: "Luther's World", title: "Lecciones para familias", line: "Lecciones cortas.", url: `${LW}/es/aprende/` },
  ],
  disability: [
    { site: "MOE", title: "Guías de autismo y TDAH para familias", line: "Gratis, privadas, en palabras claras.", url: `${MOE}/es/familias` },
    { site: "MOE", title: "Programas gratis para adultos autistas", line: "Qué existe y cómo pedirlo.", url: `${MOE}/es/adultos/ayuda-gratis` },
    { site: "Mama Shepherd", title: "Para mamás neurodivergentes", line: "Y mamás de niños con autismo, TDAH o dislexia.", url: `${MAMA}/es/neurodivergente` },
  ],
  health: [
    { site: "MOE", title: "Cuando es demasiado", line: "Para la sobrecarga y el agotamiento.", url: `${MOE}/es/adultos/demasiado` },
    { site: "Digital Lutheran Church", title: "Una oración por alguien enfermo", line: "Por usted o por alguien que ama.", url: P("alguien-enfermo") },
  ],
  shelter: [
    { site: "Digital Lutheran Church", title: "Una oración cuando se siente solo", line: "No es la única persona despierta esta noche.", url: P("soledad") },
    { site: "Free Constitution", title: "Si la policía lo detiene", line: "Sus derechos (en inglés).", url: `${FC}/situations/being-questioned-by-police/` },
  ],
  food: [
    { site: "MOE", title: "Juegos para niños mientras espera", line: "Gratis, sin descargar. En cualquier teléfono.", url: `${MOE}/es/jugar` },
    { site: "Digital Lutheran Church", title: "Una oración antes de comer", line: "Una bendición corta.", url: P("antes-de-comer") },
  ],
  elders: [
    { site: "Digital Lutheran Church", title: "Oraciones para cada momento", line: "Letra grande, palabras sencillas.", url: `${DLC}/es/oracion/` },
  ],
  work: [
    { site: "Free Constitution", title: "Sus derechos en el trabajo", line: "Respuestas claras (en inglés).", url: `${FC}/situations/at-work/` },
    { site: "MOE", title: "El trabajo, para adultos autistas", line: "Cómo pedir lo que le ayuda.", url: `${MOE}/es/adultos/trabajo` },
  ],
};

export const PRAYERS_ES: FamilyLink[] = [
  { site: "Digital Lutheran Church", title: "Una oración para la ansiedad", line: "Cuando su mente no para.", url: P("ansiedad") },
  { site: "Digital Lutheran Church", title: "Una oración cuando se siente solo", line: "Para noches como esta.", url: P("soledad") },
  { site: "Digital Lutheran Church", title: "Una oración en el duelo", line: "Por cualquier pérdida.", url: P("duelo") },
  { site: "Digital Lutheran Church", title: "Una oración por alguien enfermo", line: "Por usted o por alguien que ama.", url: P("alguien-enfermo") },
  { site: "Digital Lutheran Church", title: "Una oración esperando noticias", line: "En un hospital, una corte, una llamada.", url: P("esperando-noticias") },
  { site: "Digital Lutheran Church", title: "Una oración por mis hijos", line: "Por las personas que carga.", url: P("mis-hijos") },
  { site: "Digital Lutheran Church", title: "Cuando no encuentra las palabras", line: "No tiene que saber cómo.", url: P("sin-palabras") },
  { site: "Digital Lutheran Church", title: "Una oración antes de dormir", line: "Dondequiera que duerma esta noche.", url: P("antes-de-dormir") },
  { site: "Digital Lutheran Church", title: "Una oración por la mañana", line: "Para empezar un día difícil.", url: P("manana") },
];

export const QUIET_ES: FamilyLink[] = [
  { site: "Digital Lutheran Church", title: "Todas las oraciones", line: "Para cada momento del día.", url: `${DLC}/es/oracion/` },
  { site: "Digital Lutheran Church", title: "Hablar con un pastor", line: "Gratis, nadie le pregunta a qué iglesia va (en inglés).", url: `${DLC}/care/find-a-pastor/` },
  { site: "Free Scripture", title: "Historias de la Biblia, escena por escena", line: "Palabras claras (en inglés).", url: `${FS}/stories/` },
  { site: "MOE", title: "Respirar", line: "No es una oración. Un círculo que le ayuda a calmarse.", url: `${MOE}/es/jugar/respirar` },
  { site: "MOE", title: "Sonidos constantes", line: "Ruido tranquilo para descansar.", url: `${MOE}/es/jugar/sonidos-constantes` },
];

export const KIDS_GAMES_ES: FamilyLink[] = [
  { site: "MOE", title: "Parejas", line: "Un juego de memoria tranquilo.", url: `${MOE}/es/jugar/parejas` },
  { site: "MOE", title: "Plástico de burbujas", line: "Revienta burbujas. Nada más.", url: `${MOE}/es/jugar/plastico-de-burbujas` },
  { site: "MOE", title: "Pueblito", line: "Toca el campo y aparece una casa.", url: `${MOE}/es/jugar/pueblito` },
  { site: "MOE", title: "Rompecabezas", line: "Una imagen tranquila en piezas.", url: `${MOE}/es/jugar/rompecabezas` },
  { site: "MOE", title: "Estanque", line: "Peces lentos. Toca el agua.", url: `${MOE}/es/jugar/estanque` },
  { site: "MOE", title: "Arena", line: "Viértela, amontónala, mira cómo se asienta.", url: `${MOE}/es/jugar/arena` },
  { site: "MOE", title: "Bloques suaves", line: "Bloques que caen, sin perder nunca.", url: `${MOE}/es/jugar/bloques-suaves` },
  { site: "MOE", title: "Mosaico", line: "Colorea con cuadritos. Prueba el modo espejo.", url: `${MOE}/es/jugar/mosaico` },
  { site: "MOE", title: "Sudoku", line: "Sin reloj, sin anuncios.", url: `${MOE}/es/jugar/sudoku` },
  { site: "MOE", title: "Rompecabezas deslizante", line: "Pon las piezas en orden.", url: `${MOE}/es/jugar/rompecabezas-deslizante` },
];

export const KIDS_TOGETHER_ES: FamilyLink[] = [
  { site: "MOE", title: "¿Qué prefieres?", line: "Preguntas chistosas para toda la mesa.", url: `${MOE}/es/viaje/que-prefieres` },
  { site: "MOE", title: "Lotería", line: "Busca cosas a tu alrededor.", url: `${MOE}/es/viaje/loteria` },
  { site: "MOE", title: "Tres en raya", line: "Dos jugadores, un teléfono.", url: `${MOE}/es/viaje/tres-en-raya` },
  { site: "MOE", title: "Placas", line: "Para el carro o la parada del autobús.", url: `${MOE}/es/viaje/placas` },
  { site: "Luther's World", title: "Lecciones y juegos", line: "Lecciones cortas para familias.", url: `${LW}/es/aprende/` },
];
