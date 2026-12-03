/**
 * Page « Fondations » : documentation générée à partir des tokens.
 * Elle se met à jour toute seule après chaque « npm run tokens ».
 */
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties, ReactNode } from 'react';
import tokens from './tokens.json';

interface DocToken {
  name: string;
  path: string[];
  type: string;
  value: unknown;
  reference: string | null;
  description: string | null;
}

const all = tokens.light as DocToken[];
const byPrefix = (prefix: string) => all.filter((token) => token.path.join('.').startsWith(prefix));

const styles = {
  grid: {
    display: 'grid',
    gap: '0.75rem',
    gridTemplateColumns: 'repeat(auto-fill, minmax(15rem, 1fr))',
  },
  card: {
    display: 'flex',
    gap: '0.75rem',
    alignItems: 'center',
    padding: '0.5rem',
    borderRadius: '0.5rem',
    border: '1px solid var(--ds-color-border-default)',
    background: 'var(--ds-color-background-default)',
    color: 'var(--ds-color-text-default)',
  },
  swatch: {
    flexShrink: 0,
    width: '3rem',
    height: '3rem',
    borderRadius: '0.5rem',
    border: '1px solid var(--ds-color-border-default)',
  },
  code: { fontFamily: 'var(--ds-font-family-mono)', fontSize: '0.75rem' },
  muted: { color: 'var(--ds-color-text-subtle)', fontSize: '0.75rem' },
  section: { fontFamily: 'var(--ds-font-family-base)', color: 'var(--ds-color-text-default)' },
} satisfies Record<string, CSSProperties>;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section style={{ ...styles.section, marginBlockEnd: '2rem' }}>
      <h2 style={{ fontSize: '1.25rem', marginBlock: '0 0.75rem' }}>{title}</h2>
      {children}
    </section>
  );
}

function ColorList({ prefix }: { prefix: string }) {
  return (
    <div style={styles.grid}>
      {byPrefix(prefix).map((token) => (
        <div key={token.name} style={styles.card}>
          <div style={{ ...styles.swatch, background: `var(${token.name})` }} />
          <div>
            <div style={styles.code}>{token.name}</div>
            <div style={styles.muted}>{token.reference ?? String(token.value)}</div>
            {token.description && <div style={styles.muted}>{token.description}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}

const meta = {
  title: 'Fondations/Tokens',
  parameters: { layout: 'padded', a11y: { test: 'off' } },
  tags: ['!autodocs'],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** Couleurs par usage : elles changent avec le thème (essayez le thème sombre). */
export const CouleursSemantiques: Story = {
  name: 'Couleurs sémantiques',
  render: () => (
    <>
      <Section title="Fonds">
        <ColorList prefix="color.background" />
      </Section>
      <Section title="Textes">
        <ColorList prefix="color.text" />
      </Section>
      <Section title="Bordures">
        <ColorList prefix="color.border" />
      </Section>
    </>
  ),
};

/** Palette brute : les « primitives ». Ne les utilisez pas directement dans les composants. */
export const Palette: Story = {
  render: () => {
    const families = ['neutral', 'violet', 'coral', 'green', 'amber', 'red', 'blue'];
    return (
      <>
        {families.map((family) => (
          <Section key={family} title={family}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {byPrefix(`color.${family}.`).map((token) => (
                <div key={token.name} style={{ width: '5.5rem' }}>
                  <div
                    style={{ ...styles.swatch, width: '100%', background: `var(${token.name})` }}
                  />
                  <div style={styles.code}>{token.path.at(-1)}</div>
                  <div style={styles.muted}>{String(token.value)}</div>
                </div>
              ))}
            </div>
          </Section>
        ))}
      </>
    );
  },
};

/** Échelles typographiques. */
export const Typographie: Story = {
  render: () => (
    <>
      <Section title="Tailles (font-size)">
        {byPrefix('font.size').map((token) => (
          <div key={token.name} style={{ display: 'flex', gap: '1rem', alignItems: 'baseline' }}>
            <code style={{ ...styles.code, width: '12rem' }}>{token.name}</code>
            <span style={{ fontSize: `var(${token.name})` }}>Agora, l'agenda du campus</span>
          </div>
        ))}
      </Section>
      <Section title="Graisses (font-weight)">
        {byPrefix('font.weight').map((token) => (
          <div key={token.name} style={{ display: 'flex', gap: '1rem' }}>
            <code style={{ ...styles.code, width: '14rem' }}>{token.name}</code>
            <span style={{ fontWeight: `var(${token.name})` as CSSProperties['fontWeight'] }}>
              Agora, l'agenda du campus
            </span>
          </div>
        ))}
      </Section>
    </>
  ),
};

/** Espacements et arrondis. */
export const EspacementsEtArrondis: Story = {
  name: 'Espacements et arrondis',
  render: () => (
    <>
      <Section title="Espacements (spacing)">
        {byPrefix('spacing').map((token) => (
          <div
            key={token.name}
            style={{
              display: 'flex',
              gap: '1rem',
              alignItems: 'center',
              marginBlockEnd: '0.25rem',
            }}
          >
            <code style={{ ...styles.code, width: '12rem' }}>{token.name}</code>
            <div
              style={{
                width: `var(${token.name})`,
                height: '1rem',
                background: 'var(--ds-color-background-brand)',
              }}
            />
            <span style={styles.muted}>{String(token.value)}</span>
          </div>
        ))}
      </Section>
      <Section title="Arrondis (radius)">
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {byPrefix('radius').map((token) => (
            <div key={token.name} style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: '4rem',
                  height: '4rem',
                  borderRadius: `var(${token.name})`,
                  background: 'var(--ds-color-background-brand-subtle)',
                  border: '2px solid var(--ds-color-border-brand)',
                }}
              />
              <code style={styles.code}>{token.path.at(-1)}</code>
            </div>
          ))}
        </div>
      </Section>
    </>
  ),
};
