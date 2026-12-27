import type { JSX } from 'preact';
import { useState } from 'preact/hooks';
import { Link, MenuBar, StatusBar, Tabs, Text } from 'fiui';
import { CompressScreen } from './screens/CompressScreen';
import { StripScreen } from './screens/StripScreen';
import { HelpScreen } from './screens/HelpScreen';
import styles from './styles/app.module.css';

type Screen = 'compress' | 'strip' | 'help';

const screens: Record<Screen, () => JSX.Element> = {
  compress: CompressScreen,
  strip: StripScreen,
  help: HelpScreen,
};

const tabs = [
  { label: 'compress', value: 'compress' },
  { label: 'strip exif', value: 'strip' },
  { label: 'help', value: 'help' },
] as const;

/** Root of imgcr.sh: a client-side image compressor and metadata stripper. */
export function App() {
  const [screen, setScreen] = useState<Screen>('compress');
  const ActiveScreen = screens[screen];

  return (
    <div class={styles.app}>
      <div class={styles.window}>
        <MenuBar>
          <Text variant="heading">
            imgcr<span class={styles.brand}>.sh</span>
          </Text>
          <Tabs options={tabs} value={screen} onChange={setScreen} />
          <Text class={styles.caption} variant="caption" tone="faint">
            files never leave your browser
          </Text>
        </MenuBar>

        <ActiveScreen />

        <StatusBar
          class={styles.footer}
          left="imgcr.sh · v2.1 · open source"
          right={<Link onClick={() => setScreen('help')}>help</Link>}
        />
      </div>
    </div>
  );
}
