import { Kbd, KeyValueList, Text } from 'fiui';
import styles from '../styles/app.module.css';

/** The help view: static reference for behaviour, privacy, defaults, and shortcuts. */
export function HelpScreen() {
  return (
    <div class={styles.help}>
      <div class={styles.helpInner}>
        <section class={styles.helpSection}>
          <Text variant="overline">what is imgcr.sh</Text>
          <p class={styles.paragraph}>
            A small tool for making images lighter. <Text tone="accent">compress</Text> re-encodes PNG and JPG files
            with sensible web defaults, with optional resizing. <Text tone="accent">strip exif</Text> removes metadata
            without re-encoding — pixels stay byte-identical.
          </p>
        </section>

        <section class={styles.helpSection}>
          <Text variant="overline">privacy</Text>
          <p class={styles.paragraph}>
            Everything runs locally in your browser. No uploads, no servers, no analytics on file contents. Close the
            tab and nothing persists.
          </p>
        </section>

        <KeyValueList
          title="defaults"
          entries={[
            { key: 'jpg quality', value: '82 · chroma 4:2:0' },
            { key: 'png', value: 'lossless optimize (zopfli)' },
            { key: 'resize filter', value: 'lanczos3' },
            { key: 'metadata', value: 'stripped unless kept' },
          ]}
        />

        <KeyValueList
          title="shortcuts"
          entries={[
            { key: 'open files', value: <Kbd>⌘O</Kbd> },
            { key: 'download all', value: <Kbd>⌘S</Kbd> },
            { key: 'clear queue', value: <Kbd>⌘⌫</Kbd> },
          ]}
        />

        <section class={styles.helpSection}>
          <Text variant="overline">faq</Text>
          <div class={styles.faqBlock}>
            <p class={styles.faqItem}>
              <Text variant="emphasis">Why is my PNG barely smaller?</Text>
              <br />
              <span class={styles.faqAnswer}>
                Screenshots and diagrams compress well; PNGs that are already optimized don't. Try converting photos to
                JPG instead.
              </span>
            </p>
            <p class={styles.faqItem}>
              <Text variant="emphasis">Is stripping metadata really lossless?</Text>
              <br />
              <span class={styles.faqAnswer}>
                Yes — metadata blocks are removed from the container; image data is copied through untouched.
              </span>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
