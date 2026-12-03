import type { HTMLAttributes } from 'react';
import { clsx } from 'clsx';

/** Balises autorisées : le sens du contenu (titre, paragraphe…) */
export const textElements = ['p', 'span', 'div', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const;
export type TextElement = (typeof textElements)[number];

/** Styles typographiques de la maquette : l'apparence du contenu */
export const textVariants = [
  'heading-xl',
  'heading-lg',
  'heading-md',
  'heading-sm',
  'body-lg',
  'body-md',
  'body-sm',
  'caption',
] as const;
export type TextVariant = (typeof textVariants)[number];

export const textTones = ['default', 'subtle', 'brand', 'success', 'warning', 'danger'] as const;
export type TextTone = (typeof textTones)[number];

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** Balise HTML rendue. Choisissez-la pour le SENS (ex. h2 pour un titre de section). */
  as?: TextElement;
  /** Style typographique. Choisissez-le pour l'APPARENCE, indépendamment de la balise. */
  variant?: TextVariant;
  /** Couleur du texte. */
  tone?: TextTone;
}

/**
 * Affiche du texte avec les styles typographiques du design system.
 *
 * TODO TP 1 — étape 4 : complétez ce composant (voir docs/tp1.md).
 * Les tests de text.test.tsx décrivent ce qui est attendu. Lancez : npm run test:watch
 */
export function Text({ as: Tag = 'p', className, ...props }: TextProps) {
  return <Tag className={clsx('ds-text', className)} {...props} />;
}
