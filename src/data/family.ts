// The Hope for Americans family of free sites, and the exact pages that
// help with each need. Links, not embeds: the sister sites send
// "X-Frame-Options: DENY", and a link loads faster on a weak phone signal
// than a page inside a page.
//
// URLs are each site's own canonical form (checked in each repo,
// 2 Nov 2026). Trailing slashes differ by site on purpose.

export const DLC = "https://www.digitallutheranchurch.com";
export const MOE = "https://ilovemoe.com";
export const MAMA = "https://mamashepherd.com";
export const FC = "https://freeconstitution.org";
export const FS = "https://freescripture.org";
export const LW = "https://www.luthersworld.com";
export const NT = "https://neighbortable.org";
export const HFA = "https://hopeforamericans.net";

export interface FamilyLink { title: string; line: string; url: string; site: string }

export const SITES = [
  { name: "Digital Lutheran Church", url: `${DLC}/`, line: "Prayer any hour, and a pastor to talk to. Open to anyone." },
  { name: "MOE", url: `${MOE}/`, line: "Free autism and ADHD guides, and calm games for kids." },
  { name: "Mama Shepherd", url: `${MAMA}/`, line: "Plain answers for mothers, in English and Spanish." },
  { name: "Free Constitution", url: `${FC}/`, line: "Your rights in plain English." },
  { name: "Free Scripture", url: `${FS}/`, line: "The Bible, one scene at a time." },
  { name: "Luther's World", url: `${LW}/`, line: "Puzzles and short lessons for families." },
];

// Matched to each need page. Kept short: two or three that truly help.
export const FAMILY_FOR: Record<string, FamilyLink[]> = {
  talk: [
    { site: "Digital Lutheran Church", title: "A prayer for anxiety", line: "Short, plain words for a hard moment.", url: `${DLC}/pray/for/anxiety/` },
    { site: "Digital Lutheran Church", title: "Talk to a pastor", line: "Free. You don't have to belong to a church.", url: `${DLC}/care/find-a-pastor/` },
    { site: "MOE", title: "Breathe", line: "A circle that slows your breathing.", url: `${MOE}/play/breathe` },
  ],
  outside: [
    { site: "Free Constitution", title: "If police stop you", line: "What you can say, and what you don't have to.", url: `${FC}/situations/being-questioned-by-police/` },
    { site: "Free Constitution", title: "If police search you", line: "Your rights about searches, in plain English.", url: `${FC}/situations/searched-by-police/` },
    { site: "Digital Lutheran Church", title: "A prayer before sleep", line: "For the end of a long day.", url: `${DLC}/pray/for/before-sleep/` },
  ],
  legal: [
    { site: "Free Constitution", title: "Know your rights, situation by situation", line: "Police, school, work, voting, posting online.", url: `${FC}/situations/` },
    { site: "Free Constitution", title: "Immigration agents at the door", line: "What the Constitution says you can do.", url: `${FC}/situations/immigration-agents-at-the-door/` },
    { site: "Free Constitution", title: "Your rights at work", line: "Plain answers for workers.", url: `${FC}/situations/at-work/` },
  ],
  kids: [
    { site: "Mama Shepherd", title: "Help for Flagstaff mothers", line: "Local help in Coconino County, sorted by your child's age.", url: `${MAMA}/flagstaff` },
    { site: "MOE", title: "Free calm games", line: "No ads, no accounts. Good for a wait.", url: `${MOE}/play` },
    { site: "Luther's World", title: "Puzzles for families", line: "Short puzzles and lessons.", url: `${LW}/` },
  ],
  disability: [
    { site: "MOE", title: "Autism and ADHD guides for parents", line: "Free, private, plain language.", url: `${MOE}/kids` },
    { site: "MOE", title: "Free programs autistic adults may qualify for", line: "What exists and how to ask.", url: `${MOE}/adults/free-help` },
    { site: "Mama Shepherd", title: "For neurodivergent moms", line: "And moms of autistic, ADHD or dyslexic kids.", url: `${MAMA}/neurodivergent` },
  ],
  health: [
    { site: "MOE", title: "When it's too much", line: "For overload and shutdown.", url: `${MOE}/adults/too-much` },
    { site: "Digital Lutheran Church", title: "A prayer for someone who is sick", line: "For you or someone you love.", url: `${DLC}/pray/for/someone-who-is-sick/` },
  ],
  shelter: [
    { site: "Digital Lutheran Church", title: "A prayer when you feel alone", line: "You are not the only one up tonight.", url: `${DLC}/pray/for/feeling-alone/` },
    { site: "Free Constitution", title: "If police stop you", line: "Your rights, in plain English.", url: `${FC}/situations/being-questioned-by-police/` },
  ],
  food: [
    { site: "MOE", title: "Games for kids while you wait", line: "Free, no download. Works on any phone.", url: `${MOE}/play` },
    { site: "Digital Lutheran Church", title: "A prayer before meals", line: "A short grace.", url: `${DLC}/pray/for/before-meals/` },
  ],
  elders: [
    { site: "Digital Lutheran Church", title: "Four Minutes of prayer", line: "Large text, plain words, any hour.", url: `${DLC}/pray/four-minutes/` },
  ],
  work: [
    { site: "Free Constitution", title: "Your rights at work", line: "Plain answers for workers.", url: `${FC}/situations/at-work/` },
    { site: "MOE", title: "Work, for autistic adults", line: "Asking for what helps you at work.", url: `${MOE}/adults/work` },
  ],
};

