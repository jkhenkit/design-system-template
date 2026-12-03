import { withThemeByDataAttribute } from '@storybook/addon-themes';
import type { Preview } from '@storybook/react-vite';
import '../src/styles/index.css';

const preview: Preview = {
  // Génère une page de documentation pour chaque composant
  tags: ['autodocs'],
  parameters: {
    controls: { expanded: true },
    // Contrôle d'accessibilité (axe) sur chaque story : onglet « Accessibility »
    a11y: { test: 'todo' },
    options: {
      storySort: { order: ['Introduction', 'Fondations', 'Composants'] },
    },
  },
  decorators: [
    // Bouton « thème » dans la barre d'outils : ajoute data-theme sur <html>
    withThemeByDataAttribute({
      themes: { Clair: 'light', Sombre: 'dark' },
      defaultTheme: 'Clair',
      attributeName: 'data-theme',
    }),
  ],
};

export default preview;
