import type { ComponentPropsWithRef } from 'react';
import { clsx } from 'clsx';

export interface TextFieldProps extends Omit<ComponentPropsWithRef<'input'>, 'size'> {
  /** Libellé visible, toujours obligatoire : un placeholder ne remplace jamais un libellé. */
  label: string;
  /** Aide affichée sous le champ, reliée au champ par aria-describedby. */
  hint?: string;
  /** Message d'erreur. S'il est présent, le champ passe en état invalide. */
  error?: string;
}

/**
 * Champ de saisie sur une ligne, avec son libellé, son aide et son message d'erreur.
 *
 * TODO TP 2 — étape 2 : complétez ce composant (voir docs/tp2.md).
 * Les tests de text-field.test.tsx décrivent ce qui est attendu. Lancez : npm run test:watch
 */
export function TextField({ className }: TextFieldProps) {
  return (
    <div className={clsx('ds-text-field', className)}>
      <input className="ds-text-field__input" />
    </div>
  );
}
