import { act } from '../components/act.js';
import { Badge } from '../components/Art.jsx';
import { L, owner } from '../lib/text.js';
import { sheet, state } from '../state.js';

export function ownerSheet() {
  const n = owner(),
    days = Object.values(state.data.days).filter((d) => Object.keys(d.meals).length || d.moves.length || d.water).length,
    named = !!state.data.profile.name;
  sheet(
    L('One phone, one person', 'አንድ ስልክ፣ ለአንድ ሰው'),
    <div className="stack ownb">
      <Badge d="M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6zM12 14.5v2" />
      <div className="stack" style={{ gap: '8px' }}>
        <h3>
          {named
            ? L(`This Gebeta belongs to ${n}`, `ይህ ገበታ የ${n} ነው`)
            : L('This Gebeta already belongs to someone', 'ይህ ገበታ አስቀድሞ ባለቤት አለው')}
        </h3>
        <p>
          {L(
            'A second person cannot be added here, because the food plan and progress of both would mix.',
            'የሁለታችሁ የምግብ ዕቅድና እድገት ስለሚደባለቅ ሁለተኛ ሰው እዚህ መጨመር አይቻልም።',
          )}
        </p>
        {days ? (
          <p className="ownp">{L(`${days} ${days === 1 ? 'day' : 'days'} of progress is safe`, `የ${days} ቀን እድገት በሰላም ተቀምጧል`)}</p>
        ) : null}
      </div>
      <button className="btn wide" {...act('ownback')}>
        {named ? L(`Continue as ${n}`, `እንደ ${n} ቀጥል`) : L('Go back to my plan', 'ወደ ዕቅዴ ተመለስ')}
      </button>
      <button className="btn alt wide" {...act('ownsame')}>
        {L('I am the same person, fix my details', 'እኔው ነኝ፣ መረጃዬን አስተካክል')}
      </button>
      <button className="link" {...act('ownnew')}>
        {L('Give this phone to a new person', 'ስልኩን ለአዲስ ሰው ስጥ')}
      </button>
      <p className="small mute">
        {L('Want Gebeta too? Open it on your own phone. It is free.', 'እርስዎም ገበታ ይፈልጋሉ? በራስዎ ስልክ ይክፈቱት። ነጻ ነው።')}
      </p>
    </div>,
  );
}

export function newOwnerSheet() {
  const n = owner();
  sheet(
    L('Start for a new person?', 'ለአዲስ ሰው ይጀመር?'),
    <div className="stack ownb">
      <Badge d="M12 4 2.500 20h19zM12 10v4.500M12 17.200v.1" />
      <p>
        {state.data.profile.name
          ? L(
              `All progress of ${n} will be deleted from this phone when the new person finishes. Save a copy first if ${n} may want it back.`,
              `አዲሱ ሰው ሲጨርስ የ${n} እድገት በሙሉ ከዚህ ስልክ ይሰረዛል። ${n} መልሶ ሊፈልገው ከቻለ መጀመሪያ ቅጂ ያስቀምጡ።`,
            )
          : L(
              'All progress on this phone will be deleted when the new person finishes. Save a copy first if it may be needed again.',
              'አዲሱ ሰው ሲጨርስ በዚህ ስልክ ያለው እድገት በሙሉ ይሰረዛል። እንደገና ሊፈለግ ከቻለ መጀመሪያ ቅጂ ያስቀምጡ።',
            )}
      </p>
      <button className="btn wide" {...act('export')}>
        {L('Save a copy first', 'መጀመሪያ ቅጂ አስቀምጥ')}
      </button>
      <button className="btn alt wide" {...act('ownreset')}>
        {L('Start for the new person', 'ለአዲሱ ሰው ጀምር')}
      </button>
      <button className="link" {...act('ownback')}>
        {L('Cancel', 'ተወው')}
      </button>
    </div>,
  );
}
