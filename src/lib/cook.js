// "What's in your kitchen?" Finds dishes from the ingredients a person has.
import { DISHES, ALLERGEN, forGoal } from './data.js';
import { ING } from './ingredients.js';
import { RECIPES } from './recipes.js';
import * as P from './plan.js';

export const SHELVES = [
  ['basics', 'The basics', 'መሠረታዊ', ['onion', 'oil', 'tomato', 'garlic', 'berbere', 'teff', 'bread']],
  ['dry', 'Beans and grains', 'ጥራጥሬና እህል', ['besan', 'redlentil', 'lentil', 'splitpea', 'chickpea', 'fava', 'oats', 'barley', 'barleyflour', 'bulgur', 'wheat']],
  ['veg', 'Vegetables', 'አትክልት', ['kale', 'potato', 'carrot', 'cabbage', 'greenpepper', 'greenbean', 'beet', 'pumpkin', 'sweetpotato', 'ginger']],
  ['animal', 'Meat, eggs and milk', 'ሥጋ፣ እንቁላልና ወተት', ['egg', 'chicken', 'beef', 'leanbeef', 'lamb', 'tilapia', 'milk', 'yogurt', 'ayib', 'niter']],
  ['fruit', 'Fruit, nuts and seeds', 'ፍራፍሬ፣ ለውዝና ቅባት እህል', ['banana', 'avocado', 'orange', 'papaya', 'mango', 'watermelon', 'lemon', 'dates', 'peanut', 'flax', 'sesame', 'sunflower', 'honey']],
];
export const BASICS = ['onion', 'oil', 'tomato', 'garlic', 'berbere', 'teff'];
const ANIMAL = new Set(SHELVES[3][3]);
export const kName = k => k === 'teff' ? ['Injera', 'እንጀራ'] : k === 'besan' ? ['Shiro flour', 'የሽሮ ዱቄት'] : k === 'lentil' ? ['Brown lentils', 'ድፍን ምስር'] : k === 'redlentil' ? ['Red lentils', 'ቀይ ምስር'] : k === 'tilapia' ? ['Fish', 'ዓሣ'] : k === 'barleyflour' ? ['Barley flour, besso', 'የገብስ ዱቄት፣ በሶ'] : k === 'lemon' ? ['Lemon', 'ሎሚ'] : ING[k];

// Small things a dish still works without, and sensible swaps.
const SOFT = new Set(['garlic', 'greenpepper', 'honey', 'lemon', 'ginger']);
const SWAP = {
  niter: ['oil'], oil: ['niter'], lentil: ['redlentil'], redlentil: ['lentil'], chickpea: ['fava'], fava: ['chickpea'],
  kale: ['cabbage'], cabbage: ['kale'], potato: ['sweetpotato'], pumpkin: ['sweetpotato', 'carrot'], sweetpotato: ['potato'], beef: ['lamb'], lamb: ['beef'],
  papaya: ['mango', 'banana'], mango: ['papaya'], sesame: ['sunflower'], sunflower: ['sesame'], greenbean: ['carrot'], beet: ['carrot'],
};
const badFor = (k, avoid) => avoid.some(a => ALLERGEN[a]?.includes(k));

// What may be ticked today: nothing the person avoids, and nothing from animals on a fasting day.
export function shelves(p, date, set) {
  const vegan = P.dayInfo(p, date, set).vegan, avoid = p.avoid || [];
  return SHELVES.map(([id, en, am, list]) => [id, en, am, list.filter(k => !badFor(k, avoid) && !(vegan && ANIMAL.has(k)))]).filter(s => s[3].length);
}

export function findDishes(p, date, set, have, type, time = 0) {
  const vegan = P.dayInfo(p, date, set).vegan, avoid = p.avoid || [], usable = new Set(have.filter(k => !badFor(k, avoid) && !(vegan && ANIMAL.has(k))));
  const goal = P.isMinor(p) ? '' : P.goalsFor(p).includes(p.goal) ? p.goal : '';
  const list = P.options(p, date, { type }, set).filter(d => !time || RECIPES[d.id].m <= time).map(d => {
    const buy = [], skip = [], swap = {}, uses = [];
    for (const k in d.r) {
      if (usable.has(k)) { uses.push(k); continue; }
      const s = (SWAP[k] || []).find(x => usable.has(x) && !(x in d.r));
      if (s) swap[k] = s; else (SOFT.has(k) ? skip : buy).push(k);
    }
    const main = Object.keys(d.r).filter(k => k !== 'teff' && k !== 'bread').sort((a, b) => d.r[b] - d.r[a])[0], cost = buy.reduce((n, k) => n + (k === main ? 150 : k === 'berbere' ? 45 : 75), 0);
    const fit = goal === 'lose' || goal === 'gain' ? d.fits.includes(goal) : goal === 'strong' ? d.n.protein >= 14 : false;
    return { d, buy, skip, swap, uses, soak: !!RECIPES[d.id].soak, injera: !!d.injera && !usable.has('teff'), fit, score: cost + Object.keys(swap).length * 22 + skip.length * 4 + (RECIPES[d.id].soak ? 12 : 0) - (fit ? 18 : 0) - uses.length * 5 };
  }).sort((a, b) => a.score - b.score || a.d.cost - b.d.cost);
  // Oil and onion alone do not make a dish "yours"; if nothing better exists, show the closest three.
  const real = list.filter(x => !x.buy.length || x.uses.some(k => !['oil', 'onion', 'garlic', 'berbere', 'honey', 'greenpepper', 'lemon', 'ginger'].includes(k)));
  return real.length ? real : list.slice(0, 3);
}

