import type { ComponentPropsWithRef, ReactNode } from 'react';
import { clsx } from 'clsx';

export interface SwitchProps extends Omit<
  ComponentPropsWithRef<'input'>,
  'type' | 'role' | 'size'
> {
  /** Libellé : il dit ce que l'interrupteur active (« Recevoir un rappel »). */
  label: ReactNode;
  /** Appelée avec le nouvel état à chaque bascule. */
  onCheckedChange?: (checked: boolean) => void;
}

/**
 * Interrupteur : active ou désactive une option, avec un effet immédiat.
 *
 * TODO TP 2 — étape 3 : complétez ce composant (voir docs/tp2.md).
 * Indice : une case à cocher native avec role="switch" gère déjà le clavier et les formulaires.
 */
export function Switch({ className }: SwitchProps) {
  return (
    <label className={clsx('ds-switch', className)}>
      <input type="checkbox" className="ds-switch__input" />
    </label>
  );
}
