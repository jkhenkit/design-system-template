import type { ComponentPropsWithRef } from 'react';
import { clsx } from 'clsx';

/* Les valeurs possibles sont déclarées une seule fois et réutilisées
   par le type TypeScript, les stories et les tests. */
export const dividerVariants = ['default', 'strong'] as const;
export type DividerVariant = (typeof dividerVariants)[number];

export const dividerOrientations = ['horizontal', 'vertical'] as const;
export type DividerOrientation = (typeof dividerOrientations)[number];

export interface DividerProps extends ComponentPropsWithRef<'hr'> {
  /** Intensité visuelle du séparateur. */
  variant?: DividerVariant;
  /** Sens du séparateur. En vertical, placez-le dans un conteneur flex. */
  orientation?: DividerOrientation;
}

/**
 * Sépare visuellement et sémantiquement deux groupes de contenu.
 *
 * Composant d'exemple : il montre la structure attendue pour tous les composants
 * (props typées, classes CSS du design system, attributs natifs transmis).
 */
export function Divider({
  variant = 'default',
  orientation = 'horizontal',
  className,
  ...props
}: DividerProps) {
  return (
    <hr
      // <hr> a déjà le rôle « separator » : on précise seulement l'orientation verticale.
      aria-orientation={orientation === 'vertical' ? 'vertical' : undefined}
      className={clsx(
        'ds-divider',
        `ds-divider--${variant}`,
        orientation === 'vertical' && 'ds-divider--vertical',
        className,
      )}
      {...props}
    />
  );
}