// Typed words, in English, Amharic, or Amharic written with Latin letters.
const WORDS = {
  besan: 'shiro,ሽሮ,የሽሮ ዱቄት,shiro flour,chickpea flour', kale: 'gomen,habesha gomen,ጎመን,kale,collard,greens,spinach', cabbage: 'cabbage,tikil gomen,tikel gomen,ጥቅል ጎመን', redlentil: 'red lentil,misir,mesir,ምስር,የምስር ክክ,ቀይ ምስር,misir kik,lentil', lentil: 'brown lentil,green lentil,difen misir,ድፍን ምስር',
  splitpea: 'split pea,kik,ክክ,ater,አተር,pea', chickpea: 'chickpea,shimbra,shumbra,ሽምብራ', fava: 'fava,broad bean,bakela,baqela,ባቄላ,ful,ፉል,bean', onion: 'onion,shinkurt,ሽንኩርት,key shinkurt,ቀይ ሽንኩርት', garlic: 'garlic,nech shinkurt,ነጭ ሽንኩርት', tomato: 'tomato,tomatoe,timatim,ቲማቲም',
  oil: 'oil,zeyt,zeit,ዘይት', berbere: 'berbere,ber bere,በርበሬ,chili powder', teff: 'injera,enjera,እንጀራ,teff,tef,ጤፍ', bread: 'bread,dabo,ዳቦ', potato: 'potato,potatoe,dinich,dinech,ድንች', sweetpotato: 'sweet potato,sikuar dinich,ስኳር ድንች', carrot: 'carrot,karot,ካሮት', greenpepper: 'green pepper,karia,qaria,ቃሪያ,pepper', greenbean: 'green bean,fosolia,ፎሶሊያ', beet: 'beet,beetroot,key sir,ቀይ ስር', pumpkin: 'pumpkin,duba,dubba,ዱባ',
  egg: 'egg,enkulal,inkulal,እንቁላል', chicken: 'chicken,doro,ዶሮ', beef: 'beef,siga,sega,meat,ሥጋ,ስጋ,የበሬ ሥጋ', leanbeef: 'minced beef,minced meat,kitfo,ክትፎ,የተፈጨ ሥጋ', lamb: 'lamb,mutton,goat,beg,በግ,የበግ ሥጋ', tilapia: 'fish,tilapia,asa,ዓሣ,ዓሳ,አሳ', milk: 'milk,wetet,wotet,ወተት', yogurt: 'yogurt,yoghurt,ergo,irgo,እርጎ', ayib: 'ayib,ayb,cheese,አይብ', niter: 'butter,kibe,kibbeh,niter,ቅቤ,ንጥር ቅቤ',
  oats: 'oat,oatmeal,aja,አጃ', barley: 'barley,gebs,ገብስ', barleyflour: 'barley flour,yegebs duket,የገብስ ዱቄት,besso,beso,በሶ', bulgur: 'kinche,bulgur,cracked wheat,ቅንጬ', wheat: 'wheat flour,flour,wheat,sinde,duket,ስንዴ,የስንዴ ዱቄት,ዱቄት', banana: 'banana,muz,ሙዝ', avocado: 'avocado,አቮካዶ', orange: 'orange,birtukan,ብርቱካን', papaya: 'papaya,ፓፓያ', mango: 'mango,mangoe,ማንጎ', dates: 'date,temir,ተምር', peanut: 'peanut,ocholoni,lewz,ኦቾሎኒ,ለውዝ', flax: 'flax,flaxseed,linseed,telba,ተልባ', sesame: 'sesame,selit,ሰሊጥ', sunflower: 'sunflower,sunflower seed,suf,ሱፍ', honey: 'honey,mar,ማር', watermelon: 'watermelon,water melon,habhab,habab,ሐብሐብ,ሀብሀብ,ሃብሃብ', lemon: 'lemon,lime,lomi,ሎሚ,lemon juice', ginger: 'ginger,zinjibil,zingibil,zinjible,ዝንጅብል',
};
const norm = s => s.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{M}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
const INDEX = new Map(Object.entries(WORDS).flatMap(([k, w]) => w.split(',').map(x => [norm(x), k])));
const look = w => INDEX.get(w) || INDEX.get(w.replace(/s$/, '')) || INDEX.get(w.replace(/ies$/, 'y')) || INDEX.get(w.replace(/es$/, ''));
export function readWords(text) {
  const found = new Set(), unknown = [];
  for (const part of String(text).slice(0, 300).split(/[,;.\n፣፤።/+&]|\s(?:and|with|እና)\s/iu)) {
    const words = norm(part).split(' ').filter(Boolean);
    for (let i = 0; i < words.length;) {
      let n = Math.min(3, words.length - i), hit; for (; n > 0; n--) if ((hit = look(words.slice(i, i + n).join(' ')))) break;
      if (hit) { found.add(hit); i += n; } else { if (words[i].length > 1 && !/^(and|with|some|the|my|have|እና)$/.test(words[i])) unknown.push(words[i]); i++; }
    }
  }
  return { found: [...found], unknown };
}
