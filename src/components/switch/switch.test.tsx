/**
 * Contrat du composant Switch.
 * Ces tests décrivent ce qui est attendu : ne les modifiez pas, faites-les passer !
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Switch } from './switch';

describe('Switch', () => {
  it('est annoncé comme un interrupteur, avec son libellé', () => {
    render(<Switch label="Recevoir un rappel" />);
    expect(screen.getByRole('switch', { name: 'Recevoir un rappel' })).toBeInTheDocument();
  });

  it('est éteint par défaut et bascule au clic', async () => {
    render(<Switch label="Rappel" />);
    const toggle = screen.getByRole('switch');
    expect(toggle).not.toBeChecked();
    await userEvent.click(toggle);
    expect(toggle).toBeChecked();
  });

  it('bascule aussi au clic sur le libellé', async () => {
    render(<Switch label="Rappel" />);
    await userEvent.click(screen.getByText('Rappel'));
    expect(screen.getByRole('switch')).toBeChecked();
  });

  it('bascule au clavier avec la touche Espace', async () => {
    render(<Switch label="Rappel" />);
    await userEvent.tab();
    expect(screen.getByRole('switch')).toHaveFocus();
    await userEvent.keyboard(' ');
    expect(screen.getByRole('switch')).toBeChecked();
  });

  it('appelle onCheckedChange avec le nouvel état', async () => {
    const onCheckedChange = vi.fn();
    render(<Switch label="Rappel" onCheckedChange={onCheckedChange} />);
    await userEvent.click(screen.getByRole('switch'));
    expect(onCheckedChange).toHaveBeenLastCalledWith(true);
    await userEvent.click(screen.getByRole('switch'));
    expect(onCheckedChange).toHaveBeenLastCalledWith(false);
  });

  it("respecte l'état imposé par le parent", () => {
    render(<Switch label="Rappel" checked onCheckedChange={() => {}} />);
    expect(screen.getByRole('switch')).toBeChecked();
  });

  it('se désactive', async () => {
    render(<Switch label="Rappel" disabled />);
    const toggle = screen.getByRole('switch');
    expect(toggle).toBeDisabled();
    await userEvent.click(toggle);
    expect(toggle).not.toBeChecked();
    expect(toggle.closest('.ds-switch')).toHaveClass('ds-switch--disabled');
  });

  it('transmet les attributs natifs et la classe', () => {
    render(<Switch label="Rappel" name="rappel" className="ma-classe" />);
    const toggle = screen.getByRole('switch');
    expect(toggle).toHaveAttribute('name', 'rappel');
    expect(toggle.closest('.ds-switch')).toHaveClass('ma-classe');
  });
});
