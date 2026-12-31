// Real people, for everyone aged 13 and over. Photos load from the cloud.
// Cards: Pexels (free licence). Exercise poses: free-exercise-db (public domain) and Pexels.
export const px = (id, w = 640) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const db = (n, i) => `https://cdn.jsdelivr.net/gh/yuhonas/free-exercise-db@a304abf2afcf2d2e89db658431f2a1ae52b5ebf1/exercises/${n}/${i}.jpg`;

// [photo, which part to keep in view]
const CARDS = {
  f: { full: [[6455787, '50% 15%'], [8033082, '50% 42%']], lower: [[8032926, '50% 50%'], [7242879, '50% 38%']], cardio: [[7242890, '60% 40%'], [8454941, '50% 20%']], upper: [[5149167, '50% 50%'], [4753923, '30% 30%']] },
  m: { full: [[936094, '60% 30%'], [7188064, '50% 60%']], lower: [[8032893, '50% 62%'], [4720555, '50% 60%']], cardio: [[5997871, '50% 25%'], [12698204, '40% 20%']], upper: [[4803734, '50% 35%'], [7187852, '50% 20%']] },
  teenf: { full: [[5896828, '35% 25%'], [5896926, '50% 32%']], lower: [[8454952, '50% 58%']], cardio: [[5896926, '50% 32%'], [5896828, '35% 25%']], upper: [[8456077, '50% 35%']] },
  teenm: { full: [[3809793, '50% 22%']], lower: [[5157743, '50% 72%']], cardio: [[38468525, '50% 58%']], upper: [[8337486, '50% 38%']] },
  oldf: { full: [[8497929, '50% 38%']], lower: [[6815695, '50% 40%']], cardio: [[6293199, '50% 52%']], upper: [[6815699, '50% 25%']] },
  oldm: { full: [[7869580, '50% 25%']], lower: [[7869640, '50% 30%'], [7869503, '50% 10%']], cardio: [[7869508, '50% 30%'], [7869579, '50% 35%']], upper: [[7869585, '50% 30%']] },
  preg: { full: [[7155548, '50% 40%']], lower: [[7055737, '50% 60%']], cardio: [[18822252, '50% 25%']], upper: [[7055648, '50% 40%']] },
};
export function cardPhoto(p, focus, dayNo) {
  const woman = p.gender === 'f' || (p.gender !== 'm' && dayNo % 2 === 0), old = p.age >= 60;
  const list = CARDS[p.health.includes('pregnant') ? 'preg' : (old ? 'old' : p.age < 18 ? 'teen' : '') + (woman ? 'f' : 'm')][focus], [id, at] = list[dayNo % list.length];
  return { src: px(id), at };
}

// Men and boys see men, women and girls see women. A move with no honest photo keeps the drawing.
const two = n => [db(n, 0), db(n, 1)];
const MEN = {
  march: two('Standing_Hip_Circles'), armcircle: two('Arm_Circles'), squat: two('Bodyweight_Squat'), chair: two('Sit_Squats'), lunge: two('Split_Squats'), pushup: two('Pushups'),
  wallpush: two('Incline_Push-Up'), bridge: two('Butt_Lift_Bridge'), climber: two('Mountain_Climbers'), superman: two('Superman'), crunch: two('Crunches'), dip: two('Bench_Dips'),
  legraise: two('Side_Leg_Raises'), frog: two('Freehand_Jump_Squat'), sidebend: two('Standing_Lateral_Stretch'), overhead: two('Overhead_Stretch'), child: [db('Childs_Pose', 1)],
  boxing: [px(13397843)], jacks: [px(7298411) + '#tall'], highknees: [px(8033089)], plank: [db('Plank', 1)],
};
const WOMEN = {
  march: [px(6516199)], armcircle: [px(6283561)], squat: [px(6516212)], lunge: [px(14151205)], pushup: [px(6739040)], wallpush: [px(5036902)], bridge: [px(4534632)],
  climber: [px(6516164), px(6516165)], crunch: [px(416778)], sidebend: [px(1435822)], overhead: [px(6976896)], child: [px(374589)], boxing: [px(4753923)], highknees: [px(5036900)], plank: [px(5149167)],
};
export const poses = (id, p) => (p.gender === 'f' ? WOMEN : MEN)[id] || [];
