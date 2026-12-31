import { act, press } from '../components/act.js';
import { Icon } from '../components/Art.jsx';
import { InstallButton, MadeBy } from '../components/Common.jsx';
import { pickCity } from '../forms.js';
import * as B from '../lib/buna.js';
import * as cal from '../lib/calendar.js';
import * as P from '../lib/plan.js';
import { L, pair } from '../lib/text.js';
import { sheet, state } from '../state.js';

export function HowTo() {
  const kid = P.isKid(state.data.profile),
    steps = kid
      ? [
          [
            'Today',
            'ዛሬ',
            'Tap a food after you eat it, and watch the gebeta fill up. Tap a drop for each glass of water.',
            'ከበሉ በኋላ ምግቡን ይንኩ፣ ገበታው ሲሞላ ያያሉ። ለእያንዳንዱ ብርጭቆ ውሃ ጠብታውን ይንኩ።',
          ],
          ['Food', 'ምግብ', 'See what to eat and how to make it with a grown-up.', 'ምን እንደሚበሉና ከትልቅ ሰው ጋር እንዴት እንደሚሠሩ ይመልከቱ።'],
          ['Play', 'ጨዋታ', 'Press start and move like the picture.', 'ጀምር የሚለውን ይጫኑና እንደ ሥዕሉ ይንቀሳቀሱ።'],
          ['Progress', 'እድገት', 'See how many days you kept going.', 'ስንት ቀን እንደበረቱ ይመልከቱ።'],
        ]
      : [
          [
            'Today',
            'ዛሬ',
            'Shows what to eat and when. Tap the circle after you eat, and tap a drop for each glass of water. Your gebeta fills up.',
            'ምን እና መቼ እንደሚበሉ ያሳያል። ከበሉ በኋላ ክቡን፣ ለእያንዳንዱ ብርጭቆ ውሃ ጠብታውን ይንኩ። ገበታዎ ይሞላል።',
          ],
          [
            'Change a meal',
            'ምግብ ለመቀየር',
            'Do not like it? Tap Change. Tap the photo to see the recipe.',
            'ካልወደዱት ቀይር የሚለውን ይንኩ። አሠራሩን ለማየት ፎቶውን ይንኩ።',
          ],
          [
            'Food, My kitchen',
            'ምግብ፣ ማዕድ ቤቴ',
            'Tell Gebeta what you have at home, and it finds a dish or a smoothie.',
            'ቤት ውስጥ ያለዎትን ይንገሩት፣ ምግብ ወይም ጭማቂ ይፈልግልዎታል።',
          ],
          [
            'Food, Recipes',
            'ምግብ፣ የምግብ አሠራር',
            'All dishes and drinks, for fasting and normal days.',
            'ለጾምና ለፍስክ ቀናት ሁሉም ምግቦችና ጭማቂዎች።',
          ],
          [
            'Family gebeta',
            'የቤተሰብ ገበታ',
            'On the Food page. Cook one pot and see each person’s share.',
            'በምግብ ገጽ ላይ። አንድ ድስት አብስለው የእያንዳንዱን ድርሻ ይመልከቱ።',
          ],
          ...(B.bunaFor(state.data.profile)
            ? [
                [
                  'Buna time',
                  'የቡና ሰዓት',
                  'On the Today page. See the best time for coffee or tea.',
                  'በዛሬ ገጽ ላይ። ለቡና ወይም ለሻይ የሚስማማውን ሰዓት ይመልከቱ።',
                ],
              ]
            : []),
          [
            'Move',
            'እንቅስቃሴ',
            'Choose how many minutes and press Start. 5 minutes is enough to begin.',
            'ደቂቃ መርጠው ጀምርን ይጫኑ። ለመጀመር 5 ደቂቃ ይበቃል።',
          ],
          [
            'Progress',
            'እድገት',
            'Your real numbers. They stay on this phone, so save a copy above now and then.',
            'እውነተኛ ቁጥሮችዎ። በዚህ ስልክ ላይ ብቻ ስለሚቆዩ ከላይ አልፎ አልፎ ቅጂ ያስቀምጡ።',
          ],
        ];
  return (
    <>
      <ol className="steps2">
        {steps.map(([a, b, en, am], i) => (
          <li key={i}>
            <div>
              <b>{L(a, b)}</b>
              <br />
              {L(en, am)}
            </div>
          </li>
        ))}
      </ol>
      <p className="small mute">
        {L(
          'Gebeta is a guide, not a doctor. If you are ill or pregnant, ask a health worker.',
          'ገበታ መመሪያ እንጂ ሐኪም አይደለም። ከታመሙ ወይም ነፍሰ ጡር ከሆኑ የጤና ባለሙያ ይጠይቁ።',
        )}
      </p>
    </>
  );
}

