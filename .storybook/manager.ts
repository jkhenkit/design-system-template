import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

// Personnalisez l'interface de Storybook aux couleurs de votre design system.
addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Agora DS',
    colorPrimary: '#7C47EB',
    colorSecondary: '#7C47EB',
    fontBase: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  }),
});
