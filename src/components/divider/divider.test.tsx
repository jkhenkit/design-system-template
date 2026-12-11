import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Divider } from './divider';

describe('Divider', () => {
  it('affiche un séparateur accessible (<hr>)', () => {
    render(<Divider />);
    const divider = screen.getByRole('separator');
    expect(divider.tagName).toBe('HR');
    expect(divider).toHaveClass('ds-divider', 'ds-divider--default');
  });

  it('applique la variante strong', () => {
    render(<Divider variant="strong" />);
    expect(screen.getByRole('separator')).toHaveClass('ds-divider--strong');
  });

  it("annonce l'orientation verticale aux technologies d'assistance", () => {
    render(<Divider orientation="vertical" />);
    const divider = screen.getByRole('separator');
    expect(divider).toHaveAttribute('aria-orientation', 'vertical');
    expect(divider).toHaveClass('ds-divider--vertical');
  });

  it('conserve les classes et attributs passés par le développeur', () => {
    render(<Divider className="ma-classe" data-testid="sep" />);
    const divider = screen.getByTestId('sep');
    expect(divider).toHaveClass('ds-divider', 'ma-classe');
  });
});
