import { useState, type FormEvent } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert, Button, Checkbox, Switch, Text, TextField } from '../index';

/**
 * Un pattern : le formulaire d'inscription d'Agora, composé uniquement
 * avec les composants du design system.
 */
function FormulaireInscription() {
  const [envoye, setEnvoye] = useState(false);
  const [erreur, setErreur] = useState<string>();

  function envoyer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get('email') ?? '');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setErreur('Saisissez une adresse e-mail complète, par exemple nom@exemple.fr.');
      setEnvoye(false);
      return;
    }
    setErreur(undefined);
    setEnvoye(true);
  }

  return (
    <form
      onSubmit={envoyer}
      noValidate
      style={{ display: 'grid', gap: '1.25rem', maxInlineSize: '28rem' }}
    >
      <Text as="h2" variant="heading-md">
        S’inscrire à l’atelier Figma
      </Text>
      <TextField label="Nom" name="nom" autoComplete="name" required />
      <TextField
        label="Adresse e-mail"
        name="email"
        type="email"
        autoComplete="email"
        required
        hint="Nous vous envoyons seulement la confirmation et un rappel."
        error={erreur}
      />
      <Checkbox label="J’accepte le règlement de l’événement" name="reglement" required />
      <Switch label="Recevoir un rappel la veille" name="rappel" defaultChecked />
      <Button type="submit">Confirmer mon inscription</Button>
      {envoye && (
        <Alert status="success" title="Inscription confirmée">
          Vous recevrez un e-mail de confirmation dans quelques minutes.
        </Alert>
      )}
    </form>
  );
}

const meta = {
  title: 'Patterns/Formulaire d’inscription',
  component: FormulaireInscription,
} satisfies Meta<typeof FormulaireInscription>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Le formulaire vide. */
export const Default: Story = {};

// TODO TP 2 — étape 5 : écrivez deux stories avec une fonction play.
//  - AdresseIncomplete : saisir « ada@ », envoyer, vérifier que le champ est invalide ;
//  - InscriptionReussie : remplir le formulaire, cocher le règlement, envoyer,
//    vérifier que la confirmation (role="status") s'affiche.
// Outils : import { expect, userEvent, within } from 'storybook/test';
