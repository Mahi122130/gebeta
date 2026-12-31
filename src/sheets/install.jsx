import { act } from '../components/act.js';
import { askInstall, isAndroid, isIOS } from '../lib/install.js';
import { L } from '../lib/text.js';
import { sheet, state } from '../state.js';

const steps = () =>
  isIOS
    ? [
        L('Open this page in Safari.', 'ይህን ገጽ በSafari ይክፈቱ።'),
        L('Tap the Share button (a square with an arrow up).', 'Share የሚለውን ይንኩ (ወደ ላይ ቀስት ያለው ካሬ)።'),
        L('Tap Add to Home Screen, then Add.', 'Add to Home Screen የሚለውን፣ ከዚያ Add የሚለውን ይንኩ።'),
      ]
    : isAndroid
      ? [
          L('Open this page in Chrome.', 'ይህን ገጽ በChrome ይክፈቱ።'),
          L('Tap the three dots at the top.', 'ከላይ ያሉትን ሦስት ነጥቦች ይንኩ።'),
          L('Tap Install app or Add to Home screen.', 'Install app ወይም Add to Home screen የሚለውን ይንኩ።'),
        ]
      : [
          L('Open this page in Chrome or Edge.', 'ይህን ገጽ በChrome ወይም በEdge ይክፈቱ።'),
          L('Click the install icon at the end of the address bar.', 'በአድራሻው መስመር መጨረሻ ያለውን የመጫኛ ምልክት ይንኩ።'),
          L('Click Install.', 'Install የሚለውን ይንኩ።'),
        ];

export async function installApp() {
  if (await askInstall()) return;
  sheet(
    L('Install Gebeta', 'ገበታን ይጫኑ'),
    <div className="stack">
      <ol className="steps2">
        {steps().map((x) => (
          <li key={x}>
            <div>{x}</div>
          </li>
        ))}
      </ol>
      <p className="mute">{L('Then open Gebeta from its icon.', 'ከዚያ ገበታን ከምልክቱ ይክፈቱ።')}</p>
      {isIOS && state.data.profile ? (
        <p className="note">
          {L(
            'On iPhone, the installed app starts empty. To keep your progress, first save a copy in settings, then restore it in the installed app.',
            'በአይፎን የተጫነው መተግበሪያ ባዶ ሆኖ ይጀምራል። እድገትዎን ለማቆየት መጀመሪያ በቅንብር ቅጂ ያስቀምጡ፣ ከዚያ በተጫነው ውስጥ ይመልሱት።',
          )}
        </p>
      ) : null}
      <button className="btn wide" {...act('close')}>
        {L('Done', 'እሺ')}
      </button>
    </div>,
  );
}
