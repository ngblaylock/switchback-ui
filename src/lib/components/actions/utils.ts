import type { ClassValue } from 'svelte/elements';
import type { ButtonColor, ButtonSize, ButtonVariant } from '../../types/button.js';

export function buildButtonClasses(options: {
  className?: ClassValue;
  color: ButtonColor;
  iconOnly?: boolean;
  size: ButtonSize;
  variant: ButtonVariant;
}): ClassValue {
  const { className, color, iconOnly = false, size, variant } = options;

  return [
    'button',
    iconOnly ? 'button-icon' : undefined,
    color !== 'surface' ? `button-${color}` : undefined,
    variant !== 'solid' ? `button-${variant}` : undefined,
    size !== 'md' ? `button-${size}` : undefined,
    className
  ];
}
