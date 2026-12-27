import type { Meta, StoryObj } from '@storybook/preact';
import { useRef, useState } from 'preact/hooks';
import { Button } from '../Button';
import { TextArea } from './TextArea';
import styles from './TextArea.stories.module.css';

const multilineText = [
  'Notes for the next release',
  '',
  '- Keep typing, selection, and composition native.',
  '- Try café, naïve, Čćžšđ, Ελληνικά, and Кириллица.',
  '- Select and copy any part of these notes.',
  '',
  ...Array.from({ length: 12 }, (_, index) => `Line ${index + 1}: longer text scrolls inside the field.`),
].join('\n');

const meta: Meta<typeof TextArea> = {
  title: 'Components/TextArea',
  component: TextArea,
  args: { placeholder: 'Write a few notes…', 'aria-label': 'Notes' },
  argTypes: {
    invalid: { control: 'boolean' },
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
  },
  decorators: [
    (Story) => (
      <div class={styles.panel}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof TextArea>;

/** Empty multiline input using the native placeholder. */
export const Placeholder: Story = {};
/** Supplied multiline content without internal component state. */
export const WithValue: Story = { args: { value: 'First line\nSecond line' } };
/** Invalid input with a linked explanation. */
export const Invalid: Story = {
  args: { value: 'Incomplete notes', invalid: true, 'aria-describedby': 'notes-error' },
  render: (args) => (
    <>
      <TextArea {...args} />
      <span id="notes-error">Include the release number.</span>
    </>
  ),
};
/** Disabled input uses the browser's native disabled behavior. */
export const Disabled: Story = { args: { value: multilineText, disabled: true } };
/** Long content retains native scrolling and wrapping. */
export const LongMultiline: Story = { args: { value: multilineText, rows: 8 } };
/** A class fixes the height and disables user resizing. */
export const Constrained: Story = { args: { value: multilineText, class: styles.constrained } };
/** A class fills the parent height and removes the border. */
export const FullHeight: Story = {
  render: (args) => (
    <div class={styles.editor}>
      <TextArea {...args} value={multilineText} class={styles.fullHeight} />
    </div>
  ),
};

function ControlledDemo() {
  const [value, setValue] = useState(
    'Edit the middle of this line without losing the cursor.\nTry multiline input or an IME.',
  );
  return (
    <>
      <label for="editable-notes">Editable notes</label>
      <TextArea id="editable-notes" value={value} onInput={(event) => setValue(event.currentTarget.value)} />
      <output>{value.length} characters</output>
    </>
  );
}

function ReadOnlyDemo() {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [pastedText, setPastedText] = useState('');
  return (
    <>
      <label for="readonly-notes">Read-only notes</label>
      <TextArea
        id="readonly-notes"
        ref={textareaRef}
        readOnly
        value={multilineText}
        aria-describedby="readonly-help"
        onPaste={(event) => setPastedText(event.clipboardData?.getData('text/plain') ?? '')}
      />
      <span id="readonly-help">
        Select and copy text, or paste to report clipboard text without changing the value.
      </span>
      <div class={styles.actions}>
        <Button onClick={() => textareaRef.current?.focus()}>Focus</Button>
        <Button
          variant="secondary"
          onClick={() => {
            textareaRef.current?.focus();
            textareaRef.current?.select();
          }}
        >
          Select all
        </Button>
      </div>
      <output aria-live="polite">Last pasted text: {pastedText || 'none'}</output>
    </>
  );
}

/** Local controlled state exercises native editing and cursor preservation. */
export const Controlled: Story = { render: () => <ControlledDemo /> };
/** Native paste events and a DOM ref remain available in read-only mode. */
export const ReadOnly: Story = { render: () => <ReadOnlyDemo /> };
