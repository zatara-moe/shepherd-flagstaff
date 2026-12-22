// The first step on a need page: one place, one sentence, one button, at the
// top. Everything else on the page comes after it. The number, address and
// hours badge come from the listing itself, so there is nothing to keep in
// sync except the sentence.
export interface Start { place: string; en: [string, string]; es: [string, string]; text?: string; next?: Next[]; more?: { to: string; en: string; es: string } }
/** Another place to show at some hours, in Flagstaff time: from <= now < to. Not used on holidays. */
export interface Next { place: string; from: string; to: string; en: [string, string]; es: [string, string] }
const SRM = "sunshine-rescue-mission";
const srmEn = "Breakfast at 7 am, lunch at noon and dinner at 6 pm. Anyone can eat.";
const srmEs = "Desayuno a las 7 am, almuerzo al mediodía y cena a las 6 pm. Todos pueden comer.";
export const START: Record<string, Start> = {
  food: { place: "flagstaff-family-food-center", more: { to: "/free-meals/", en: "See every free meal, by day", es: "Vea todas las comidas gratis, día por día" },
    next: [
      { place: SRM, from: "00:00", to: "07:30", en: ["Breakfast at 7 am", srmEn], es: ["Desayuno a las 7 am", srmEs] },
      { place: SRM, from: "17:30", to: "18:30", en: ["Dinner at 6 pm", srmEn], es: ["Cena a las 6 pm", srmEs] },
      { place: SRM, from: "18:30", to: "24:00", en: ["Breakfast tomorrow, 7 am", srmEn], es: ["Desayuno mañana, 7 am", srmEs] },
    ],
    en: ["Hungry right now?", "A hot dinner every day from 4 to 5:30 pm, and sack lunches from 10 am to 2 pm. Free, with no paperwork."],
    es: ["¿Tiene hambre ahora?", "Cena caliente todos los días de 4 a 5:30 pm, y almuerzo para llevar de 10 am a 2 pm. Gratis y sin papeles."] },
  shelter: { place: "flagstaff-shelter-services", more: { to: "/warm-tonight/", en: "More ways to get warm tonight", es: "Más formas de calentarse esta noche" },
    en: ["Need a bed tonight?", "Open 24 hours for adults 18 and older. Check-in begins at 4:30 pm. Call ahead if you can."],
    es: ["¿Necesita una cama esta noche?", "Abierto las 24 horas para adultos de 18 años o más. El registro empieza a las 4:30 pm. Llame antes si puede."] },
  outside: { place: "flagstaff-shelter-services", more: { to: "/warm-tonight/", en: "More ways to get warm tonight", es: "Más formas de calentarse esta noche" },
    en: ["Need to get warm?", "The door is open at any hour, day or night, for adults 18 and older."],
    es: ["¿Necesita calentarse?", "La puerta está abierta a cualquier hora, de día o de noche, para adultos de 18 años o más."] },
  talk: { place: "988-suicide-and-crisis-lifeline", text: "988",
    en: ["Someone will answer.", "Call or text 988, day or night. You don't have to be in crisis, and you don't have to know what to say."],
    es: ["Alguien le va a contestar.", "Llame al 988 de día o de noche. Para español, marque 2. No tiene que estar en crisis ni saber qué decir."] },
  money: { place: "211-arizona",
    en: ["Behind on rent or a bill?", "Call 211 first. A real person can tell you which funds are open this week."],
    es: ["¿Atrasado con la renta o un recibo?", "Llame primero al 211. Una persona real le dice qué fondos están abiertos esta semana."] },
  health: { place: "poore-medical-clinic",
    en: ["No insurance?", "This clinic is free for county residents without insurance who qualify. Call to make an appointment."],
    es: ["¿No tiene seguro?", "Esta clínica es gratis para residentes del condado sin seguro que califican. Llame para hacer una cita."] },
};