export function settingsSheet() {
  const s = state.data.set,
    seg = (k, opts) => (
      <div className="seg">
        {opts.map(([v, l], i) => (
          <button key={i} className="chip" {...act('set', { k, v })} {...press(String(s[k] ?? '') === String(v))}>
            {l}
          </button>
        ))}
      </div>
    ),
    sec = (h, b) => (
      <section className="stack" style={{ gap: '8px' }}>
        <h3>{h}</h3>
        {b}
      </section>
    );
  sheet(
    L('Settings', 'ቅንብር'),
    <div className="stack" style={{ gap: '24px' }}>
      {sec(
        L('Language', 'ቋንቋ'),
        seg('lang', [
          ['am', 'አማርኛ'],
          ['en', 'English'],
        ]),
      )}
      <InstallButton />
      <button className="btn alt" {...act('remind')}>
        <Icon n="bell" />
        {L('Reminders', 'ማስታወሻዎች')}
      </button>
      {P.themeFor(state.data.profile) === 'buna'
        ? null
        : sec(
            L('Colours', 'ቀለማት'),
            seg('theme', [
              ['', L('Made for me', 'ለእኔ የተዘጋጀ')],
              ['buna', L('Calm', 'የተረጋጋ')],
            ]),
          )}
      {sec(
        L('Text size', 'የጽሑፍ መጠን'),
        seg('big', [
          [false, L('Normal', 'መደበኛ')],
          [true, L('Large', 'ትልቅ')],
        ]),
      )}
      {sec(
        L('Clock', 'ሰዓት'),
        seg('eth', [
          [true, L('Ethiopian', 'የኢትዮጵያ')],
          [false, L('International', 'ዓለም አቀፍ')],
        ]),
      )}
      {state.data.profile.fasting === 'ramadan' ? (
        <>
          {sec(
            L('City, for iftar and suhoor', 'ከተማ፣ ለኢፍጣርና ሱሁር'),
            <label className="field">
              <select data-change="city" onChange={pickCity} defaultValue={s.city} aria-label={L('City', 'ከተማ')}>
                {Object.entries(cal.CITIES).map(([k, c], i) => (
                  <option key={i} value={k}>
                    {pair(c)}
                  </option>
                ))}
              </select>
            </label>,
          )}
          {sec(
            L('Ramadan start', 'የረመዳን መጀመሪያ'),
            <>
              {seg('ramAdj', [
                [-1, L('1 day earlier', '1 ቀን ቀድሞ')],
                [0, L('Calculated', 'የተሰላ')],
                [1, L('1 day later', '1 ቀን ዘግይቶ')],
              ])}
              <p className="small mute">
                {L('Times are calculated. Follow your local mosque.', 'ሰዓቶቹ የተሰሉ ናቸው። የአካባቢዎን መስጊድ ይከተሉ።')}
              </p>
            </>,
          )}
        </>
      ) : null}
      <button className="btn" {...act('redo')}>
        {L('Edit my details and goal', 'መረጃዬንና ግቤን አስተካክል')}
      </button>
      {B.bunaFor(state.data.profile)
        ? sec(
            L('Buna time', 'የቡና ሰዓት'),
            seg('bunaOff', [
              [false, L('Show', 'አሳይ')],
              [true, L('Hide', 'ደብቅ')],
            ]),
          )
        : null}
      {sec(
        L('Backup', 'መጠባበቂያ'),
        <>
          <p className="small mute">
            {L(
              'Your progress lives only on this phone. Save a copy so you do not lose it.',
              'መረጃዎ ያለው በዚህ ስልክ ላይ ብቻ ነው። እንዳይጠፋ ቅጂ ያስቀምጡ።',
            )}
          </p>
          <div className="seg">
            <button className="btn alt" {...act('export')}>
              {L('Save a copy', 'ቅጂ አስቀምጥ')}
            </button>
            <button className="btn alt" {...act('import')}>
              {L('Restore a copy', 'ቅጂ መልስ')}
            </button>
          </div>
        </>,
      )}
      {sec(L('How to use Gebeta', 'ገበታን እንዴት እንደሚጠቀሙ'), <HowTo />)}
      <button className="btn alt" {...act('erase')}>
        {L('Delete everything', 'ሁሉንም ሰርዝ')}
      </button>
      {sec(
        L('About Gebeta', 'ስለ ገበታ'),
        <>
          <p>{L('A free guide to Ethiopian food and movement.', 'ነጻ የኢትዮጵያ ምግብና የእንቅስቃሴ መመሪያ።')}</p>
          <MadeBy />
        </>,
      )}
    </div>,
  );
}
