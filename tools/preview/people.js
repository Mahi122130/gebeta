// Sample people for the design preview. need = usual daily iron (mg), calcium (mg) and fibre (g).
const base = { name: '', activity: 'mid', health: [], avoid: [], firstMeal: 0 };
export const PEOPLE = [
  { t: 'Woman, 29', d: 'Wants to lose weight slowly', p: { ...base, age: 29, gender: 'f', height: 163, weight: 62, goal: 'lose' }, need: [18, 1000, 25] },
  { t: 'Man, 33', d: 'Wants to get stronger', p: { ...base, age: 33, gender: 'm', height: 176, weight: 74, goal: 'strong' }, need: [8, 1000, 30] },
  { t: 'Girl, 9', d: 'Wants to play and have fun', p: { ...base, age: 9, gender: 'f', height: 132, weight: 28, goal: 'play' }, need: [10, 1100, 20] },
  { t: 'Teenage boy, 15', d: 'Wants to run and last longer', p: { ...base, age: 15, gender: 'm', height: 168, weight: 56, goal: 'run' }, need: [11, 1300, 30] },
  { t: 'Older adult, 67', d: 'Wants to feel fit', p: { ...base, age: 67, gender: 'm', height: 166, weight: 64, goal: 'energy', activity: 'low' }, need: [8, 1200, 28] },
  { t: 'Pregnant, 28', d: 'Wants to feel fit, safely', p: { ...base, age: 28, gender: 'f', height: 162, weight: 63, goal: 'energy', health: ['pregnant'] }, need: [27, 1000, 28] },
  { t: 'Man, 24', d: 'Wants to gain weight', p: { ...base, age: 24, gender: 'm', height: 178, weight: 57, goal: 'gain' }, need: [8, 1000, 30] },
  { t: 'Teenage girl, 15', d: 'Wants more energy', p: { ...base, age: 15, gender: 'f', height: 160, weight: 51, goal: 'energy' }, need: [15, 1300, 26] },
  { t: 'Boy, 8', d: 'Wants to play and have fun', p: { ...base, age: 8, gender: 'm', height: 128, weight: 26, goal: 'play' }, need: [10, 1000, 25] },
];
