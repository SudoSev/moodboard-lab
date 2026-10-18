import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { App } from './App';

test('shows all moods and loads a matching palette grid', () => {
  window.history.replaceState(null, '', '/');
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /pick a feeling/i })).toBeTruthy();
  expect(
    screen.getAllByRole('button', {
      name: /^(Trust|Loyal|Calm|Warmth|Cozy|Energy|Excited|Speedy|Bold|Playful|Fresh|Creative|Luxury|Royal|Modern|Futuristic)$/,
    }),
  ).toHaveLength(16);
  expect(screen.getAllByRole('button', { name: /open .* palette/i })).toHaveLength(12);
  fireEvent.click(screen.getByRole('button', { name: 'Calm' }));
  expect(screen.getByText('12 palettes for')).toBeTruthy();
  expect(screen.getAllByRole('button', { name: /open .* palette/i })).toHaveLength(12);
  expect(new URLSearchParams(window.location.search).get('p')).toBe('calm');
});
