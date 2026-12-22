// Page copy for every need page: search title, description, intro, a few
// plain tips, and visible questions (which also become FAQPage schema).
// Answers name real places and numbers from the listings, checked Nov 2026.
// If you change a phone number in a listing, search this file for it too.

export interface NeedPage {
  title: string; desc: string; h1: string; intro: string;
  tips?: string[];
  faqs: { q: string; a: string }[];
}

export const NEEDS: Record<string, NeedPage> = {
  food: {
    title: "Free food in Flagstaff, AZ: meals today, food boxes, groceries",
    desc: "Free hot meals every day, emergency food boxes, WIC, SNAP and senior lunches in Flagstaff, Arizona. Where to go today, hours, and a number to call.",
    h1: "Food", intro: "A free hot meal today, food boxes to take home, and help buying groceries.",
    tips: [
      "Hungry right now? Flagstaff Family Food Center serves a free hot dinner every day, 4-5:30 pm, at 1903 N. 2nd St, and sack lunches from 10 am to 2 pm. No paperwork.",
      "Sunshine Rescue Mission serves three meals a day, open to anyone: 7 am, noon and 6 pm.",
      "Have kids with you? There are free games on our For kids and families page to pass the wait.",
    ],
    faqs: [
      { q: "Where can I get a free meal in Flagstaff today?", a: "Flagstaff Family Food Center serves a free hot dinner every day from 4 to 5:30 pm at 1903 N. 2nd St, and sack lunches from 10 am to 2 pm, with no paperwork. Sunshine Rescue Mission at 124 S. San Francisco St serves meals at 7 am, noon and 6 pm, open to the public." },
      { q: "Where can I get a free food box in Flagstaff?", a: "The Flagstaff Family Food Center Food Bank at 3805 E. Huntington Dr gives emergency food boxes Tuesday to Saturday, 9 am to 1 pm. The Salvation Army at 507 N. Humphreys St gives a food box once a month. Call (928) 526-2211 or (928) 774-1403." },
      { q: "How do I apply for SNAP (food stamps) in Flagstaff?", a: "Apply online at des.az.gov/na any time, or call (855) 432-7587 on weekdays. For in-person help, the DES office is at 1701 N. 4th St, Monday to Friday, 8 am to 5 pm." },
    ],
  },
  shelter: {
    title: "Emergency shelter in Flagstaff, AZ: a safe place to sleep tonight",
    desc: "Emergency shelters in Flagstaff, Arizona open tonight: Flagstaff Shelter Services (24/7), Sunshine Rescue Mission, Hope Cottage for women and children, and housing help.",
    h1: "A place to sleep", intro: "A safe place tonight, and help finding a home after that.",
    tips: [
      "Flagstaff Shelter Services is open 24 hours for adults 18 and older. Check-in begins at 4:30 pm. Call ahead: (928) 225-2533.",
      "Women with children: call Hope Cottage at (928) 774-9270.",
      "Not safe at home? Call the domestic violence hotline any time: (800) 799-7233.",
    ],
    faqs: [
      { q: "Is there an emergency shelter in Flagstaff open tonight?", a: "Yes. Flagstaff Shelter Services at 4185 E. Huntington Dr is open 24 hours for adults 18 and older, with check-in starting at 4:30 pm. Call (928) 225-2533 to ask about beds. Men can also go to Sunshine Rescue Mission, intake 4 to 6 pm." },
      { q: "Where can women and children stay in Flagstaff?", a: "Hope Cottage, run by Sunshine Rescue Mission, is an emergency shelter for women and children. Call (928) 774-9270 to ask about intake and space." },
      { q: "How do I get on a housing list in Flagstaff?", a: "Front Door of Coconino County is how people without a home get matched to housing programs. Call Flagstaff Shelter Services at (928) 225-2533 ext. 307, weekdays 9 am to 3 pm." },
    ],
  },
  outside: {
    title: "Living outside or traveling through Flagstaff, AZ: help today",
    desc: "For people sleeping outside, living in a car or passing through Flagstaff, Arizona: meals, 24-hour shelter, outreach workers, free Narcan, library wifi, bus and train stations, and your rights.",
    h1: "Outside or on the road", intro: "For anyone sleeping outside, living in a car or passing through town.",
    tips: [
      "Warm place any hour: Flagstaff Shelter Services is open 24/7 at 4185 E. Huntington Dr.",
      "Free hot dinner every day, 4-5:30 pm, at 1903 N. 2nd St.",
      "Free wifi and computers during open hours at the downtown library, 300 W. Aspen Ave.",
      "Save this page to your home screen. It keeps working with no signal.",
    ],
    faqs: [
      { q: "Where can I go if I'm sleeping outside in Flagstaff?", a: "Flagstaff Shelter Services at 4185 E. Huntington Dr is open 24 hours for adults. For outreach, Catholic Charities PATH workers meet people living outside and can help with tents, sleeping bags, water and connections to care: (928) 774-9125 ext. 53024." },
      { q: "Where can I charge my phone or use wifi for free in Flagstaff?", a: "The Flagstaff Public Library at 300 W. Aspen Ave has free wifi and computers during open hours. ARIZONA@WORK at 1701 N. 4th St has free computers for job seekers." },
      { q: "Where can I get free Narcan in Flagstaff?", a: "A free machine in the Coconino County health lobby at 2625 N. King St gives out Narcan (naloxone) and test strips on weekdays, 8 am to 5 pm. No questions asked." },
    ],
  },
  talk: {
    title: "Crisis lines and counseling in Flagstaff, AZ, any hour",
    desc: "Free crisis lines and counseling for Flagstaff, Arizona: 988, Crisis Text Line, the Northern Arizona crisis line with mobile teams, and prayer any hour.",
    h1: "Someone to talk to", intro: "You don't have to be in crisis to call. Many of these answer day and night.",
    faqs: [
      { q: "What crisis lines are available in Flagstaff?", a: "Call or text 988 any time. Text HOME to 741741 for the Crisis Text Line. For Coconino County, the crisis line at (877) 756-4090 can send a mobile crisis team to you." },
      { q: "Can I talk to a pastor for free if I don't go to church?", a: "Yes. Digital Lutheran Church offers prayers for hard moments and a way to talk to a pastor, open to anyone, whatever you believe." },
    ],
  },
  money: {
    title: "Rent, utility and money help in Flagstaff, AZ",
    desc: "Help paying rent, APS and UniSource bills, and emergency costs in Flagstaff, Arizona. County human services, utility discounts, SNAP, AHCCCS and free tax prep.",
    h1: "Money and bills", intro: "Help with rent, power and gas bills, benefits and taxes.",
    tips: [
      "Behind on rent or a bill? Call 211 first. They know which funds are open this week.",
      "APS and UniSource both have monthly discounts if your income is low. They're on this page.",
    ],
    faqs: [
      { q: "Where can I get help paying rent in Flagstaff?", a: "Coconino County Human Services at 2625 N. King St helps with rent and utilities: (928) 679-7453. You can also call 211, which tracks which funds are open right now." },
      { q: "Is there help paying an APS bill in Flagstaff?", a: "Yes. The APS Energy Support Program takes 25% to 60% off monthly bills for households at or below 200% of poverty: (844) 309-5655. APS crisis bill help can pay up to $1,000 a year through partner agencies." },
      { q: "Where can I get free tax help in Flagstaff?", a: "During tax season, AARP Foundation Tax-Aide prepares taxes for free at the Joe C. Montoya Center and the Downtown Library: (928) 919-9277. The IRS VITA locator at (800) 906-9887 lists other free sites." },
    ],
  },
  health: {
    title: "Free clinics in Flagstaff, AZ: medical, dental, mental health",
    desc: "Free and sliding-scale clinics in Flagstaff, Arizona: Elk Ridge Community Health, Poore Medical Clinic, NACA Family Health Center, free dental, mental health and recovery.",
    h1: "Health and recovery", intro: "Clinics that see you without insurance, plus dental, mental health and recovery.",
    faqs: [
      { q: "Are there free clinics in Flagstaff, Arizona?", a: "Yes. Poore Medical Clinic gives free care to uninsured Coconino County residents with income up to 250% of poverty: (928) 213-5543. Elk Ridge Community Health, formerly North Country HealthCare, sees everyone on a sliding scale: (928) 522-9400." },
      { q: "What happened to North Country HealthCare in Flagstaff?", a: "Its Flagstaff clinics became Elk Ridge Community Health, part of El Rio Health, in April 2026. The 4th Street clinic is at 2920 N. 4th St, (928) 522-9400." },
      { q: "Where can I get free dental care in Flagstaff?", a: "The Sid Davis Memorial Dental Clinic gives free exams, fillings, simple pulls and cleanings to uninsured Poore Medical Clinic patients. Call (928) 213-5543." },
    ],
  },
  legal: {
    title: "Free legal help in Flagstaff, AZ: eviction, family, your rights",
    desc: "Free legal aid in Flagstaff, Arizona: DNA-People's Legal Services, the Coconino County Law Library self-help center, free online legal answers, renters' rights and clearing a record.",
    h1: "Legal help and your rights", intro: "Free lawyers, court forms, renters' rights, and your rights in plain English.",
    faqs: [
      { q: "Is there free legal help in Flagstaff, Arizona?", a: "Yes. DNA-People's Legal Services gives free civil legal help with evictions, benefits and family law: (928) 774-0653. New cases are taken on Tuesdays. The Coconino County Law Library has free court forms: (928) 679-7540." },
      { q: "Can I get a lawyer's answer online for free in Arizona?", a: "If you qualify, Arizona Free Legal Answers lets you post a civil legal question and a volunteer lawyer answers it for free. It does not cover criminal cases." },
    ],
  },
  work: {
    title: "Job help and student help in Flagstaff, AZ",
    desc: "Free job search help, training and computers at ARIZONA@WORK Coconino, plus food and basic needs for NAU and Coconino Community College students.",
    h1: "Jobs and school", intro: "Help finding work, and help for college students.",
    faqs: [
      { q: "Where can I get free job help in Flagstaff?", a: "ARIZONA@WORK Coconino County at 1701 N. 4th St offers free job search help, computers, training and help with work clothes: (928) 213-3532." },
      { q: "Is there a food pantry for NAU or CCC students?", a: "Yes. NAU students and staff can use Louie's Cupboard: (928) 523-5181. Coconino Community College students can use the Comet Cupboard: (928) 226-4242." },
    ],
  },
  kids: {
    title: "Help for kids and families in Flagstaff, AZ",
    desc: "Family help in Flagstaff, Arizona: FUSD Family Resource Center, free school meals, WIC, Healthy Families home visits, child vaccines, help for grandparents raising grandkids, and free games for kids.",
    h1: "Kids and families", intro: "Help from pregnancy through the school years, and something fun for the wait.",
    tips: ["Waiting in line with kids? Try the free, no-download games on our For kids and families page."],
    faqs: [
      { q: "What help is there for families through Flagstaff schools?", a: "The FUSD Family Resource Center helps with enrollment, free meals, rides to school, supplies and clothing, including for families who have lost housing: (928) 774-1103, Monday to Thursday." },
      { q: "Where can I get WIC in Flagstaff?", a: "WIC Coconino County is at 2625 N. King St, Monday to Friday, 8 am to 5 pm: (928) 679-7250." },
    ],
  },
  elders: {
    title: "Senior help in Flagstaff, AZ: meals, Medicare, caregiving",
    desc: "For older adults in Flagstaff, Arizona: senior lunch, Meals on Wheels, NACOG Area Agency on Aging, free Medicare counseling, reduced bus fare and the senior center.",
    h1: "Older adults", intro: "Meals, help at home, Medicare questions and company.",
    faqs: [
      { q: "Is there free Medicare help in Flagstaff?", a: "Yes. Arizona SHIP gives free, unbiased Medicare counseling: (800) 432-4040. In Coconino County it works through NACOG's Area Agency on Aging: (877) 521-3500." },
      { q: "Where can seniors get lunch in Flagstaff?", a: "The Flagstaff Senior Center at 245 N. Thorpe Rd serves a hot lunch at noon on weekdays for people 60 and older, with a suggested $4 donation. Call (928) 774-2606 the day before. Homebound seniors can call Meals on Wheels at (928) 679-7428." },
    ],
  },
  disability: {
    title: "Disability, autism and ADHD help in Flagstaff, AZ",
    desc: "Disability and neurodivergent help in Flagstaff, Arizona: DDD, AzEIP early intervention, parent mentors, the Arizona Center for Disability Law, paratransit, plus free autism and ADHD guides.",
    h1: "Disability and neurodivergent", intro: "Services for autism, ADHD and disability, for kids and adults.",
    faqs: [
      { q: "Where do I apply for DDD services in Flagstaff?", a: "The DES Division of Developmental Disabilities has a Flagstaff office at 1701 N. 4th St: (928) 637-0960. It serves people with autism, cerebral palsy, intellectual disability, epilepsy or Down syndrome." },
      { q: "My toddler seems behind. Who can I call in Arizona?", a: "The Arizona Early Intervention Program (AzEIP) helps children from birth to age 3 with delays. Parents can refer their own child: (888) 592-0140." },
    ],
  },
  veterans: {
    title: "Veterans help in Flagstaff, AZ: VA clinic, housing, crisis",
    desc: "For veterans in Flagstaff, Arizona: the Flagstaff VA Clinic with same-day mental health, Nation's Finest housing help, the VA homeless line and the Veterans Crisis Line.",
    h1: "Veterans", intro: "VA care, housing help and someone who understands.",
    faqs: [
      { q: "Is there a VA clinic in Flagstaff?", a: "Yes. The Flagstaff VA Clinic is at 1300 W. University Ave, Suite 200: (928) 226-1056. It offers same-day mental health help, with or without an appointment." },
      { q: "What if I'm a veteran losing my housing?", a: "Call the VA's National Call Center for Homeless Veterans any time at (877) 424-3838. In Flagstaff, Nation's Finest helps veterans with housing: (928) 266-1984." },
    ],
  },
  native: {
    title: "Native American services in Flagstaff, AZ",
    desc: "Native-led and tribal services in Flagstaff, Arizona: NACA, Sacred Peaks Health Center, DNA-People's Legal Services, Hopi Social Services and Hopi Veterans Services.",
    h1: "Native American families", intro: "Native-led programs in Flagstaff, and tribal offices you can reach by phone.",
    faqs: [
      { q: "What is NACA in Flagstaff?", a: "Native Americans for Community Action is a Native-led organization at 1500 E. Cedar Ave with a family health center open to everyone, wellness programs and outreach: (928) 526-2968." },
      { q: "Is there free legal help for Navajo and Hopi tribal members in Flagstaff?", a: "Yes. DNA-People's Legal Services gives free civil legal help in Coconino County and to Navajo and Hopi tribal members: (928) 774-0653." },
    ],
  },
  transport: {
    title: "Getting around Flagstaff, AZ: bus fares, rides to appointments",
    desc: "Mountain Line bus fares and half-price fares, Mountain Lift paratransit, free AHCCCS rides to medical visits, and AZ511 road conditions in Flagstaff, Arizona.",
    h1: "Getting around", intro: "Buses, half-price fares and rides to appointments.",
    faqs: [
      { q: "How much is the bus in Flagstaff?", a: "Mountain Line is $1.25 a ride, $2.50 for a day pass or $34 for 30 days. Youth, adults 60 and older, people with disabilities or Medicare, and veterans pay $0.60 a ride with ID." },
      { q: "Can I get a free ride to a doctor in Flagstaff?", a: "If you have AHCCCS, your health plan can give you a ride to a covered medical visit. Call Member Services on your plan card with the date, time and address." },
    ],
  },
  phone: {
    title: "Free phone, wifi and computers in Flagstaff, AZ",
    desc: "Free wifi and computers at the Flagstaff Public Library and ARIZONA@WORK, and Lifeline discounts on phone and internet service.",
    h1: "Phone, wifi and computers", intro: "Free computers and wifi, and a discount on phone service.",
    faqs: [
      { q: "Where can I use a computer for free in Flagstaff?", a: "The Flagstaff Public Library at 300 W. Aspen Ave has free computers and wifi during open hours. ARIZONA@WORK at 1701 N. 4th St has free computers for job seekers." },
      { q: "How do I get a discount on my phone bill?", a: "Lifeline takes up to $9.25 a month off phone or internet, or up to $34.25 on qualifying tribal lands. You can qualify through AHCCCS, SNAP, SSI or low income: (800) 234-9473." },
    ],
  },
  pets: {
    title: "Free pet food and low-cost vet care in Flagstaff, AZ",
    desc: "Free monthly dog and cat food and low-cost vaccines and spay or neuter at High Country Humane near Flagstaff, Arizona.",
    h1: "Pets", intro: "Pet food and low-cost care, so you can keep your animal.",
    faqs: [
      { q: "Where can I get free pet food in Flagstaff?", a: "High Country Humane's pet food bank at 11665 N. Highway 89 gives up to 10 lbs of dog food or 5 lbs of cat food per pet once a month. Bring proof of AHCCCS, WIC, SNAP, SSI, SSDI or unemployment: (928) 526-0742." },
    ],
  },
};
