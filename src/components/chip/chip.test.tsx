/**
 * Contrat du composant Chip.
 * Ces tests décrivent ce qui est attendu : ne les modifiez pas, faites-les passer !
 */
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Chip, chipStatuses } from './chip';

describe('Chip', () => {
  it('affiche un <span> au statut neutral par défaut', () => {
    render(<Chip>Gratuit</Chip>);
    const chip = screen.getByText('Gratuit');
    expect(chip.tagName).toBe('SPAN');
    expect(chip).toHaveClass('ds-chip', 'ds-chip--neutral');
  });

  it.each(chipStatuses)('applique le statut %s', (status) => {
    render(<Chip status={status}>Statut</Chip>);
    expect(screen.getByText('Statut')).toHaveClass(`ds-chip--${status}`);
  });

  it('ne transmet pas status au DOM', () => {
    render(<Chip status="danger">Complet</Chip>);
    expect(screen.getByText('Complet')).not.toHaveAttribute('status');
  });

  it('conserve les classes et les attributs natifs passés par le développeur', () => {
    render(
      <Chip className="ma-classe" title="Il reste 3 places">
        Dernières places
      </Chip>,
    );
    const chip = screen.getByText('Dernières places');
    expect(chip).toHaveClass('ds-chip', 'ma-classe');
    expect(chip).toHaveAttribute('title', 'Il reste 3 places');
  });
});
