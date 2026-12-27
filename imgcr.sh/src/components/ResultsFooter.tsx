import type { ComponentChildren } from 'preact';
import { Button, Text } from 'fiui';
import styles from '../styles/app.module.css';

export interface ResultsFooterProps {
  /** Left-aligned queue summary (e.g. `3 files · 8.6 MB → 1.3 MB`). */
  summary: ComponentChildren;
}

/** Queue summary paired with the primary bulk-download action. */
export function ResultsFooter({ summary }: ResultsFooterProps) {
  return (
    <div class={styles.summaryRow}>
      <Text tone="faint">{summary}</Text>
      <Button variant="primary">download all (.zip)</Button>
    </div>
  );
}
