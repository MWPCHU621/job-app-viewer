import { it, expect } from 'vitest';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// tells React that this environment supports act().
global.IS_REACT_ACT_ENVIRONMENT = true;

it('renders without crashing', () => {
  const div = document.createElement('div');
  const root = createRoot(div);
  act(() => root.render(<App />));
  expect(div.textContent).toContain('Applicant List');
  act(() => root.unmount());
});
