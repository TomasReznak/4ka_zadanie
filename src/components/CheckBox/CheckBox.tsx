import React, { useId } from 'react';
import checkboxIcon from '../../assets/checkbox.svg';
import styles from './CheckBox.module.css';

export interface CheckBoxProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  required?: boolean;
  error?: boolean;
  helperText?: string;
  title?: string;
  id?: string;
  name?: string;
  className?: string;
}

export const CheckBox: React.FC<CheckBoxProps> = ({
  label,
  checked,
  onChange,
  disabled = false,
  required = false,
  error = false,
  helperText,
  title,
  id: providedId,
  name,
  className,
}) => {
  const generatedId = useId();
  const id = providedId || generatedId;
  const helperTextId = helperText ? `${id}-helper` : undefined;

  const handleChange = () => {
    if (!disabled) {
      onChange(!checked);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      handleChange();
    }
  };

  const checkboxClasses = [
    styles.checkbox,
    checked && styles.checked,
    disabled && styles.disabled,
    error && styles.error,
  ]
    .filter(Boolean)
    .join(' ');

  const labelClasses = [
    styles.labelText,
    disabled && styles.disabled,
    error && styles.error,
    required && styles.required,
  ]
    .filter(Boolean)
    .join(' ');

  const helperTextClasses = [
    styles.helperText,
    disabled && styles.disabled,
    error && styles.error,
  ]
    .filter(Boolean)
    .join(' ');

  const titleClasses = [
    styles.title,
    disabled && styles.disabled,
    error && styles.error,
    required && styles.required,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={`${styles.container} ${className || ''}`.trim()}>
      {/* Title - appears above everything */}
      {title && <div className={titleClasses}>{title}</div>}

      {/* Checkbox Row */}
      <div className={styles.checkboxRow}>
        {/* Hidden native input for accessibility and form integration */}
        <input
          type="checkbox"
          id={id}
          name={name}
          checked={checked}
          onChange={handleChange}
          disabled={disabled}
          required={required}
          className={styles.hiddenInput}
          aria-describedby={helperTextId}
          title={title}
        />

        <div className={styles.wrapper}>
          <div
            className={checkboxClasses}
            onClick={handleChange}
            onKeyDown={handleKeyDown}
            tabIndex={disabled ? -1 : 0}
            role="checkbox"
            aria-checked={checked}
            aria-disabled={disabled}
            aria-invalid={error}
            aria-describedby={helperTextId}
          >
            {checked && (
              <img
                src={checkboxIcon}
                alt="Checked"
                className={styles.checkmark}
                draggable={false}
              />
            )}
          </div>
        </div>

        <div>
          <label htmlFor={id} className={labelClasses}>
            {label}
          </label>
        </div>
      </div>

      {/* Helper text - appears below checkbox row */}
      {helperText && (
        <div id={helperTextId} className={helperTextClasses}>
          {helperText}
        </div>
      )}
    </div>
  );
};

export default CheckBox;
