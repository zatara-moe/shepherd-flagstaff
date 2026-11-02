// Fire, flood, snow and outage guides. Every link is an official source
// (City of Flagstaff, Coconino County, National Weather Service, U.S.
// Forest Service, APS, UniSource, ADOT). Checked 2 Nov 2026.
//
// These pages explain what to do and point to the agencies that post live
// updates. They never copy live conditions, which would go stale.

export interface SafetyLink { title: string; line: string; url: string; phone?: string }
export interface SafetyGuide {
  slug: string; name: string; short: string; color: string;
  title: string; desc: string; intro: string;
  now: string[];          // "Do this now" steps
  ready: string[];        // "Get ready before it happens"
  links: SafetyLink[];
  faqs: { q: string; a: string }[];
}

export const ALERTS_SIGNUP = "https://www.coconino.az.gov/2612/Emergency-Notification-System";
export const COUNTY_CALL = { phone: "(928) 679-8525", raw: "9286798525" };

// Hand-written notices are OFF by design (Mo, 2 Nov 2026): anything typed
// by hand goes stale unless someone keeps checking it. Live warnings come
// only from the National Weather Service bar (src/components/AlertBanner),
// which appears and disappears on its own.
//
// The list stays here, empty, in case of a rare event the Weather Service
// doesn't cover. Any entry must have an `until` date within 31 days (a build
// guard enforces this), and it hides itself after that date.
export const NOTICES: {
  until: string; when: string; title: string; short: string; text: string;
  call: { label: string; phone: string; raw: string }; guide: string;
}[] = [];

