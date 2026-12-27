import { useState } from 'preact/hooks';
import { Badge, Column, DataTable, DropZone, Link, SegmentedControl, Select, Text, Toolbar } from 'fiui';
import { compressRows, type CompressRow } from '../data';
import { ResultsFooter } from '../components/ResultsFooter';
import styles from '../styles/app.module.css';

type ImageFormat = 'auto' | 'jpg' | 'png';
type MetadataMode = 'strip' | 'keep';

const columns: ReadonlyArray<Column<CompressRow>> = [
  { id: 'name', width: '1fr', render: (row) => row.name },
  {
    id: 'original',
    width: '110px',
    align: 'right',
    render: (row) => <Text tone="muted">{row.original}</Text>,
  },
  {
    id: 'output',
    width: '110px',
    align: 'right',
    render: (row) => (row.status === 'done' ? row.output : <Text tone="faint">{row.output}</Text>),
  },
  {
    id: 'savings',
    width: '80px',
    align: 'right',
    render: (row) =>
      row.status === 'done' ? <Badge variant="text">{row.savings}</Badge> : <Text tone="faint">{row.savings}</Text>,
  },
  {
    id: 'action',
    width: '110px',
    align: 'right',
    render: (row) => (row.status === 'done' ? <Link>download</Link> : null),
  },
];

/** The compress view: drop zone, encoding options, and the results queue. */
export function CompressScreen() {
  const [format, setFormat] = useState<ImageFormat>('auto');
  const [resize, setResize] = useState('1920');
  const [metadata, setMetadata] = useState<MetadataMode>('strip');

  return (
    <div class={styles.screen}>
      <div class={styles.dropArea}>
        <DropZone onFiles={() => {}} accept="image/png,image/jpeg" hint="png · jpg · up to 50 files" />
      </div>
      <Toolbar class={styles.controls}>
        <SegmentedControl
          label="format"
          value={format}
          onChange={setFormat}
          options={[
            { label: 'auto', value: 'auto' },
            { label: 'jpg', value: 'jpg' },
            { label: 'png', value: 'png' },
          ]}
        />
        <div class={styles.field}>
          resize
          <Select
            value={resize}
            onChange={setResize}
            options={[
              { label: '3840 px', value: '3840' },
              { label: '1920 px', value: '1920' },
              { label: '1280 px', value: '1280' },
              { label: '800 px', value: '800' },
              { label: 'original', value: 'original' },
            ]}
          />
        </div>
        <SegmentedControl
          class={styles.pushRight}
          label="metadata"
          value={metadata}
          onChange={setMetadata}
          options={[
            { label: 'strip', value: 'strip' },
            { label: 'keep', value: 'keep' },
          ]}
        />
      </Toolbar>
      <div class={styles.tableArea}>
        <DataTable columns={columns} rows={compressRows} rowKey={(row) => row.name} showHeader={false} />
        <ResultsFooter summary="3 files · 8.6 MB → 1.3 MB" />
      </div>
    </div>
  );
}
