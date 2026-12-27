import type { TextareaHTMLAttributes } from 'preact';
import { forwardRef } from 'preact/compat';
import { cx } from '../../internal/cx';
import styles from './TextArea.module.css';

/** Native textarea attributes with fiUI's invalid state and class customization. */
export interface TextAreaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'class'> {
  invalid?: boolean;
  /** Class applied directly to the textarea, including size and resize overrides. */
  class?: string;
}

/** The ref targets the native textarea; read-only fields retain native focus, selection, and paste events. */
export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { invalid: isInvalid = false, class: className, rows = 4, ...rest },
  ref,
) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      class={cx(styles.textarea, isInvalid && styles.invalid, className)}
      aria-invalid={isInvalid || undefined}
      {...rest}
    />
  );
});
