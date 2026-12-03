/**
 * Règles CSS du design system.
 * La plus importante : pas de valeur en dur dans les composants, seulement des tokens.
 * @type {import('stylelint').Config}
 */
const TOKEN_MESSAGE =
  'Valeur en dur interdite dans un composant : utilisez un token, ex. var(--ds-spacing-100)';

export default {
  extends: ['stylelint-config-standard'],
  ignoreFiles: ['src/styles/tokens.css', 'dist/**', 'storybook-static/**'],
  rules: {
    // Convention de nommage : ds-bloc__element--modificateur (BEM préfixé)
    'selector-class-pattern': [
      '^ds-[a-z0-9]+(-[a-z0-9]+)*(__[a-z0-9]+(-[a-z0-9]+)*)?(--[a-z0-9]+(-[a-z0-9]+)*)?$',
      { message: 'Nommez vos classes ds-bloc__element--modificateur (ex. ds-button--primary)' },
    ],

    // Couleurs : uniquement via les tokens
    'color-no-hex': [true, { message: TOKEN_MESSAGE }],
    'color-named': ['never', { message: TOKEN_MESSAGE }],
    'function-disallowed-list': [
      ['rgb', 'rgba', 'hsl', 'hsla', 'hwb', 'lab', 'lch', 'oklab', 'oklch'],
      { message: TOKEN_MESSAGE },
    ],

    // Tailles, espacements, typo, rayons : uniquement via les tokens
    'declaration-property-unit-disallowed-list': [
      {
        '/^(margin|padding|gap|row-gap|column-gap|inset|top|right|bottom|left)/': [
          'px',
          'rem',
          'em',
        ],
        '/^(font-size|line-height|letter-spacing|border-radius)/': ['px', 'rem', 'em'],
        '/^(width|height|min-width|min-height|max-width|max-height)$/': ['px', 'rem', 'em'],
        '/^(inline-size|block-size|min-inline-size|min-block-size|max-inline-size|max-block-size)$/':
          ['px', 'rem', 'em'],
      },
      { message: TOKEN_MESSAGE },
    ],
  },
};
