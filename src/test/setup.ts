// Ajoute les vérifications DOM aux tests : toBeInTheDocument(), toHaveClass(), toBeDisabled()…
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(() => {
  cleanup();
});
