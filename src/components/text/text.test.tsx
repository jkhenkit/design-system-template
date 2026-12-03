/**
 * Contrat du composant Text.
 * Ces tests décrivent ce qui est attendu : ne les modifiez pas, faites-les passer !
 */
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Text, textTones, textVariants } from './text';

describe('Text', () => {
  it('affiche un paragraphe au style body-md et au ton default par défaut', () => {
    render(<Text>Bonjour</Text>);
    const text = screen.getByText('Bonjour');
    expect(text.tagName).toBe('P');
    expect(text).toHaveClass('ds-text', 'ds-text--body-md', 'ds-text--tone-default');
  });

  it('rend la balise demandée avec « as »', () => {
    render(<Text as="h1">Agenda</Text>);
    expect(screen.getByRole('heading', { level: 1, name: 'Agenda' })).toBeInTheDocument();
  });

  it('sépare la balise (sens) du style (apparence)', () => {
    render(
      <Text as="h2" variant="heading-xl">
        Titre de section
      </Text>,
    );
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading).toHaveClass('ds-text--heading-xl');
    expect(heading).not.toHaveClass('ds-text--body-md');
  });

  it.each(textVariants)('applique le style %s', (variant) => {
    render(<Text variant={variant}>Texte</Text>);
    expect(screen.getByText('Texte')).toHaveClass(`ds-text--${variant}`);
  });

  it.each(textTones)('applique le ton %s', (tone) => {
    render(<Text tone={tone}>Texte</Text>);
    expect(screen.getByText('Texte')).toHaveClass(`ds-text--tone-${tone}`);
  });

  it('ne transmet pas variant et tone au DOM', () => {
    render(
      <Text variant="caption" tone="subtle">
        Texte
      </Text>,
    );
    const text = screen.getByText('Texte');
    expect(text).not.toHaveAttribute('variant');
    expect(text).not.toHaveAttribute('tone');
  });

  it('conserve les classes et les attributs natifs passés par le développeur', () => {
    render(
      <Text className="ma-classe" id="intro">
        Texte
      </Text>,
    );
    const text = screen.getByText('Texte');
    expect(text).toHaveClass('ds-text', 'ma-classe');
    expect(text).toHaveAttribute('id', 'intro');
  });
});
