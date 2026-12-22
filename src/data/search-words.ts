// Patterns for the search box. The box folds accents and drops punctuation
// before it tests them, so "Don't" arrives as "don t" and "daño" as "dano".
// Both languages are tested on every page. Guards in scripts/prebuild.mjs
// run the examples in scripts/search-words.json against these.

/** Suicide or self-harm. When in doubt, match: 988 also helps people who are not in crisis. */
export const CRISIS = [
  "suicid", "\\bkill(ing|ed)? (my|him|her|them) ?sel", "\\bkill me\\b", "\\bkms\\b",
  "(want|wants|wanna|wish|ready|going|about|trying|like|have|need) (to |i |i was |i were )?(die|dying|be dead|dead|not exist|disappear)\\b", "^i? ?(want to |wanna )?die$",
  "\\bend(ing)? (it all|it|my life|everything)\\b", "\\btak(e|ing) my (own )?life\\b", "better off (dead|without me)", "no reason to live", "nothing to live for",
  "\\bself ?(harm|injur)", "\\b(hurt|hurting|harm|harming|cut|cutting) my ?self", "\\bcut(ting)? myself",
  "(don t|dont|do not|no longer) (want|wanna) (to )?(live|be alive|be here|wake up)", "(can t|cant|cannot) (go on|do this anymore|take it anymore)", "\\bgive up on life\\b", "\\bhopeless\\b",
  "\\bmatarme\\b", "\\bquitarme la vida\\b", "\\bquiero morir", "\\bme quiero morir", "\\bmorirme\\b", "(hacerme|me hago) dano", "\\bcortarme\\b", "\\bautolesi", "no quiero (vivir|seguir viviendo|estar vivo|estar viva)", "\\bno puedo mas\\b", "acabar con mi vida", "sin ganas de vivir",
].join("|");

/** Someone has died. Adds the grief guide after the crisis lines. */
export const LOSS = "\\b(died|dead son|dead daughter|death of|passed away|lost my|killed (him|her|them) ?sel|murio|se mato|se suicido|perdi a|fallecio)\\b|\\bkilled (him|her|them)";

/** Small words to skip, so a whole sentence can be typed. */
export const STOP = "i im m s t re ve ll a an the my me we our you your is are am was be do does did have has had need needs want wants looking look for find get got getting some any to of in on at by and or with from where what who how can could would please help free flagstaff az near there here it this that place places somewhere someone something go going he she his her they them yo mi mis un una unos unas el la los las lo de del en con por para y o que donde como quien necesito necesita busco buscar quiero puedo ayuda gratis conseguir encontrar hay tengo me se es soy estoy lugar algun alguna";

/** Family words, skipped when someone has died. */
export const KIN = "mom mother mum dad father son daughter brother sister wife husband spouse partner baby child kid kids grandma grandpa grandmother grandfather friend aunt uncle mama papa madre padre hijo hija hermano hermana esposo esposa bebe abuelo abuela amigo amiga tio tia";
