// Every link to a sister site, once, in English and Spanish. Need-page
// sections (src/data/sections.ts) pick from these by key, so a guide shows
// up right next to the places it helps with, not in a pile at the bottom.
// Spanish pages link to the sister site's Spanish page where one exists.
import { DLC, MOE, MAMA, FC, LW, NT, HFA, FP, SD, type FamilyLink } from "./family";

type Pair = { en: FamilyLink; es: FamilyLink };
const P = (slug: string) => `${DLC}/es/oracion/${slug}/`;

export const LINKS: Record<string, Pair> = {
  // NeighborTable (given by Digital Lutheran Church): a neighbor names one
  // specific need, a local church or charity vouches, and neighbors give
  // straight to them. Placed where a gap is specific: rent short, groceries.
  "nt-share": {
    en: { site: "NeighborTable", title: "Short on rent or groceries this month?", line: "Ask neighbors for one specific need. A local church vouches, and gifts go straight to you.", url: `${NT}/post` },
    es: { site: "NeighborTable", title: "¿Le falta para la renta o la comida este mes?", line: "Pida a sus vecinos una cosa concreta. Una iglesia local responde por usted y la ayuda le llega directo (en inglés).", url: `${NT}/post` } },
  "moe-games": {
    en: { site: "MOE", title: "Free games for kids while you wait", line: "Opens right on any phone.", url: `${MOE}/play` },
    es: { site: "MOE", title: "Juegos para niños mientras espera", line: "Se abre en cualquier teléfono.", url: `${MOE}/es/jugar` } },
  "moe-breathe": {
    en: { site: "MOE", title: "Breathe", line: "A circle that slows your breathing.", url: `${MOE}/play/breathe` },
    es: { site: "MOE", title: "Respirar", line: "Un círculo que calma su respiración.", url: `${MOE}/es/jugar/respirar` } },
  "moe-kids-guides": {
    en: { site: "MOE", title: "Autism and ADHD guides for parents", line: "Free, private, plain language.", url: `${MOE}/kids` },
    es: { site: "MOE", title: "Guías de autismo y TDAH para familias", line: "Gratis, privadas, en palabras claras.", url: `${MOE}/es/familias` } },
  "moe-adults-free": {
    en: { site: "MOE", title: "Free programs autistic adults may qualify for", line: "What exists and how to ask.", url: `${MOE}/adults/free-help` },
    es: { site: "MOE", title: "Programas gratis para adultos autistas", line: "Qué existe y cómo pedirlo.", url: `${MOE}/es/adultos/ayuda-gratis` } },
  "moe-too-much": {
    en: { site: "MOE", title: "When it's too much", line: "For overload and shutdown.", url: `${MOE}/adults/too-much` },
    es: { site: "MOE", title: "Cuando es demasiado", line: "Para la sobrecarga y el agotamiento.", url: `${MOE}/es/adultos/demasiado` } },
  "moe-work": {
    en: { site: "MOE", title: "Work, for autistic adults", line: "Asking for what helps you at work.", url: `${MOE}/adults/work` },
    es: { site: "MOE", title: "El trabajo, para adultos autistas", line: "Cómo pedir lo que le ayuda.", url: `${MOE}/es/adultos/trabajo` } },
  "mama-flagstaff": {
    en: { site: "Mama Shepherd", title: "Help for Flagstaff mothers", line: "Local help, sorted by your child's age.", url: `${MAMA}/flagstaff` },
    es: { site: "Mama Shepherd", title: "Ayuda para mamás en Flagstaff", line: "Ayuda local, según la edad de su hijo.", url: `${MAMA}/es/flagstaff` } },
  "mama-nd": {
    en: { site: "Mama Shepherd", title: "For neurodivergent moms", line: "And moms of autistic, ADHD or dyslexic kids.", url: `${MAMA}/neurodivergent` },
    es: { site: "Mama Shepherd", title: "Para mamás neurodivergentes", line: "Y mamás de niños con autismo, TDAH o dislexia.", url: `${MAMA}/es/neurodivergente` } },
  "fc-police-stop": {
    en: { site: "Free Constitution", title: "If police stop you", line: "What you can say, and what you don't have to.", url: `${FC}/situations/being-questioned-by-police/` },
    es: { site: "Free Constitution", title: "Si la policía lo detiene", line: "Qué puede decir (en inglés).", url: `${FC}/situations/being-questioned-by-police/` } },
  "fc-searched": {
    en: { site: "Free Constitution", title: "If police search you", line: "Your rights about searches.", url: `${FC}/situations/searched-by-police/` },
    es: { site: "Free Constitution", title: "Si la policía lo registra", line: "Sus derechos (en inglés).", url: `${FC}/situations/searched-by-police/` } },
  "fc-situations": {
    en: { site: "Free Constitution", title: "Your rights, situation by situation", line: "Police, school, work, voting, posting online.", url: `${FC}/situations/` },
    es: { site: "Free Constitution", title: "Sus derechos, situación por situación", line: "Policía, escuela, trabajo (en inglés).", url: `${FC}/situations/` } },
  "fc-immigration": {
    en: { site: "Free Constitution", title: "Immigration agents at the door", line: "What the Constitution says you can do.", url: `${FC}/situations/immigration-agents-at-the-door/` },
    es: { site: "Free Constitution", title: "Agentes de inmigración en la puerta", line: "Lo que dice la Constitución (en inglés).", url: `${FC}/situations/immigration-agents-at-the-door/` } },
  "fc-work": {
    en: { site: "Free Constitution", title: "Your rights at work", line: "Plain answers for workers.", url: `${FC}/situations/at-work/` },
    es: { site: "Free Constitution", title: "Sus derechos en el trabajo", line: "Respuestas claras (en inglés).", url: `${FC}/situations/at-work/` } },
  "dlc-anxiety": {
    en: { site: "Digital Lutheran Church", title: "A prayer for anxiety", line: "Short, plain words for a hard moment.", url: `${DLC}/pray/for/anxiety/` },
    es: { site: "Digital Lutheran Church", title: "Una oración para la ansiedad", line: "Palabras cortas para un momento difícil.", url: P("ansiedad") } },
  "dlc-pastor": {
    en: { site: "Digital Lutheran Church", title: "Talk to a pastor", line: "Free. You don't have to belong to a church.", url: `${DLC}/care/find-a-pastor/` },
    es: { site: "Digital Lutheran Church", title: "Hablar con un pastor", line: "Gratis (en inglés).", url: `${DLC}/care/find-a-pastor/` } },
  "dlc-alone": {
    en: { site: "Digital Lutheran Church", title: "A prayer when you feel alone", line: "You are not the only one up tonight.", url: `${DLC}/pray/for/feeling-alone/` },
    es: { site: "Digital Lutheran Church", title: "Una oración cuando se siente solo", line: "No es la única persona despierta esta noche.", url: P("soledad") } },
  "dlc-before-sleep": {
    en: { site: "Digital Lutheran Church", title: "A prayer before sleep", line: "Wherever you're sleeping tonight.", url: `${DLC}/pray/for/before-sleep/` },
    es: { site: "Digital Lutheran Church", title: "Una oración antes de dormir", line: "Dondequiera que duerma esta noche.", url: P("antes-de-dormir") } },
  "dlc-before-meals": {
    en: { site: "Digital Lutheran Church", title: "A prayer before meals", line: "A short grace.", url: `${DLC}/pray/for/before-meals/` },
    es: { site: "Digital Lutheran Church", title: "Una oración antes de comer", line: "Una bendición corta.", url: P("antes-de-comer") } },
  "dlc-sick": {
    en: { site: "Digital Lutheran Church", title: "A prayer for someone who is sick", line: "For you or someone you love.", url: `${DLC}/pray/for/someone-who-is-sick/` },
    es: { site: "Digital Lutheran Church", title: "Una oración por alguien enfermo", line: "Por usted o por alguien que ama.", url: P("alguien-enfermo") } },
  "dlc-four-minutes": {
    en: { site: "Digital Lutheran Church", title: "Four Minutes of prayer", line: "Large text, plain words, any hour.", url: `${DLC}/pray/four-minutes/` },
    es: { site: "Digital Lutheran Church", title: "Oraciones para cada momento", line: "Letra grande, palabras sencillas.", url: `${DLC}/es/oracion/` } },
  "hfa-grief": {
    en: { site: "Hope for Americans", title: "Living with grief", line: "Plain, gentle steps, and support groups.", url: `${HFA}/grief/` },
    es: { site: "Hope for Americans", title: "Vivir con el duelo", line: "Pasos claros y grupos de apoyo (en inglés).", url: `${HFA}/grief/` } },
  "hfa-care": {
    en: { site: "Hope for Americans", title: "Caring for someone", line: "Finding free help, a break, and looking after yourself.", url: `${HFA}/care/` },
    es: { site: "Hope for Americans", title: "Cuidar a alguien", line: "Ayuda gratis y un descanso (en inglés).", url: `${HFA}/care/` } },
  "hfa-illness": {
    en: { site: "Hope for Americans", title: "Facing a serious illness", line: "Questions to ask, comfort care, and how hospice works.", url: `${HFA}/serious-illness/` },
    es: { site: "Hope for Americans", title: "Una enfermedad grave", line: "Qué preguntar y cómo funciona el hospicio (en inglés).", url: `${HFA}/serious-illness/` } },
  "fp-stories": {
    en: { site: "Fable Pixels", title: "Bible stories, read aloud", line: "Browse 40 stories by age or by length.", url: `${FP}/stories.html` },
    es: { site: "Fable Pixels", title: "Cuentos de la Biblia", line: "Para escuchar y jugar, en español.", url: `${FP}/es/` } },
  "sd-list": {
    en: { site: "Sherwood Digital", title: "List what you make or offer", line: "A free local listing for your work.", url: `${SD}/for-sellers/` },
    es: { site: "Sherwood Digital", title: "Anuncie lo que hace o vende", line: "Un anuncio local gratis (en inglés).", url: `${SD}/for-sellers/` } },
  "sd-gmail": {
    en: { site: "Sherwood Digital", title: "Make a Gmail address", line: "Step by step. You need one for most applications.", url: `${SD}/guides/make-a-gmail-address/` },
    es: { site: "Sherwood Digital", title: "Crear una cuenta de Gmail", line: "Paso a paso (en inglés).", url: `${SD}/guides/make-a-gmail-address/` } },
  "lw-family": {
    en: { site: "Luther's World", title: "Puzzles for families", line: "Short puzzles and lessons.", url: `${LW}/` },
    es: { site: "Luther's World", title: "Lecciones para familias", line: "Lecciones cortas.", url: `${LW}/es/aprende/` } },
};
