import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { PageHead, toast } from '../components/ui';
import { isInstalled, isIos, promptInstall, useCanPrompt } from '../lib/install';

const URL_TEXT = 'goyaldevarsh-gif.github.io/orthocore-vault';
const FULL_URL = 'https://goyaldevarsh-gif.github.io/orthocore-vault/';

/* ---------- illustrations: a phone, with the part to tap ringed in amber ---------- */
const NAVY = '#102c43', TEAL = '#0d9488', RING = '#f59e0b';
function Phone({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg className="ins-ph" viewBox="0 0 160 190" role="img" aria-label={label}>
      <rect x="20" y="4" width="120" height="200" rx="18" fill="#fff" stroke={NAVY} strokeWidth="3" />
      <rect x="64" y="10" width="32" height="5" rx="2.5" fill={NAVY} opacity=".25" />
      {children}
    </svg>
  );
}
const Ring = ({ cx, cy, r = 13 }: { cx: number; cy: number; r?: number }) => (<g><circle cx={cx} cy={cy} r={r} fill={RING} opacity=".22" /><circle cx={cx} cy={cy} r={r} fill="none" stroke={RING} strokeWidth="2.5" /></g>);
const Bar = ({ y, w = 90, c = '#dbe5ec' }: { y: number; w?: number; c?: string }) => <rect x="35" y={y} width={w} height="7" rx="3.5" fill={c} />;
const Logo = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (<g transform={`translate(${x} ${y}) scale(${s})`}><rect width="30" height="30" rx="8" fill={NAVY} /><path d="M9 20l6-10 6 10" stroke="#5eead4" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>);

const AddressBar = ({ chrome = true }: { chrome?: boolean }) => (
  <g>
    <rect x="28" y="24" width={chrome ? 88 : 104} height="16" rx="8" fill="#eef4f7" />
    <circle cx="38" cy="32" r="3" fill={TEAL} />
    <rect x="45" y="30" width="56" height="4" rx="2" fill={NAVY} opacity=".55" />
  </g>
);
const Dots3 = ({ cx, cy }: { cx: number; cy: number }) => <g fill={NAVY}><circle cx={cx} cy={cy - 5} r="2" /><circle cx={cx} cy={cy} r="2" /><circle cx={cx} cy={cy + 5} r="2" /></g>;

const A1 = () => (<Phone label="Chrome on Android with the OrthoCore Vault address typed in"><AddressBar /><Dots3 cx={126} cy={32} /><Logo x={65} y={62} s={1} /><Bar y={102} w={70} c={NAVY} /><Bar y={118} /><Bar y={132} w={70} /><Bar y={146} w={80} /></Phone>);
const A2 = () => (<Phone label="Chrome menu button at the top right, ringed"><AddressBar /><Dots3 cx={126} cy={32} /><Ring cx={126} cy={32} /><Logo x={65} y={62} /><Bar y={110} /><Bar y={124} w={70} /></Phone>);
const A3 = () => (<Phone label="Chrome menu with Install app highlighted"><rect x="54" y="38" width="80" height="94" rx="8" fill="#fff" stroke="#c6d3dd" strokeWidth="1.5" /><Bar y={48} w={0} /><rect x="60" y="46" width="60" height="6" rx="3" fill="#dbe5ec" /><rect x="60" y="62" width="48" height="6" rx="3" fill="#dbe5ec" /><rect x="58" y="76" width="72" height="20" rx="6" fill={TEAL} opacity=".16" /><path d="M66 86h6m-3-5v10" stroke={TEAL} strokeWidth="2" strokeLinecap="round" /><rect x="78" y="83" width="44" height="6" rx="3" fill={TEAL} /><Ring cx={94} cy={86} r={17} /><rect x="60" y="106" width="60" height="6" rx="3" fill="#dbe5ec" /><rect x="60" y="120" width="40" height="6" rx="3" fill="#dbe5ec" /></Phone>);
const A4 = () => (<Phone label="Install confirmation box with the Install button ringed"><rect x="28" y="30" width="104" height="20" rx="4" fill="#eef4f7" /><rect x="30" y="64" width="100" height="74" rx="12" fill="#fff" stroke="#c6d3dd" strokeWidth="1.5" /><Logo x={38} y={72} s={.8} /><rect x="66" y="78" width="54" height="6" rx="3" fill={NAVY} /><rect x="66" y="90" width="38" height="5" rx="2.5" fill="#dbe5ec" /><rect x="40" y="116" width="36" height="16" rx="8" fill="none" stroke="#c6d3dd" /><rect x="84" y="116" width="40" height="16" rx="8" fill={TEAL} /><rect x="92" y="122" width="24" height="4" rx="2" fill="#fff" /><Ring cx={104} cy={124} r={17} /></Phone>);
const A5 = () => (<Phone label="Home screen with the OrthoCore Vault icon"><g>{[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={36 + c * 32} y={34 + r * 34} width="22" height="22" rx="6" fill="#dbe5ec" />))}</g><Logo x={34} y={136} s={.85} /><Ring cx={47} cy={149} r={19} /><rect x="30" y="172" width="34" height="5" rx="2.5" fill={NAVY} opacity=".6" /></Phone>);