// The "Prayer and quiet" page.
export const PRAYERS: FamilyLink[] = [
  { site: "Digital Lutheran Church", title: "A prayer for anxiety", line: "When your mind won't stop.", url: `${DLC}/pray/for/anxiety/` },
  { site: "Digital Lutheran Church", title: "A prayer when you feel alone", line: "For nights like this one.", url: `${DLC}/pray/for/feeling-alone/` },
  { site: "Digital Lutheran Church", title: "A prayer when you're grieving", line: "For loss of any kind.", url: `${DLC}/pray/for/grief/` },
  { site: "Digital Lutheran Church", title: "A prayer for someone who is sick", line: "For you or someone you love.", url: `${DLC}/pray/for/someone-who-is-sick/` },
  { site: "Digital Lutheran Church", title: "A prayer while you wait for news", line: "At a hospital, a court, a phone call.", url: `${DLC}/pray/for/waiting-for-news/` },
  { site: "Digital Lutheran Church", title: "A prayer for my children", line: "For the people you're carrying.", url: `${DLC}/pray/for/my-children/` },
  { site: "Digital Lutheran Church", title: "When you can't find the words", line: "You don't have to know how.", url: `${DLC}/pray/for/when-you-cant-pray/` },
  { site: "Digital Lutheran Church", title: "A prayer before sleep", line: "Wherever you're sleeping tonight.", url: `${DLC}/pray/for/before-sleep/` },
  { site: "Digital Lutheran Church", title: "A morning prayer", line: "For the start of a hard day.", url: `${DLC}/pray/for/morning/` },
];

export const QUIET: FamilyLink[] = [
  { site: "Digital Lutheran Church", title: "Four Minutes", line: "A short, guided time of prayer.", url: `${DLC}/pray/four-minutes/` },
  { site: "Digital Lutheran Church", title: "Night Prayer", line: "The church's prayer at the end of the day.", url: `${DLC}/pray/compline/` },
  { site: "Digital Lutheran Church", title: "Talk to a pastor", line: "Free, and no one will ask where you go to church.", url: `${DLC}/care/find-a-pastor/` },
  { site: "Free Scripture", title: "Bible stories, one scene at a time", line: "Plain words, with the verse beside each part.", url: `${FS}/stories/` },
  { site: "MOE", title: "Breathe", line: "Not a prayer. A circle that slows you down.", url: `${MOE}/play/breathe` },
  { site: "MOE", title: "Steady sounds", line: "Calm noise to help you rest.", url: `${MOE}/play/steady-sounds` },
];

// The "Free games for kids" page. All work in a phone browser with no
// download, no account and no ads.
export const KIDS_GAMES: FamilyLink[] = [
  { site: "MOE", title: "Pairs", line: "A calm memory game.", url: `${MOE}/play/pairs` },
  { site: "MOE", title: "Bubble wrap", line: "Pop bubbles. That's it.", url: `${MOE}/play/bubble-wrap` },
  { site: "MOE", title: "Tiny town", line: "Tap the meadow and a house appears.", url: `${MOE}/play/tiny-town` },
  { site: "MOE", title: "Jigsaw", line: "A calm picture in pieces.", url: `${MOE}/play/jigsaw` },
  { site: "MOE", title: "Pond", line: "Slow fish. Touch the water.", url: `${MOE}/play/pond` },
  { site: "MOE", title: "Sand", line: "Pour it, pile it, watch it settle.", url: `${MOE}/play/sand` },
  { site: "MOE", title: "Soft blocks", line: "Falling blocks with no game over.", url: `${MOE}/play/soft-blocks` },
  { site: "MOE", title: "Mosaic", line: "Color with pixels. Try mirror mode.", url: `${MOE}/play/mosaic` },
  { site: "MOE", title: "Sudoku", line: "No timer, no ads.", url: `${MOE}/play/sudoku` },
  { site: "MOE", title: "Sliding puzzle", line: "Put the tiles back in order.", url: `${MOE}/play/sliding-puzzle` },
];

export const KIDS_TOGETHER: FamilyLink[] = [
  { site: "MOE", title: "Would you rather", line: "Silly questions for the whole table.", url: `${MOE}/roadtrip/would-you-rather` },
  { site: "MOE", title: "Bingo", line: "Spot things around you.", url: `${MOE}/roadtrip/bingo` },
  { site: "MOE", title: "Tic-tac-toe", line: "Two players, one phone.", url: `${MOE}/roadtrip/tic-tac-toe` },
  { site: "MOE", title: "License plate game", line: "For the car or the bus stop.", url: `${MOE}/roadtrip/license-plates` },
  { site: "Luther's World", title: "Puzzles and stamps", line: "Short puzzles that follow a story.", url: `${LW}/` },
  { site: "Free Scripture", title: "Bible stories", line: "Short stories to read together.", url: `${FS}/stories/` },
];
