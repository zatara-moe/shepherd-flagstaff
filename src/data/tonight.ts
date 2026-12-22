// Facts for two pages: "Free meals by day" and "Where to get warm tonight".
// Hours and numbers that belong to a listing stay in the listing. This file
// holds the week as a person sees it. Checked against the Food Center's own
// page (hotfood.org/find-food), the library's hours page, 211 and Coconino
// County Senior Services. The build stops when CHECKED is over 6 months old.
import type { Lang } from "../i18n";
export const CHECKED = "2026-12";

type Two = Record<Lang, string>;
export interface Row { time: Two; what: Two; at?: string; slug?: string }

const FFFC = "flagstaff-family-food-center", SRM = "sunshine-rescue-mission";
const BANK = "flagstaff-family-food-bank", STOP = "fffc-mobile-pantry";
const same = (s: string): Two => ({ en: s, es: s });

/** Meals served seven days a week, in the order of the day. */
export const EVERY_DAY: Row[] = [
  { time: same("7 am"), what: { en: "Breakfast at Sunshine Rescue Mission. Call first.", es: "Desayuno en Sunshine Rescue Mission. Llame antes." }, slug: SRM },
  { time: { en: "10 am to 2 pm", es: "10 am a 2 pm" }, what: { en: "Sack lunch to go at Flagstaff Family Food Center", es: "Almuerzo para llevar en Flagstaff Family Food Center" }, slug: FFFC },
  { time: { en: "Noon", es: "Mediodía" }, what: { en: "Lunch at Sunshine Rescue Mission. Call first.", es: "Almuerzo en Sunshine Rescue Mission. Llame antes." }, slug: SRM },
  { time: { en: "4 to 5:30 pm", es: "4 a 5:30 pm" }, what: { en: "Hot dinner at Flagstaff Family Food Center. Eat there or take it with you.", es: "Cena caliente en Flagstaff Family Food Center. Coma ahí o llévesela." }, slug: FFFC },
  { time: same("6 pm"), what: { en: "Dinner at Sunshine Rescue Mission", es: "Cena en Sunshine Rescue Mission" }, slug: SRM },
];

const senior: Row = { time: { en: "Noon", es: "Mediodía" }, what: { en: "Hot lunch for people 60 and older. Reserve by 2 pm the weekday before. $4 suggested.", es: "Almuerzo caliente para mayores de 60 años. Reserve antes de las 2 pm del día hábil anterior. Se sugieren $4." }, at: "245 N. Thorpe Rd", slug: "senior-lunch-flagstaff" };
const boxes: Row = { time: { en: "9 am to 1 pm", es: "9 am a 1 pm" }, what: { en: "Food boxes at the Food Bank. Drive-through only.", es: "Cajas de comida en el Food Bank. Solo en carro." }, at: "3805 E. Huntington Dr", slug: BANK };
const box = (en: string, es: string, place: string, at: string): Row => ({ time: { en, es }, what: { en: `Food boxes at ${place}`, es: `Cajas de comida en ${place}` }, at, slug: STOP });

/** What each day adds to the everyday meals. Keys follow the schedule badge. */
export const DAYS: { id: string; name: Two; rows: Row[] }[] = [
  { id: "monday", name: { en: "Monday", es: "Lunes" }, rows: [senior] },
  { id: "tuesday", name: { en: "Tuesday", es: "Martes" }, rows: [boxes, box("10 am to noon", "10 am a mediodía", "Kinsey Elementary School", "1601 S. Lone Tree Rd"), senior, box("2 to 4 pm", "2 a 4 pm", "Highland Fire Station 23", "3350 Old Munds Hwy")] },
  { id: "wednesday", name: { en: "Wednesday", es: "Miércoles" }, rows: [boxes, box("10 am to noon", "10 am a mediodía", "The Church of Jesus Christ of Latter-day Saints", "Leupp"), senior] },
  { id: "thursday", name: { en: "Thursday", es: "Jueves" }, rows: [boxes, senior] },
  { id: "friday", name: { en: "Friday", es: "Viernes" }, rows: [boxes, box("9 to 11 am", "9 a 11 am", "Killip Elementary School", "2300 E. 6th Ave"), senior, box("1:30 to 3:30 pm", "1:30 a 3:30 pm", "Coconino Community College", "3000 N. 4th St")] },
  { id: "saturday", name: { en: "Saturday", es: "Sábado" }, rows: [boxes, box("9 to 11 am", "9 a 11 am", "Summit Fire Station 32", "8905 Koch Field Dr")] },
  { id: "sunday", name: { en: "Sunday", es: "Domingo" }, rows: [] },
];

/** Holiday notes. Each one disappears after its date. */
export const HOLIDAY: { until: string; meals: Two; warm: Two }[] = [
  { until: "2027-01-01",
    meals: { en: "The Food Center kitchen stays open as usual on Christmas and New Year's Day. No food boxes on December 25, December 26 or January 1.", es: "La cocina del Food Center abre como siempre en Navidad y Año Nuevo. No hay cajas de comida el 25 de diciembre, el 26 de diciembre ni el 1 de enero." },
    warm: { en: "Both libraries are closed on Christmas Day. City buildings may also close early on December 24 and all day January 1, so call first. The shelter is open every day of the year.", es: "Las dos bibliotecas cierran el día de Navidad. Los edificios de la Ciudad también pueden cerrar temprano el 24 de diciembre y todo el 1 de enero, así que llame antes. El refugio abre todos los días del año." } },
];