const I1 = () => (<Phone label="Safari on iPhone with the OrthoCore Vault address"><Logo x={65} y={40} /><Bar y={82} w={70} c={NAVY} /><Bar y={98} /><Bar y={112} w={70} /><rect x="20" y="152" width="120" height="14" fill="#fff" /><rect x="34" y="153" width="92" height="12" rx="6" fill="#eef4f7" /><circle cx="44" cy="159" r="2.6" fill={TEAL} /><rect x="51" y="157" width="50" height="4" rx="2" fill={NAVY} opacity=".55" /></Phone>);
const Share = ({ x, y }: { x: number; y: number }) => <g stroke={NAVY} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${x - 5} ${y - 3}h-2v9h14v-9h-2`} /><path d={`M${x} ${y + 3}v-12m-4 4l4-4 4 4`} /></g>;
const I2 = () => (<Phone label="Safari bottom bar with the Share button ringed"><Logo x={65} y={40} /><Bar y={82} w={70} c={NAVY} /><Bar y={98} /><rect x="20" y="152" width="120" height="50" fill="#f3f6f8" /><rect x="34" y="153" width="92" height="12" rx="6" fill="#e3ebf0" /><g stroke={NAVY} strokeWidth="2" fill="none" strokeLinecap="round"><path d="M38 182l-6 0m0 0l4-4m-4 4l4 4" /><path d="M54 182h6m0 0l-4-4m4 4l-4 4" opacity=".4" /></g><Share x={80} y={182} /><Ring cx={80} cy={181} r={14} /><rect x="104" y="177" width="10" height="10" rx="2" fill="none" stroke={NAVY} strokeWidth="2" /><rect x="120" y="177" width="10" height="10" rx="2" fill="none" stroke={NAVY} strokeWidth="2" /></Phone>);
const I3 = () => (<Phone label="Share sheet with Add to Home Screen ringed"><rect x="20" y="40" width="120" height="164" rx="16" fill="#f3f6f8" /><rect x="28" y="50" width="104" height="22" rx="6" fill="#fff" /><rect x="36" y="58" width="60" height="6" rx="3" fill={NAVY} opacity=".5" /><rect x="28" y="80" width="104" height="90" rx="8" fill="#fff" /><rect x="36" y="90" width="64" height="6" rx="3" fill="#dbe5ec" /><rect x="36" y="110" width="20" height="4" rx="2" fill="#dbe5ec" /><rect x="30" y="122" width="100" height="22" rx="5" fill={TEAL} opacity=".14" /><rect x="38" y="127" width="12" height="12" rx="3" fill="none" stroke={TEAL} strokeWidth="2" /><path d="M44 129v8m-4-4h8" stroke={TEAL} strokeWidth="2" strokeLinecap="round" /><rect x="58" y="131" width="58" height="5" rx="2.5" fill={TEAL} /><Ring cx={86} cy={133} r={18} /><rect x="36" y="152" width="60" height="6" rx="3" fill="#dbe5ec" /></Phone>);
const I4 = () => (<Phone label="Add to Home Screen page with the Add button ringed"><rect x="20" y="40" width="120" height="164" rx="16" fill="#f3f6f8" /><rect x="26" y="48" width="30" height="8" rx="3" fill="#c6d3dd" /><rect x="110" y="46" width="24" height="12" rx="6" fill={TEAL} /><Ring cx={122} cy={52} r={14} /><rect x="28" y="70" width="104" height="44" rx="8" fill="#fff" /><Logo x={36} y={78} s={.9} /><rect x="70" y="84" width="56" height="6" rx="3" fill={NAVY} /><rect x="70" y="98" width="44" height="4" rx="2" fill="#dbe5ec" /></Phone>);
const I5 = () => (<Phone label="iPhone home screen with the OrthoCore Vault icon"><g>{[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={36 + c * 32} y={34 + r * 34} width="22" height="22" rx="6" fill="#dbe5ec" />))}</g><Logo x={34} y={136} s={.85} /><Ring cx={47} cy={149} r={19} /><rect x="30" y="172" width="34" height="5" rx="2.5" fill={NAVY} opacity=".6" /></Phone>);

type Step = { art: ReactNode; title: string; text: ReactNode };
const ANDROID: Step[] = [
  { art: <A1 />, title: 'Open the app in Chrome', text: <>Open <b>Chrome</b> and go to <b>{URL_TEXT}</b>. Samsung Internet or Edge also work, but Chrome is the easiest.</> },
  { art: <A2 />, title: 'Tap the ⋮ menu', text: <>The three dots at the <b>top right</b>. If you see an “Install” banner at the bottom, tap it and skip to step 4.</> },
  { art: <A3 />, title: 'Tap “Install app”', text: <>On some phones it says <b>Add to Home screen</b>. Both do the same thing.</> },
  { art: <A4 />, title: 'Tap Install', text: <>Confirm once. Android adds the app to your app drawer and Home screen.</> },
  { art: <A5 />, title: 'Open it from the icon', text: <>From now on open <b>OrthoCore Vault</b> from the icon, like any other app. No address bar.</> }
];
const IPHONE: Step[] = [
  { art: <I1 />, title: 'Open it in Safari', text: <>It must be <b>Safari</b>. Chrome on iPhone cannot install apps. If you tapped a link in WhatsApp or Instagram, tap <b>⋯ → Open in Safari</b> first.</> },
  { art: <I2 />, title: 'Tap the Share button', text: <>The square with an arrow, in the <b>bottom bar</b>. On iPad it is at the top right. If the bar is hidden, scroll up a little.</> },
  { art: <I3 />, title: 'Tap “Add to Home Screen”', text: <>Swipe the list <b>up</b> if you cannot see it. It sits below Copy and Add Bookmark.</> },
  { art: <I4 />, title: 'Tap Add', text: <>Top right corner. Keep the name <b>OrthoCore Vault</b> or shorten it.</> },
  { art: <I5 />, title: 'Open it from the icon', text: <>Find the icon on your Home Screen. It opens full screen and works like an app.</> }
];

function Steps({ steps }: { steps: Step[] }) {
  return (
    <ol className="ins-steps">
      {steps.map((s, i) => (
        <li key={i} className="ins-step">
          <span className="ins-num" aria-hidden>{i + 1}</span>
          <div className="ins-art">{s.art}</div>
          <div className="ins-txt"><h3>{s.title}</h3><p>{s.text}</p></div>
        </li>
      ))}
    </ol>
  );
}

export function InstallPage() {
  const [os, setOs] = useState<'android' | 'iphone'>(isIos() ? 'iphone' : 'android');
  const canPrompt = useCanPrompt();
  const installed = isInstalled();
  useEffect(() => { document.title = 'Install the app · OrthoCore Vault'; }, []);
  const copy = async () => { try { await navigator.clipboard.writeText(FULL_URL); toast('Link copied'); } catch { toast(URL_TEXT); } };
  return (
    <div className="page ins">
      <PageHead title="Install the app" sub="Put OrthoCore Vault on your Home Screen. It opens full screen and works offline." />

      {installed && <div className="ins-done"><Icon name="CircleCheck" size={20} /><span><b>Already installed.</b> You are using the app from your Home Screen.</span></div>}

      <div className="ins-link">
        <span className="grow"><small>App link</small><b>{URL_TEXT}</b></span>
        <button className="btn" onClick={copy}><Icon name="Link" size={16} /> Copy</button>
      </div>

      <div className="ins-tabs" role="tablist" aria-label="Phone type">
        <button role="tab" aria-selected={os === 'android'} className={os === 'android' ? 'on' : ''} onClick={() => setOs('android')}><Icon name="Bot" size={18} /> Android</button>
        <button role="tab" aria-selected={os === 'iphone'} className={os === 'iphone' ? 'on' : ''} onClick={() => setOs('iphone')}><Icon name="Apple" size={18} /> iPhone / iPad</button>
      </div>

      {os === 'android' && canPrompt && !installed && (
        <button className="btn primary ins-now" onClick={() => promptInstall()}><Icon name="Download" size={18} /> Install now (one tap)</button>
      )}

      <Steps steps={os === 'android' ? ANDROID : IPHONE} />

      <h2 className="ins-h">After installing</h2>
      <div className="ins-cards">
        <div className="ins-card"><Icon name="Download" size={20} /><div><b>Works offline</b><p>Open the app once with internet. Topics and tools are then saved on your phone. Pictures finish saving in the background over a few minutes, so stay on Wi-Fi the first time.</p></div></div>
        <div className="ins-card"><Icon name="RefreshCw" size={20} /><div><b>How updates arrive</b><p>Updates download by themselves. To get the newest version, <b>close the app fully and open it again</b>. If a “New version ready” bar appears, tap it.</p></div></div>
        <div className="ins-card warn"><Icon name="TriangleAlert" size={20} /><div><b>Looks stuck on an old version?</b>
          <ol>
            <li>Connect to the internet, open the app and go to <Link to="/settings">Settings</Link>. Tap <b>Check for updates</b>.</li>
            <li>Swipe the app away from recent apps, then open it again.</li>
            <li>Still old? Delete the icon, open the link in {os === 'android' ? 'Chrome' : 'Safari'} and install again. Reinstalling can clear starred topics and progress on some phones, so keep this as the last step.</li>
          </ol></div></div>
        <div className="ins-card"><Icon name="ShieldCheck" size={20} /><div><b>Private and free</b><p>No app store and no account are needed. Bookmarks and history stay on your phone.</p></div></div>
      </div>
    </div>
  );
}
