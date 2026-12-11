import type { ComponentPropsWithRef } from 'react';
import { clsx } from 'clsx';

export const buttonVariants = ['primary', 'secondary', 'tertiary', 'danger'] as const;
export type ButtonVariant = (typeof buttonVariants)[number];

export const buttonSizes = ['sm', 'md', 'lg'] as const;
export type ButtonSize = (typeof buttonSizes)[number];

export interface ButtonProps extends ComponentPropsWithRef<'button'> {
  /** Style visuel : primary (action principale), secondary, tertiary (discret) ou danger. */
  variant?: ButtonVariant;
  /** Taille : sm (32 px de haut), md (40 px) ou lg (48 px). */
  size?: ButtonSize;
  /** Le bouton occupe toute la largeur de son conteneur. */
  fullWidth?: boolean;
}

/**
 * Déclenche une action.
 *
 * TODO TP 1 — étape 4 : complétez ce composant (voir docs/tp1.md).
 * Les tests de button.test.tsx décrivent ce qui est attendu. Lancez : npm run test:watch
 */
export function Button({ className, ...props }: ButtonProps) {
  return <button className={clsx('ds-button', className)} {...props} />;
}
