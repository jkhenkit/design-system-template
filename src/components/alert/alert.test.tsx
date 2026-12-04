/**
 * Contrat du composant Alert.
 * Ces tests décrivent ce qui est attendu : ne les modifiez pas, faites-les passer !
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Alert } from './alert';

describe('Alert', () => {
  it('affiche le titre et le message', () => {
    render(<Alert title="Inscription confirmée">Vous recevrez un rappel la veille.</Alert>);
    expect(screen.getByText('Inscription confirmée')).toBeInTheDocument();
    expect(screen.getByText('Vous recevrez un rappel la veille.')).toBeInTheDocument();
  });

  it('est une information annoncée poliment par défaut (role="status")', () => {
    render(<Alert>Les inscriptions ferment vendredi.</Alert>);
    expect(screen.getByRole('status')).toHaveClass('ds-alert', 'ds-alert--info');
  });

  it('annonce aussi un succès poliment', () => {
    render(<Alert status="success">Inscription confirmée.</Alert>);
    expect(screen.getByRole('status')).toHaveClass('ds-alert--success');
  });

  it.each(['warning', 'danger'] as const)(
    'interrompt le lecteur d\'écran pour le statut %s (role="alert")',
    (status) => {
      render(<Alert status={status}>Attention</Alert>);
      const alert = screen.getByRole('alert');
      expect(alert).toHaveClass(`ds-alert--${status}`);
      expect(alert).not.toHaveClass('ds-alert--info');
    },
  );

  it("n'affiche pas de bouton Fermer par défaut", () => {
    render(<Alert>Message</Alert>);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('affiche un bouton « Fermer » qui appelle onClose', async () => {
    const onClose = vi.fn();
    render(<Alert onClose={onClose}>Message</Alert>);
    await userEvent.click(screen.getByRole('button', { name: 'Fermer' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('ne soumet jamais un formulaire avec son bouton Fermer', () => {
    render(<Alert onClose={() => {}}>Message</Alert>);
    expect(screen.getByRole('button', { name: 'Fermer' })).toHaveAttribute('type', 'button');
  });

  it('conserve la classe et les attributs natifs', () => {
    render(
      <Alert className="ma-classe" id="retour" data-testid="alerte">
        Message
      </Alert>,
    );
    const alert = screen.getByTestId('alerte');
    expect(alert).toHaveClass('ds-alert', 'ma-classe');
    expect(alert).toHaveAttribute('id', 'retour');
  });
});
