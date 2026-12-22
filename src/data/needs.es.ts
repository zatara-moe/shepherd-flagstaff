import type { NeedPage } from "./needs";

export const NEEDS_ES: Record<string, NeedPage> = {
  food: {
    title: "Comida gratis en Flagstaff, AZ: comidas, despensas y más",
    desc: "Comidas calientes gratis cada día, despensas de emergencia, WIC, SNAP y almuerzos para mayores en Flagstaff, Arizona. Dónde ir hoy, horarios y a quién llamar.",
    h1: "Comida", intro: "Una comida caliente gratis hoy, despensas para llevar a casa y ayuda para comprar comida.",
    tips: [
      "¿Tiene hambre ahora? Flagstaff Family Food Center da una cena caliente gratis todos los días, de 4 a 5:30 pm, en 1903 N. 2nd St, y almuerzo para llevar de 10 am a 2 pm. No piden papeles.",
      "Sunshine Rescue Mission da tres comidas al día, abiertas a todos: 7 am, mediodía y 6 pm.",
      "¿Trae niños? Hay juegos gratis en nuestra página Para niños y familias para pasar la espera.",
    ],
    faqs: [
      { q: "¿Dónde puedo comer gratis hoy en Flagstaff?", a: "Flagstaff Family Food Center da una cena caliente gratis todos los días de 4 a 5:30 pm en 1903 N. 2nd St, y almuerzo para llevar de 10 am a 2 pm, sin papeles. Sunshine Rescue Mission, en 124 S. San Francisco St, da comidas a las 7 am, al mediodía y a las 6 pm, abiertas al público." },
      { q: "¿Dónde consigo una despensa gratis en Flagstaff?", a: "El Flagstaff Family Food Center Food Bank, en 3805 E. Huntington Dr, da despensas de emergencia de martes a sábado, de 9 am a 1 pm. The Salvation Army, en 507 N. Humphreys St, da una despensa una vez al mes. Llame al (928) 526-2211 o al (928) 774-1403." },
      { q: "¿Cómo solicito SNAP (cupones de comida) en Flagstaff?", a: "Solicite en línea en des.az.gov/na a cualquier hora, o llame al (855) 432-7587 entre semana. Si quiere ayuda en persona, la oficina de DES está en 1701 N. 4th St, de lunes a viernes, de 8 am a 5 pm." },
    ],
  },
  shelter: {
    title: "Refugio de emergencia en Flagstaff, AZ: dónde dormir hoy",
    desc: "Refugios abiertos hoy en Flagstaff, AZ: Flagstaff Shelter Services (24/7), Sunshine Rescue Mission, Hope Cottage para mujeres y niños, y ayuda con vivienda.",
    h1: "Un lugar para dormir", intro: "Un lugar seguro esta noche, y ayuda para encontrar un hogar después.",
    tips: [
      "Flagstaff Shelter Services está abierto las 24 horas para adultos de 18 años o más. El registro empieza a las 4:30 pm. Llame antes: (928) 225-2533.",
      "Si es mujer con niños, llame a Hope Cottage al (928) 774-9270.",
      "¿No se siente a salvo en casa? Llame a la línea de violencia doméstica a cualquier hora: (800) 799-7233.",
    ],
    faqs: [
      { q: "¿Hay un refugio de emergencia abierto esta noche en Flagstaff?", a: "Sí. Flagstaff Shelter Services, en 4185 E. Huntington Dr, está abierto las 24 horas para adultos de 18 años o más. El registro empieza a las 4:30 pm. Llame al (928) 225-2533 para preguntar si hay camas. Los hombres también pueden ir a Sunshine Rescue Mission, con registro de 4 a 6 pm." },
      { q: "¿Dónde pueden quedarse mujeres y niños en Flagstaff?", a: "Hope Cottage, de Sunshine Rescue Mission, es un refugio de emergencia para mujeres y niños. Llame al (928) 774-9270 para preguntar cómo entrar y si hay espacio." },
      { q: "¿Cómo me apunto en una lista de vivienda en Flagstaff?", a: "Front Door of Coconino County es la manera en que las personas sin hogar se conectan con programas de vivienda. Llame a Flagstaff Shelter Services al (928) 225-2533 ext. 307, entre semana de 9 am a 3 pm." },
    ],
  },
  outside: {
    title: "En la calle o de paso por Flagstaff, AZ: ayuda hoy",
    desc: "¿Duerme afuera o vive en su carro en Flagstaff, AZ? Comidas, refugio 24 horas, ayuda en la calle, Narcan gratis, wifi, autobús, tren y sus derechos.",
    h1: "En la calle o de viaje", intro: "Para quien duerme afuera, vive en su carro o va de paso por la ciudad.",
    tips: [
      "Un lugar caliente a cualquier hora: Flagstaff Shelter Services está abierto 24/7 en 4185 E. Huntington Dr.",
      "Cena caliente gratis todos los días, de 4 a 5:30 pm, en 1903 N. 2nd St.",
      "Wifi y computadoras gratis en el horario de la biblioteca del centro, 300 W. Aspen Ave.",
      "Guarde esta página en su pantalla de inicio. Sigue funcionando sin señal.",
    ],
    faqs: [
      { q: "¿Adónde puedo ir si duermo afuera en Flagstaff?", a: "Flagstaff Shelter Services, en 4185 E. Huntington Dr, está abierto las 24 horas para adultos. Los trabajadores de Catholic Charities PATH visitan a personas que viven afuera y pueden ayudar con tiendas de campaña, bolsas de dormir, agua y conexión con servicios: (928) 774-9125 ext. 53024." },
      { q: "¿Dónde puedo cargar mi teléfono o usar wifi gratis en Flagstaff?", a: "La Flagstaff Public Library, en 300 W. Aspen Ave, tiene wifi y computadoras gratis en su horario. ARIZONA@WORK, en 1701 N. 4th St, tiene computadoras gratis para quienes buscan trabajo." },
      { q: "¿Dónde consigo Narcan gratis en Flagstaff?", a: "Una máquina gratis en el vestíbulo de salud del condado de Coconino, en 2625 N. King St, da Narcan (naloxona) y tiras de prueba entre semana, de 8 am a 5 pm. No le hacen preguntas." },
    ],
  },
  talk: {
    title: "Líneas de crisis y consejería en Flagstaff, AZ, a toda hora",
    desc: "Líneas de crisis y consejería gratis en Flagstaff, AZ: 988, Crisis Text Line, línea de crisis del norte de Arizona con equipos móviles y oración a toda hora.",
    h1: "Alguien con quien hablar", intro: "No tiene que estar en crisis para llamar. Muchas de estas líneas contestan de día y de noche.",
    faqs: [
      { q: "¿Qué líneas de crisis hay en Flagstaff?", a: "Llame o mande un texto al 988 a cualquier hora. Mande la palabra HOME al 741741 para Crisis Text Line. En el condado de Coconino, la línea de crisis al (877) 756-4090 puede mandarle un equipo móvil de crisis. Si prefiere hablar en español, el 211 tiene personal que habla español." },
      { q: "¿Puedo hablar con un pastor gratis si no voy a la iglesia?", a: "Sí. Digital Lutheran Church ofrece oraciones para momentos difíciles y una manera de hablar con un pastor, para cualquier persona, crea lo que crea." },
    ],
  },
  money: {
    title: "Ayuda con la renta, la luz y dinero en Flagstaff, AZ",
    desc: "Ayuda con la renta, recibos de APS y UniSource y gastos de emergencia en Flagstaff, AZ. Servicios del condado, descuentos, SNAP, AHCCCS e impuestos gratis.",
    h1: "Dinero y cuentas", intro: "Ayuda con la renta, la luz y el gas, beneficios e impuestos.",
    tips: [
      "¿Está atrasado con la renta o un recibo? Llame primero al 211. Ellos saben qué fondos están abiertos esta semana.",
      "APS y UniSource tienen descuentos mensuales si sus ingresos son bajos. Están en esta página.",
    ],
    faqs: [
      { q: "¿Dónde consigo ayuda para pagar la renta en Flagstaff?", a: "Coconino County Human Services, en 2625 N. King St, ayuda con la renta y los servicios: (928) 679-7453. También puede llamar al 211, que sabe qué fondos están abiertos ahora mismo." },
      { q: "¿Hay ayuda para pagar un recibo de APS en Flagstaff?", a: "Sí. El APS Energy Support Program quita del 25% al 60% del recibo mensual a hogares con ingresos de hasta el 200% del nivel de pobreza: (844) 309-5655. La ayuda de APS para crisis puede pagar hasta $1,000 al año por medio de agencias asociadas." },
      { q: "¿Dónde consigo ayuda gratis con los impuestos en Flagstaff?", a: "En temporada de impuestos, AARP Foundation Tax-Aide prepara impuestos gratis en el Joe C. Montoya Center y en la Downtown Library: (928) 919-9277. El localizador IRS VITA, al (800) 906-9887, tiene otros lugares gratis." },
    ],
  },
  health: {
    title: "Clínicas gratis en Flagstaff, AZ: médico, dental y más",
    desc: "Clínicas gratis o a bajo costo en Flagstaff, AZ: Elk Ridge Community Health, Poore Medical Clinic, NACA, dentista gratis, salud mental y recuperación.",
    h1: "Salud y recuperación", intro: "Clínicas que lo atienden sin seguro, además de dentista, salud mental y recuperación.",
    faqs: [
      { q: "¿Hay clínicas gratis en Flagstaff, Arizona?", a: "Sí. Poore Medical Clinic da atención gratis a residentes del condado de Coconino sin seguro, con ingresos de hasta el 250% del nivel de pobreza: (928) 213-5543. Elk Ridge Community Health, antes North Country HealthCare, atiende a todos con pago según sus ingresos: (928) 522-9400. Si necesita ayuda en español para encontrar una clínica, llame al 211, que tiene personal que habla español." },
      { q: "¿Qué pasó con North Country HealthCare en Flagstaff?", a: "Sus clínicas de Flagstaff pasaron a ser Elk Ridge Community Health, parte de El Rio Health, en abril de 2026. La clínica de la calle 4th está en 2920 N. 4th St, (928) 522-9400." },
      { q: "¿Dónde consigo atención dental gratis en Flagstaff?", a: "La Sid Davis Memorial Dental Clinic da exámenes, rellenos, extracciones sencillas y limpiezas gratis a pacientes de Poore Medical Clinic sin seguro. Llame al (928) 213-5543." },
    ],
  },
  legal: {
    title: "Abogado gratis en Flagstaff, AZ: desalojo, familia, derechos",
    desc: "Abogado gratis en Flagstaff, AZ: DNA-People's Legal Services, la Coconino County Law Library, respuestas en línea, derechos de inquilinos y limpiar su récord.",
    h1: "Ayuda legal y sus derechos", intro: "Abogados gratis, formularios de la corte, derechos de inquilinos y sus derechos en palabras sencillas.",
    faqs: [
      { q: "¿Hay ayuda legal gratis en Flagstaff, Arizona?", a: "Sí. DNA-People's Legal Services da ayuda legal civil gratis con desalojos, beneficios y derecho familiar: (928) 774-0653. Aceptan casos nuevos los martes. La Coconino County Law Library tiene formularios de la corte gratis: (928) 679-7540." },
      { q: "¿Puedo recibir gratis la respuesta de un abogado en línea en Arizona?", a: "Si califica, Arizona Free Legal Answers le deja publicar una pregunta legal civil y un abogado voluntario la contesta gratis. No cubre casos penales." },
    ],
  },
  work: {
    title: "Ayuda con trabajo y estudios en Flagstaff, AZ",
    desc: "Ayuda gratis para buscar trabajo, capacitación y computadoras en ARIZONA@WORK Coconino, y comida y más para estudiantes de NAU y Coconino Community College.",
    h1: "Trabajo y escuela", intro: "Ayuda para encontrar trabajo, y ayuda para estudiantes universitarios.",
    faqs: [
      { q: "¿Dónde consigo ayuda gratis para encontrar trabajo en Flagstaff?", a: "ARIZONA@WORK Coconino County, en 1701 N. 4th St, ofrece ayuda gratis para buscar trabajo, computadoras, capacitación y ayuda con ropa de trabajo: (928) 213-3532." },
      { q: "¿Hay despensa de comida para estudiantes de NAU o CCC?", a: "Sí. Estudiantes y empleados de NAU pueden usar Louie's Cupboard: (928) 523-5181. Estudiantes de Coconino Community College pueden usar el Comet Cupboard: (928) 226-4242." },
    ],
  },
  kids: {
    title: "Ayuda para niños y familias en Flagstaff, AZ",
    desc: "Ayuda para familias en Flagstaff, AZ: FUSD Family Resource Center, comidas escolares gratis, WIC, Healthy Families, vacunas, abuelos con nietos y juegos.",
    h1: "Niños y familias", intro: "Ayuda desde el embarazo hasta los años de escuela, y algo divertido para la espera.",
    tips: ["¿Espera en fila con niños? Pruebe los juegos gratis, sin descargar nada, en nuestra página Para niños y familias."],
    faqs: [
      { q: "¿Qué ayuda hay para familias por medio de las escuelas de Flagstaff?", a: "El FUSD Family Resource Center ayuda con la inscripción, comidas gratis, transporte a la escuela, útiles y ropa, también para familias que perdieron su vivienda: (928) 774-1103, de lunes a jueves." },
      { q: "¿Dónde consigo WIC en Flagstaff?", a: "WIC Coconino County está en 2625 N. King St, de lunes a viernes, de 8 am a 5 pm: (928) 679-7250." },
    ],
  },
  elders: {
    title: "Adultos mayores en Flagstaff, AZ: comida, Medicare, cuidado",
    desc: "Adultos mayores en Flagstaff, AZ: almuerzo, Meals on Wheels, NACOG Area Agency on Aging, ayuda gratis con Medicare, autobús más barato y centro para mayores.",
    h1: "Adultos mayores", intro: "Comidas, ayuda en casa, preguntas sobre Medicare y compañía.",
    faqs: [
      { q: "¿Hay ayuda gratis con Medicare en Flagstaff?", a: "Sí. Arizona SHIP da consejería de Medicare gratis e imparcial: (800) 432-4040. En el condado de Coconino trabaja por medio de NACOG Area Agency on Aging: (877) 521-3500." },
      { q: "¿Dónde pueden almorzar los adultos mayores en Flagstaff?", a: "El Flagstaff Senior Center, en 245 N. Thorpe Rd, sirve un almuerzo caliente al mediodía entre semana para personas de 60 años o más, con una donación sugerida de $4. Llame al (928) 774-2606 el día antes. Los mayores que no pueden salir de casa pueden llamar a Meals on Wheels al (928) 679-7428." },
    ],
  },
  disability: {
    title: "Discapacidad, autismo y TDAH: ayuda en Flagstaff, AZ",
    desc: "Discapacidad y neurodivergencia en Flagstaff, AZ: DDD, AzEIP, mentores para padres, Arizona Center for Disability Law, paratránsito y guías de autismo y TDAH.",
    h1: "Discapacidad y neurodivergencia", intro: "Servicios para autismo, TDAH y discapacidad, para niños y adultos.",
    faqs: [
      { q: "¿Dónde solicito servicios de DDD en Flagstaff?", a: "La DES Division of Developmental Disabilities tiene una oficina en Flagstaff en 1701 N. 4th St: (928) 637-0960. Atiende a personas con autismo, parálisis cerebral, discapacidad intelectual, epilepsia o síndrome de Down." },
      { q: "Mi niño pequeño parece atrasado. ¿A quién puedo llamar en Arizona?", a: "El Arizona Early Intervention Program (AzEIP) ayuda a niños con retrasos, desde que nacen hasta los 3 años. Los padres pueden referir a su propio hijo: (888) 592-0140." },
    ],
  },
  veterans: {
    title: "Ayuda para veteranos en Flagstaff, AZ: VA, vivienda, crisis",
    desc: "Veteranos en Flagstaff, AZ: Flagstaff VA Clinic con salud mental el mismo día, vivienda con Nation's Finest, línea del VA sin hogar y Veterans Crisis Line.",
    h1: "Veteranos", intro: "Atención del VA, ayuda con vivienda y alguien que lo entiende.",
    faqs: [
      { q: "¿Hay una clínica del VA en Flagstaff?", a: "Sí. La Flagstaff VA Clinic está en 1300 W. University Ave, Suite 200: (928) 226-1056. Ofrece ayuda de salud mental el mismo día, con o sin cita." },
      { q: "¿Qué hago si soy veterano y estoy perdiendo mi vivienda?", a: "Llame a cualquier hora al National Call Center for Homeless Veterans del VA al (877) 424-3838. En Flagstaff, Nation's Finest ayuda a veteranos con vivienda: (928) 266-1984." },
    ],
  },
  native: {
    title: "Servicios para nativos americanos en Flagstaff, AZ",
    desc: "Servicios nativos y tribales en Flagstaff, AZ: NACA, Sacred Peaks Health Center, DNA-People's Legal Services, Hopi Social Services y Hopi Veterans Services.",
    h1: "Familias nativas americanas", intro: "Programas dirigidos por nativos en Flagstaff, y oficinas tribales que puede llamar por teléfono.",
    faqs: [
      { q: "¿Qué es NACA en Flagstaff?", a: "Native Americans for Community Action es una organización dirigida por nativos en 1500 E. Cedar Ave, con un centro de salud familiar abierto a todos, programas de bienestar y alcance comunitario: (928) 526-2968." },
      { q: "¿Hay ayuda legal gratis para miembros de las tribus navajo y hopi en Flagstaff?", a: "Sí. DNA-People's Legal Services da ayuda legal civil gratis en el condado de Coconino y a miembros de las tribus navajo y hopi: (928) 774-0653." },
    ],
  },
  transport: {
    title: "Cómo moverse en Flagstaff, AZ: autobús y viajes a citas",
    desc: "Autobús Mountain Line y tarifa a mitad de precio, paratránsito Mountain Lift, viajes gratis de AHCCCS a citas médicas y carreteras en AZ511, en Flagstaff, AZ.",
    h1: "Cómo moverse", intro: "Autobuses, tarifas a mitad de precio y viajes a citas.",
    faqs: [
      { q: "¿Cuánto cuesta el autobús en Flagstaff?", a: "Mountain Line cuesta $1.25 por viaje, $2.50 el pase de un día o $34 por 30 días. Jóvenes, adultos de 60 años o más, personas con discapacidad o con Medicare, y veteranos pagan $0.60 por viaje con identificación." },
      { q: "¿Puedo conseguir un viaje gratis al doctor en Flagstaff?", a: "Si tiene AHCCCS (Medicaid de Arizona), su plan de salud puede llevarlo a una cita médica cubierta. Llame a Member Services, al número en la tarjeta de su plan, con la fecha, la hora y la dirección." },
    ],
  },
  phone: {
    title: "Teléfono, wifi y computadoras gratis en Flagstaff, AZ",
    desc: "Wifi y computadoras gratis en la Flagstaff Public Library y en ARIZONA@WORK, y descuentos de Lifeline en el servicio de teléfono e internet.",
    h1: "Teléfono, wifi y computadoras", intro: "Computadoras y wifi gratis, y un descuento en el servicio de teléfono.",
    faqs: [
      { q: "¿Dónde puedo usar una computadora gratis en Flagstaff?", a: "La Flagstaff Public Library, en 300 W. Aspen Ave, tiene computadoras y wifi gratis en su horario. ARIZONA@WORK, en 1701 N. 4th St, tiene computadoras gratis para quienes buscan trabajo." },
      { q: "¿Cómo consigo un descuento en mi recibo de teléfono?", a: "Lifeline quita hasta $9.25 al mes del teléfono o internet, o hasta $34.25 en tierras tribales que califican. Puede calificar por AHCCCS, SNAP, SSI o ingresos bajos: (800) 234-9473." },
    ],
  },
  pets: {
    title: "Mascotas en Flagstaff, AZ: comida gratis, veterinario barato",
    desc: "Comida gratis cada mes para perros y gatos, y vacunas, esterilización y castración a bajo costo en High Country Humane, cerca de Flagstaff, Arizona.",
    h1: "Mascotas", intro: "Comida para mascotas y atención a bajo costo, para que pueda quedarse con su animal.",
    faqs: [
      { q: "¿Dónde consigo comida gratis para mascotas en Flagstaff?", a: "El banco de comida para mascotas de High Country Humane, en 11665 N. Highway 89, da hasta 10 lbs de comida para perro o 5 lbs de comida para gato por mascota, una vez al mes. Traiga prueba de AHCCCS, WIC, SNAP, SSI, SSDI o desempleo: (928) 526-0742." },
    ],
  },
};
