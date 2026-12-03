/**
 * Contrat du composant Button.
 * Ces tests décrivent ce qui est attendu : ne les modifiez pas, faites-les passer !
 *   npm run test:watch   → relance les tests à chaque sauvegarde
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Button } from './button';

describe('Button', () => {
  it('affiche un vrai <button> avec son libellé', () => {
    render(<Button>Réserver</Button>);
    expect(screen.getByRole('button', { name: 'Réserver' })).toBeInTheDocument();
  });

  it('est de type "button" par défaut, pour ne jamais soumettre un formulaire par erreur', () => {
    render(<Button>Réserver</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('accepte type="submit" dans un formulaire', () => {
    render(<Button type="submit">Envoyer</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
  });

  it('applique par défaut la variante primary et la taille md', () => {
    render(<Button>Réserver</Button>);
    expect(screen.getByRole('button')).toHaveClass(
      'ds-button',
      'ds-button--primary',
      'ds-button--md',
    );
  });

  it.each(['secondary', 'tertiary', 'danger'] as const)('applique la variante %s', (variant) => {
    render(<Button variant={variant}>Réserver</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass(`ds-button--${variant}`);
    expect(button).not.toHaveClass('ds-button--primary');
  });

  it.each(['sm', 'lg'] as const)('applique la taille %s', (size) => {
    render(<Button size={size}>Réserver</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass(`ds-button--${size}`);
    expect(button).not.toHaveClass('ds-button--md');
  });

  it('prend toute la largeur avec fullWidth, sans transmettre la prop au DOM', () => {
    render(<Button fullWidth>Réserver</Button>);
    const button = screen.getByRole('button');
    expect(button).toHaveClass('ds-button--full');
    expect(button).not.toHaveAttribute('fullwidth');
  });

  it("n'a pas la classe pleine largeur par défaut", () => {
    render(<Button>Réserver</Button>);
    expect(screen.getByRole('button')).not.toHaveClass('ds-button--full');
  });

  it('conserve les classes et les attributs natifs passés par le développeur', () => {
    render(
      <Button className="ma-classe" aria-describedby="aide" data-testid="bouton">
        Réserver
      </Button>,
    );
    const button = screen.getByTestId('bouton');
    expect(button).toHaveClass('ds-button', 'ma-classe');
    expect(button).toHaveAttribute('aria-describedby', 'aide');
  });

  it('déclenche onClick au clic', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Réserver</Button>);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('ne déclenche pas onClick quand il est désactivé', async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Réserver
      </Button>,
    );
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });
});
