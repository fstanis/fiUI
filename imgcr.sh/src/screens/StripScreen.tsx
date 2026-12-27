import { useState } from 'preact/hooks';
import { Badge, Column, DataTable, DropZone, Link, SegmentedControl, Text, Toolbar } from 'fiui';
import { stripRows, type StripRow } from '../data';
import { ResultsFooter } from '../components/ResultsFooter';
import styles from '../styles/app.module.css';

type RemoveMode = 'all' | 'sensitive';

const columns: ReadonlyArray<Column<StripRow>> = [
  { id: 'name', header: 'file', width: '1fr', render: (row) => row.name },
  {
    id: 'found',
    header: 'found',
    width: '220px',
    render: (row) => <Text tone={row.hasMetadata ? 'muted' : 'disabled'}>{row.found}</Text>,
  },
  {
    id: 'removed',
    header: 'removed',
    width: '110px',
    align: 'right',
    render: (row) =>
      row.hasMetadata ? <Badge variant="text">{row.removed}</Badge> : <Text tone="disabled">{row.removed}</Text>,
  },
  {
    id: 'action',
    width: '110px',
    align: 'right',
    render: (row) => (row.hasMetadata ? <Link>download</Link> : null),
  },
];

/** The strip-exif view: drop zone, removal scope, and the metadata report. */
export function StripScreen() {
  const [mode, setMode] = useState<RemoveMode>('all');

  return (
    <div class={styles.screen}>
      <div class={styles.dropArea}>
        <DropZone
          onFiles={() => {}}
          accept="image/png,image/jpeg"
          prompt="Drop images to strip metadata, or"
          hint="lossless — pixels are never touched"
        />
      </div>
      <Toolbar class={styles.controls}>
        <SegmentedControl
          label="remove"
          value={mode}
          onChange={setMode}
          options={[
            { label: 'all metadata', value: 'all' },
            { label: 'sensitive only', value: 'sensitive' },
          ]}
        />
        <Text class={styles.pushRight} variant="caption" tone="faint">
          sensitive = gps, serial numbers, owner name, comments
        </Text>
      </Toolbar>
      <div class={styles.tableArea}>
        <DataTable columns={columns} rows={stripRows} rowKey={(row) => row.name} />
        <ResultsFooter summary="3 files · 45 KB of metadata removed" />
      </div>
    </div>
  );
}
