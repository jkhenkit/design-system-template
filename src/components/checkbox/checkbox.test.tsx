/**
 * Contrat du composant Checkbox.
 * Ces tests décrivent ce qui est attendu : ne les modifiez pas, faites-les passer !
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Checkbox } from './checkbox';

describe('Checkbox', () => {
  it('affiche une vraie case à cocher avec son libellé', () => {
    render(<Checkbox label="J'accepte le règlement" />);
    expect(screen.getByRole('checkbox', { name: "J'accepte le règlement" })).toBeInTheDocument();
  });

  it('se coche et se décoche au clic sur le libellé', async () => {
    render(<Checkbox label="Rappel la veille" />);
    const box = screen.getByRole('checkbox');
    expect(box).not.toBeChecked();
    await userEvent.click(screen.getByText('Rappel la veille'));
    expect(box).toBeChecked();
    await userEvent.click(screen.getByText('Rappel la veille'));
    expect(box).not.toBeChecked();
  });

  it('se coche au clavier avec la touche Espace', async () => {
    render(<Checkbox label="Rappel la veille" />);
    await userEvent.tab();
    expect(screen.getByRole('checkbox')).toHaveFocus();
    await userEvent.keyboard(' ');
    expect(screen.getByRole('checkbox')).toBeChecked();
  });

  it('peut être contrôlée par le parent', async () => {
    const onChange = vi.fn();
    render(<Checkbox label="Rappel la veille" checked={false} onChange={onChange} />);
    await userEvent.click(screen.getByRole('checkbox'));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('checkbox')).not.toBeChecked();
  });

  it("décrit la case avec le texte d'aide", () => {
    render(<Checkbox label="Newsletter" hint="Un e-mail par mois, désinscription en un clic." />);
    expect(screen.getByRole('checkbox')).toHaveAccessibleDescription(
      'Un e-mail par mois, désinscription en un clic.',
    );
  });

  it('se désactive', async () => {
    render(<Checkbox label="Rappel la veille" disabled />);
    const box = screen.getByRole('checkbox');
    expect(box).toBeDisabled();
    await userEvent.click(screen.getByText('Rappel la veille'));
    expect(box).not.toBeChecked();
    expect(box.closest('.ds-checkbox')).toHaveClass('ds-checkbox--disabled');
  });

  it('reste une case à cocher et transmet les attributs natifs', () => {
    render(<Checkbox label="Rappel" name="rappel" value="oui" className="ma-classe" />);
    const box = screen.getByRole('checkbox');
    expect(box).toHaveAttribute('type', 'checkbox');
    expect(box).toHaveAttribute('name', 'rappel');
    expect(box).toHaveAttribute('value', 'oui');
    expect(box.closest('.ds-checkbox')).toHaveClass('ma-classe');
  });
});
