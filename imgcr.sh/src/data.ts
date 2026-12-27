/** Processing state of a queued compression job. */
export type CompressStatus = 'done' | 'pending';

/** One row in the compress queue. */
export interface CompressRow {
  name: string;
  original: string;
  output: string;
  savings: string;
  status: CompressStatus;
}

/** One row in the strip-metadata queue. */
export interface StripRow {
  name: string;
  found: string;
  removed: string;
  hasMetadata: boolean;
}

export const compressRows: ReadonlyArray<CompressRow> = [
  { name: 'hero-banner.png', original: '2.4 MB', output: '381 KB', savings: '−84%', status: 'done' },
  { name: 'team-photo.jpg', original: '5.1 MB', output: '912 KB', savings: '−82%', status: 'done' },
  { name: 'screenshot-04.png', original: '1.1 MB', output: '…', savings: '60%', status: 'pending' },
];

export const stripRows: ReadonlyArray<StripRow> = [
  { name: 'IMG_2041.jpg', found: 'exif · gps · xmp', removed: '14 KB', hasMetadata: true },
  { name: 'portrait-raw-export.jpg', found: 'exif · icc · iptc', removed: '31 KB', hasMetadata: true },
  { name: 'diagram-v3.png', found: 'no metadata found', removed: '—', hasMetadata: false },
];
