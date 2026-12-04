import type { ComponentPropsWithRef, ReactNode } from 'react';
import { clsx } from 'clsx';

export interface CheckboxProps extends Omit<ComponentPropsWithRef<'input'>, 'type' | 'size'> {
  /** Libellé, cliquable : il coche ou décoche la case. */
  label: ReactNode;
  /** Précision affichée sous le libellé, reliée à la case par aria-describedby. */
  hint?: string;
}

/**
 * Case à cocher : un choix oui ou non, pris en compte à l'envoi du formulaire.
 *
 * TODO TP 2 — étape 3 : complétez ce composant (voir docs/tp2.md).
 */
export function Checkbox({ className }: CheckboxProps) {
  return (
    <div className={clsx('ds-checkbox', className)}>
      <input type="checkbox" className="ds-checkbox__input" />
    </div>
  );
}
