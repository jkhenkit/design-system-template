import type { ComponentPropsWithRef } from 'react';
import { clsx } from 'clsx';

export const chipStatuses = ['neutral', 'info', 'success', 'warning', 'danger'] as const;
export type ChipStatus = (typeof chipStatuses)[number];

export interface ChipProps extends ComponentPropsWithRef<'span'> {
  /**
   * Statut affiché. La couleur ne doit jamais être la seule information :
   * le texte du chip doit dire la même chose (ex. « Complet »).
   */
  status?: ChipStatus;
}

/**
 * Petite étiquette qui donne un statut ou une catégorie (ex. « Complet », « Gratuit »).
 *
 * TODO TP 1 — étape 4 : complétez ce composant (voir docs/tp1.md).
 * Les tests de chip.test.tsx décrivent ce qui est attendu. Lancez : npm run test:watch
 */
export function Chip({ className, ...props }: ChipProps) {
  return <span className={clsx('ds-chip', className)} {...props} />;
}
