import { act } from '../components/act.js';
import { Icon } from '../components/Art.jsx';
import * as B from '../lib/buna.js';
import * as cal from '../lib/calendar.js';
import { SCIENCE } from '../lib/recipes.js';
import { L, span } from '../lib/text.js';
import { log, now, sheet, state } from '../state.js';

export function bunaSheet() {
  const d = now(),
    p = B.bunaTimes(state.data.profile, d, state.data.set),
    lim = B.cupLimit(state.data.profile),
    preg = state.data.profile.health.includes('pregnant');
  let all = 0,
    ok = 0;
  for (let i = 0; i < 7; i++) {
    const x = cal.addDays(d, -i),
      c = log(x).buna || [],
      pl = c.length && B.bunaTimes(state.data.profile, x, state.data.set);
    for (const t of c) {
      all++;
      if (B.judge(t, pl).r === 'good') ok++;
    }
  }
  sheet(
    L('Buna time', 'የቡና ሰዓት'),
    <div className="stack">
      <p>
        {L(
          'Ethiopian food is rich in plant iron. Coffee or tea near the meal stops the body from taking much of it, and low iron makes you tired. You do not have to give up buna. Only move the cup.',
          'የኢትዮጵያ ምግብ በዕፅዋት ብረት የበለጸገ ነው። ከምግብ አጠገብ የሚጠጣ ቡና ወይም ሻይ ሰውነት ብረቱን በደንብ እንዳይወስድ ያደርጋል፤ የብረት እጥረት ደግሞ ያደክማል። ቡናን መተው የለብዎትም። ሰዓቱን ብቻ ያንቀሳቅሱ።',
        )}
      </p>
      <section>
        <h3>{L('Good times today', 'የዛሬ ጥሩ ሰዓቶች')}</h3>
        {p.good.map((w, i) => (
          <p key={i} className="kv">
            <b>{span(w)}</b>
          </p>
        ))}
        <p className="small mute">
          {p.late
            ? L(
                'You eat late today, so no time is good for both iron and sleep. This one protects iron. Take one small cup.',
                'ዛሬ የሚበሉት ዘግይተው ስለሆነ ለብረትም ለእንቅልፍም የሚስማማ ሰዓት የለም። ይህኛው ብረትን ይጠብቃል። አንድ ትንሽ ሲኒ ይጠጡ።',
              )
            : L(
                'At least 1 hour before a meal, 2 hours after it, and 6 hours before bed. Worked out from your planned meal times.',
                'ከምግብ ቢያንስ 1 ሰዓት በፊት፣ 2 ሰዓት በኋላ፣ እና ከመኝታ 6 ሰዓት በፊት። ከታቀደው የምግብ ሰዓትዎ የተሰላ።',
              )}
        </p>
      </section>
      {all ? (
        <p className="note">
          <b>
            {L(
              `${ok} of your ${all} cups in the last 7 days were well timed.`,
              `ባለፉት 7 ቀናት ከጠጧቸው ${all} ሲኒዎች ${ok} በጥሩ ሰዓት ነበሩ።`,
            )}
          </b>
        </p>
      ) : null}
      <p className="note">
        {lim === 2
          ? L(
              `For you, about 2 small cups a day is a careful limit${preg ? ', because caffeine should stay under 200 mg in pregnancy' : ''}. The strength of buna varies. Ask your health worker.`,
              `ለእርስዎ በቀን 2 ትንሽ ሲኒ ጥንቃቄ የተሞላበት ገደብ ነው${preg ? '፤ በእርግዝና ካፌይን ከ200 ሚግ በታች መሆን አለበት' : ''}። የቡና ጥንካሬ ይለያያል። የጤና ባለሙያዎን ይጠይቁ።`,
            )
          : L(
              'Up to about 4 small cups a day is a careful limit for most adults. The strength of buna varies.',
              'ለአብዛኞቹ አዋቂዎች በቀን እስከ 4 ትንሽ ሲኒ ጥንቃቄ የተሞላበት ገደብ ነው። የቡና ጥንካሬ ይለያያል።',
            )}
      </p>
      <section className="sci">
        <h3>{L('The research', 'ጥናቶቹ')}</h3>
        {SCIENCE.buna
          .filter((_, i) => i < 3 || preg)
          .map(([en, am, src, u], i) => (
            <p key={i}>
              {L(en, am)}{' '}
              <a href={u} target="_blank" rel="noopener">
                {src}
              </a>
            </p>
          ))}
      </section>
      <button className="btn alt" {...act('remind')}>
        <Icon n="bell" />
        {L('Remind me at a good time', 'በጥሩ ሰዓት አስታውሰኝ')}
      </button>
      <button className="link" {...act('bunahide')}>
        {L('I do not drink coffee or tea. Hide this.', 'ቡናም ሻይም አልጠጣም። ይህን ደብቅ።')}
      </button>
    </div>,
  );
}
