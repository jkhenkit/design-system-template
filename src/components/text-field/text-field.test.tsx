/**
 * Contrat du composant TextField.
 * Ces tests décrivent ce qui est attendu : ne les modifiez pas, faites-les passer !
 *   npm run test:watch   → relance les tests à chaque sauvegarde
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TextField } from './text-field';

describe('TextField', () => {
  it('relie le libellé au champ', () => {
    render(<TextField label="E-mail" />);
    expect(screen.getByLabelText('E-mail')).toBeInstanceOf(HTMLInputElement);
  });

  it("utilise l'id fourni, ou en génère un différent pour chaque champ", () => {
    render(
      <>
        <TextField label="Nom" id="nom" />
        <TextField label="Prénom" />
        <TextField label="Ville" />
      </>,
    );
    expect(screen.getByLabelText('Nom')).toHaveAttribute('id', 'nom');
    const prenom = screen.getByLabelText('Prénom').id;
    const ville = screen.getByLabelText('Ville').id;
    expect(prenom).not.toBe('');
    expect(prenom).not.toBe(ville);
  });

  it("décrit le champ avec le texte d'aide", () => {
    render(<TextField label="E-mail" hint="Nous n'envoyons qu'un rappel." />);
    expect(screen.getByLabelText('E-mail')).toHaveAccessibleDescription(
      "Nous n'envoyons qu'un rappel.",
    );
  });

  it("signale l'erreur au lecteur d'écran et visuellement", () => {
    render(<TextField label="E-mail" error="Saisissez une adresse e-mail valide." />);
    const input = screen.getByLabelText('E-mail');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Saisissez une adresse e-mail valide.');
    expect(input.closest('.ds-text-field')).toHaveClass('ds-text-field--invalid');
  });

  it("annonce l'aide puis l'erreur quand il y a les deux", () => {
    render(
      <TextField label="E-mail" hint="Exemple : nom@exemple.fr" error="Adresse incomplète." />,
    );
    expect(screen.getByLabelText('E-mail')).toHaveAccessibleDescription(
      'Exemple : nom@exemple.fr Adresse incomplète.',
    );
  });

  it("n'est pas invalide sans message d'erreur", () => {
    render(<TextField label="E-mail" />);
    const input = screen.getByLabelText('E-mail');
    expect(input).not.toHaveAttribute('aria-invalid');
    expect(input.closest('.ds-text-field')).not.toHaveClass('ds-text-field--invalid');
  });

  it("marque le champ obligatoire sans ajouter l'astérisque à son nom accessible", () => {
    render(<TextField label="Nom" required />);
    expect(screen.getByRole('textbox', { name: 'Nom' })).toBeRequired();
  });

  it('transmet les attributs natifs au champ et la classe au conteneur', () => {
    render(
      <TextField
        label="E-mail"
        type="email"
        name="email"
        placeholder="nom@exemple.fr"
        className="ma-classe"
      />,
    );
    const input = screen.getByLabelText('E-mail');
    expect(input).toHaveAttribute('type', 'email');
    expect(input).toHaveAttribute('name', 'email');
    expect(input).toHaveAttribute('placeholder', 'nom@exemple.fr');
    expect(input).not.toHaveClass('ma-classe');
    expect(input.closest('.ds-text-field')).toHaveClass('ma-classe');
  });

  it('se désactive', () => {
    render(<TextField label="E-mail" disabled />);
    const input = screen.getByLabelText('E-mail');
    expect(input).toBeDisabled();
    expect(input.closest('.ds-text-field')).toHaveClass('ds-text-field--disabled');
  });

  it('transmet la saisie au parent', async () => {
    const onChange = vi.fn();
    render(<TextField label="Nom" onChange={onChange} />);
    await userEvent.type(screen.getByLabelText('Nom'), 'Ada');
    expect(onChange).toHaveBeenCalledTimes(3);
    expect(screen.getByLabelText('Nom')).toHaveValue('Ada');
  });
});