export const GUIDES: SafetyGuide[] = [
  {
    slug: "flood", name: "Flood", short: "Flash floods, burn scars, sandbags", color: "blue",
    title: "Flooding in Flagstaff, AZ: sandbags, alerts and what to do",
    desc: "What to do in a Flagstaff flood: free sandbags at Thorpe Park, county flood alerts, burn scar flood areas, road closures and who to call.",
    intro: "Flagstaff floods fast, most of all below the old wildfire burn scars. Water a foot deep can move a car.",
    now: [
      "If water is rising around you, get to higher ground and call 911.",
      "Never drive or walk through moving water. Turn around.",
      "Call the county call center at (928) 679-8525 for evacuation status, sandbags and road conditions.",
      "Free self-fill sandbags: Thorpe Park, north end of N. Aztec St, near Frances Short Pond. Bring a shovel.",
      "Older adults or people with a disability who need sandbag help: call (928) 213-2102.",
    ],
    ready: [
      "Sign up for Coconino County emergency alerts on your phone.",
      "Find out if you live in a burn scar flood area: Schultz and Pipeline, Pipeline West, Museum, or Pocket and Oak Creek.",
      "Keep sandbags, a flashlight, water, medicines and phone chargers ready during monsoon season.",
      "Photograph your home and papers now, for insurance and aid later.",
    ],
    links: [
      { title: "City of Flagstaff flood information", line: "Sandbags, stream gauges, updates.", url: "https://www.flagstaff.az.gov/4315/Flood-Information", phone: "(928) 213-2102" },
      { title: "County flood preparedness", line: "Burn scar flood areas and how to get ready.", url: "https://www.coconino.az.gov/978/Flood-Preparedness-Information" },
      { title: "County sandbag stations", line: "Maps of every sandbag station.", url: "https://www.coconino.az.gov/2936/Sandbag-Information" },
      { title: "Flood Control District updates", line: "News on flood work and risk.", url: "https://www.coconino.az.gov/3439/Flood-Control-District-News-and-Updates" },
      { title: "Burn scar flood risk", line: "From the National Weather Service in Flagstaff.", url: "https://www.weather.gov/fgz/FlagstaffBurnScarFloodRisk" },
      { title: "Rain gauges, live", line: "How much rain has fallen, where.", url: "https://coconino.jefulleralert.com/jefmap/" },
      { title: "FEMA flood maps", line: "Is your address in a flood zone?", url: "https://msc.fema.gov/portal/home" },
    ],
    faqs: [
      { q: "Where can I get free sandbags in Flagstaff?", a: "The City has free self-fill sandbags at Thorpe Park, at the north end of N. Aztec St near Frances Short Pond. Bring your own shovel. The county lists more stations on its sandbag page. Older adults or people with a disability can call (928) 213-2102 for help." },
      { q: "Who do I call about flooding in Flagstaff?", a: "Call 911 if you are in danger. For evacuation status, sandbags and road conditions, call the Coconino County call center at (928) 679-8525." },
      { q: "Which Flagstaff areas flood after wildfires?", a: "Coconino County lists four burn scar flood areas: Schultz and Pipeline, Pipeline West, Museum, and Pocket and Oak Creek. Heavy rain on a burn scar can send water and mud downhill within minutes." },
    ],
  },
  {
    slug: "fire", name: "Wildfire and smoke", short: "Evacuation levels, smoke, fire rules", color: "rust",
    title: "Wildfire in Flagstaff, AZ: evacuation levels, smoke and alerts",
    desc: "What Ready, Set, Go means in Coconino County, how to get evacuation alerts, where to check smoke and air quality, and current fire restrictions near Flagstaff.",
    intro: "Coconino County uses three evacuation levels: Ready, Set, Go. Know which one you're in.",
    now: [
      "GO means leave now. Don't wait to pack. Call 911 if you can't get out.",
      "SET means pack the car and be ready to leave on short notice.",
      "READY means know your way out and keep your phone charged.",
      "If smoke is thick, stay inside with windows and doors shut.",
      "No car, or need help leaving? Call the county call center at (928) 679-8525.",
    ],
    ready: [
      "Sign up for Coconino County emergency alerts.",
      "Look up your evacuation zone on the county map.",
      "Pack a go bag: water, medicines, ID and papers, chargers, a change of clothes, pet food.",
      "Before you build a campfire, check the forest's fire rules. They change through the season.",
    ],
    links: [
      { title: "Ready, Set, Go (county)", line: "What each evacuation level means.", url: "https://www.coconino.az.gov/3129/Ready-Set-Go" },
      { title: "Evacuation zone map", line: "Find your zone.", url: "https://coconinocounty.maps.arcgis.com/apps/instant/sidebar/index.html?appid=c579ef2e9406468d8575a289253d73d9" },
      { title: "Coconino County Emergency Management", line: "Current emergencies and updates.", url: "https://www.coconino.az.gov/207", phone: "(928) 679-8311" },
      { title: "Fire and smoke map", line: "Fires and smoke near you, from AirNow.", url: "https://fire.airnow.gov/" },
      { title: "Coconino National Forest fire rules", line: "Campfire and stove rules right now.", url: "https://fs.usda.gov/r03/coconino/fire/prevention/restrictions", phone: "(928) 226-4607" },
      { title: "Current fires (InciWeb)", line: "Official fire updates.", url: "https://inciweb.wildfire.gov/" },
      { title: "Arizona Forestry and Fire Management", line: "State fire news and rules.", url: "https://dffm.az.gov/newsroom" },
    ],
    faqs: [
      { q: "What do Ready, Set, Go mean in Coconino County?", a: "READY means prepare now. SET means be alert, pack and be ready to leave. GO means leave now. Sign up for county emergency alerts so you get the call." },
      { q: "How do I get evacuation alerts in Flagstaff?", a: "Sign up for the Coconino County Emergency Notification System. It sends alerts by phone call, text and email for fire, flood and other emergencies." },
      { q: "Where can I check smoke and air quality in Flagstaff?", a: "The AirNow fire and smoke map at fire.airnow.gov shows smoke and air quality near you, updated through the day." },
    ],
  },
  {
    slug: "winter", name: "Snow and cold", short: "Staying warm, roads, shelter", color: "sky",
    title: "Snow and cold in Flagstaff, AZ: staying warm, shelter and roads",
    desc: "Where to get warm in Flagstaff, how to check roads on AZ511, winter parking rules, snow plowing, and help paying for heat.",
    intro: "Flagstaff nights can drop well below freezing. Nobody has to stay out in it.",
    now: [
      "Flagstaff Shelter Services is open 24 hours: 4185 E. Huntington Dr, (928) 225-2533.",
      "If someone outside seems confused, very sleepy or can't stop shaking, call 911. Those are signs of hypothermia.",
      "Check roads before you drive: call 511 or use az511.com.",
      "Never heat a home with a stove, oven or grill. Carbon monoxide kills.",
      "Can't pay for heat? Call 211, or see Money and bills on this site.",
    ],
    ready: [
      "Keep a blanket, water, snacks and a phone charger in the car.",
      "From Nov 1 to Apr 1, don't park on county roads overnight, and follow the City's winter parking rules.",
      "Arizona has no winter ban on utility shutoffs. If you're behind, ask for help early.",
    ],
    links: [
      { title: "AZ511 road conditions", line: "Closures and chain rules, live.", url: "https://www.az511.com/" },
      { title: "City snow and ice plowing", line: "Which streets get plowed first.", url: "https://www.flagstaff.az.gov/176/Snow-Ice-Operations" },
      { title: "City winter parking rules", line: "Avoid a ticket or a tow.", url: "https://www.flagstaff.az.gov/4881/Winter-Parking-Ordinance" },
      { title: "Snow berm help", line: "For people who can't clear the plow berm.", url: "https://www.flagstaff.az.gov/4679/Snow-Berm-Relocation-Assistance" },
      { title: "County snow removal", line: "Unincorporated roads.", url: "https://www.coconino.az.gov/1500" },
    ],
    faqs: [
      { q: "Where can I get warm in Flagstaff at night?", a: "Flagstaff Shelter Services at 4185 E. Huntington Dr is open 24 hours for adults. Call (928) 225-2533. Women with children can call Hope Cottage at (928) 774-9270. During severe weather, call 211 to ask about extra warming sites." },
      { q: "How do I check Flagstaff road conditions in snow?", a: "Call 511 or go to az511.com for road closures and chain rules on I-17, I-40 and state highways." },
      { q: "Can my power or gas be shut off in winter in Arizona?", a: "Yes. Arizona's shutoff pause covers summer, not winter. If you are behind on a bill, call your utility and 211 early to ask about help." },
    ],
  },
  {
    slug: "power-and-water", name: "Power, gas and water", short: "Outages, gas leaks, water problems", color: "amber",
    title: "Power outage, gas leak or water problem in Flagstaff, AZ",
    desc: "APS outage map, UniSource gas leak line, Public Safety Power Shutoffs, and the City of Flagstaff water emergency number.",
    intro: "Who to call when the lights, heat or water stop.",
    now: [
      "Smell gas? Leave right away, then call 911 and UniSource at (877) 837-4968.",
      "Power out? Check the APS outage map. Keep the fridge closed.",
      "Water main break or no water? Call City Water Services at (928) 774-0262.",
      "If you use medical equipment that needs power, have a plan to get somewhere with power.",
    ],
    ready: [
      "In fire season, APS may turn off power on purpose (a Public Safety Power Shutoff). Keep phones and batteries charged.",
      "Keep a flashlight, not candles, where you can find it in the dark.",
    ],
    links: [
      { title: "APS outage map", line: "Where the power is out, and when it's due back.", url: "https://outagemap.aps.com/outageviewer/" },
      { title: "Public Safety Power Shutoffs", line: "Why APS may cut power in fire season.", url: "https://www.flagstaff.az.gov/5115/Public-Safety-Power-Shutoff-PSPS" },
      { title: "UniSource gas outages", line: "Gas service problems.", url: "https://www.uesaz.com/outages/", phone: "(877) 837-4968" },
      { title: "City Water Services", line: "Water emergencies.", url: "https://www.flagstaff.az.gov/1275/Water-Services", phone: "(928) 774-0262" },
    ],
    faqs: [
      { q: "What do I do if I smell gas in Flagstaff?", a: "Leave the building right away. From outside, call 911 and UniSource Energy Services at (877) 837-4968. Don't switch lights on or off." },
      { q: "Who do I call about a water emergency in Flagstaff?", a: "Call City of Flagstaff Water Services at (928) 774-0262." },
    ],
  },
];
