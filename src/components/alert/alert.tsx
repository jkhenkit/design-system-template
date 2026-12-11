import type { ComponentPropsWithRef, ReactNode } from 'react';
import { clsx } from 'clsx';

export const alertStatuses = ['info', 'success', 'warning', 'danger'] as const;
export type AlertStatus = (typeof alertStatuses)[number];

export interface AlertProps extends Omit<ComponentPropsWithRef<'div'>, 'title'> {
  /**
   * Nature du message. info et success sont annoncés poliment (role="status") ;
   * warning et danger interrompent le lecteur d'écran (role="alert").
   */
  status?: AlertStatus;
  /** Titre court qui dit l'essentiel : la couleur ne doit pas porter seule le sens. */
  title?: ReactNode;
  /** Si elle est fournie, un bouton « Fermer » s'affiche et l'appelle. */
  onClose?: () => void;
}

/**
 * Message de retour : confirmation, information, avertissement ou erreur.
 *
 * TODO TP 2 — étape 4 : complétez ce composant (voir docs/tp2.md).
 */
export function Alert({ className, children }: AlertProps) {
  return <div className={clsx('ds-alert', className)}>{children}</div>;
}
