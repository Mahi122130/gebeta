// Ethiopian calendar, fasting days and sun times. No internet needed.
export const DAY = 86400000;
export const key = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const fromKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d, 12); };
export const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12);
export const jdn = d => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY) + 2440588;
const fromJdn = j => { const u = new Date((j - 2440588) * DAY); return new Date(u.getUTCFullYear(), u.getUTCMonth(), u.getUTCDate(), 12); };

const ERA = 1723856;
export function toEth(d) {
  const j = jdn(d) - ERA, r = j % 1461, n = (r % 365) + 365 * Math.floor(r / 1460);
  return { y: 4 * Math.floor(j / 1461) + Math.floor(r / 365) - Math.floor(r / 1460), m: Math.floor(n / 30) + 1, d: (n % 30) + 1 };
}
export const ethToDate = (y, m, d) => fromJdn(ERA + 365 * y + Math.floor(y / 4) + 30 * (m - 1) + d - 1);
export const ethMonthLen = (y, m) => m < 13 ? 30 : (y % 4 === 3 ? 6 : 5);
export const ETH_MONTHS = [['Meskerem','መስከረም'],['Tikimt','ጥቅምት'],['Hidar','ኅዳር'],['Tahsas','ታኅሣሥ'],['Tir','ጥር'],['Yekatit','የካቲት'],['Megabit','መጋቢት'],['Miyazya','ሚያዝያ'],['Ginbot','ግንቦት'],['Sene','ሰኔ'],['Hamle','ሐምሌ'],['Nehase','ነሐሴ'],['Pagume','ጳጉሜን']];
export const WEEKDAYS = [['Sunday','እሑድ'],['Monday','ሰኞ'],['Tuesday','ማክሰኞ'],['Wednesday','ረቡዕ'],['Thursday','ሐሙስ'],['Friday','ዓርብ'],['Saturday','ቅዳሜ']];

// Orthodox Easter (Fasika), Gregorian date for 1900-2099.
export function fasika(y) {
  const a = y % 4, b = y % 7, c = y % 19, d = (19 * c + 15) % 30, e = (2 * a + 4 * b - d + 34) % 7;
  const m = Math.floor((d + e + 114) / 31), day = ((d + e + 114) % 31) + 1;
  return new Date(y, m - 1, day + 13, 12);
}

export function orthodoxFast(date) {
  const j = jdn(date), E = toEth(date), e = jdn(fasika(date.getFullYear())), wd = date.getDay();
  const span = (a, b, en, am) => j >= a && j <= b ? { en, am, day: j - a + 1, total: b - a + 1 } : null;
  const at = (m, d) => jdn(ethToDate(E.y, m, d));
  // Christmas is 29 Tahsas, or 28 Tahsas in the year after a six-day Pagume.
  const gena = at(4, E.y % 4 === 0 ? 28 : 29);
  const long = span(e - 55, e - 1, 'Abiy Tsom (Great Lent)', 'ዐቢይ ጾም')
    || span(e - 69, e - 67, 'Tsome Nineveh', 'ጾመ ነነዌ')
    || span(e + 50, jdn(ethToDate(date.getFullYear() - 8, 11, 4)), 'Tsome Hawaryat (Apostles)', 'ጾመ ሐዋርያት')
    || span(at(12, 1), at(12, 15), 'Tsome Filseta', 'ጾመ ፍልሰታ')
    || span(at(3, 15), gena - 1, 'Tsome Nebiyat (Advent)', 'ጾመ ነቢያት')
    || span(at(5, 10), at(5, 10), 'Gahad, eve of Timket', 'ገሃድ');
  if (long) return long;
  if ((wd === 3 || wd === 5) && !(j >= e && j < e + 50) && j !== gena && j !== at(5, 11))
    return wd === 3 ? { en: 'Wednesday fast', am: 'የረቡዕ ጾም', day: 1, total: 1 } : { en: 'Friday fast', am: 'የዓርብ ጾም', day: 1, total: 1 };
  return null;
}

let hijri; try { hijri = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric' }); } catch { hijri = null; }
const hm = d => { const p = hijri.formatToParts(d); return { m: +p.find(x => x.type === 'month').value, d: +p.find(x => x.type === 'day').value }; };
export function ramadan(date, adjust = 0) {
  if (!hijri) return null;
  const h = hm(addDays(date, -adjust));
  if (h.m !== 9) return null;
  return { en: 'Ramadan', am: 'ረመዳን', day: h.d, total: hm(addDays(date, -adjust + 30 - h.d)).m === 9 ? 30 : 29 };
}

export const CITIES = { addis: ['Addis Ababa','አዲስ አበባ',9.03,38.74], dire: ['Dire Dawa','ድሬዳዋ',9.6,41.86], harar: ['Harar','ሐረር',9.31,42.12], mekelle: ['Mekelle','መቐለ',13.5,39.47], bahir: ['Bahir Dar','ባሕር ዳር',11.59,37.39], gondar: ['Gondar','ጎንደር',12.6,37.47], hawassa: ['Hawassa','ሐዋሳ',7.06,38.48], jimma: ['Jimma','ጅማ',7.67,36.83], jijiga: ['Jijiga','ጅጅጋ',9.35,42.8], semera: ['Semera','ሰመራ',11.79,41.01] };
// Minutes after midnight, East Africa Time. Approximate: local mosque times come first.
export function sun(date, city = 'addis') {
  const [, , lat, lon] = CITIES[city] || CITIES.addis, R = Math.PI / 180;
  const n = jdn(date) - 2451545 + 0.5, L = (280.46 + 0.9856474 * n) % 360, g = (357.528 + 0.9856003 * n) * R;
  const lam = (L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * R, eps = 23.439 * R;
  const dec = Math.asin(Math.sin(eps) * Math.sin(lam));
  let ra = Math.atan2(Math.cos(eps) * Math.sin(lam), Math.cos(lam)) / R;
  let eq = (L - ra) % 360; if (eq > 180) eq -= 360; if (eq < -180) eq += 360;
  const noon = 720 - 4 * eq - 4 * lon + 180;
  const ha = alt => Math.acos((Math.sin(alt * R) - Math.sin(lat * R) * Math.sin(dec)) / (Math.cos(lat * R) * Math.cos(dec))) / R * 4;
  return { fajr: Math.round(noon - ha(-18)), rise: Math.round(noon - ha(-0.833)), set: Math.round(noon + ha(-0.833)) };
}
