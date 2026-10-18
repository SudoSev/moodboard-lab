import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { App } from './App';

const writeText = vi.fn().mockResolvedValue(undefined);
Object.defineProperty(navigator, 'clipboard', {
  configurable: true,
  value: { writeText },
});

HTMLDialogElement.prototype.showModal = function () {
  this.open = true;
};
HTMLDialogElement.prototype.close = function () {
  this.open = false;
  this.dispatchEvent(new Event('close'));
};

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

test('remixing updates the palette and share URL, and reset clears the shift', () => {
  cleanup();
  window.history.replaceState(null, '', '/?p=trust&s=1');
  render(<App />);
  fireEvent.click(screen.getAllByRole('button', { name: /open .* palette/i })[0]);

  const dialog = screen.getByRole('dialog');
  const colors = () =>
    within(dialog)
      .getAllByText(/^#[0-9a-f]{6}$/i)
      .map((node) => node.textContent);
  const originalColors = colors();
  fireEvent.change(within(dialog).getByRole('slider', { name: 'Cooler / warmer' }), {
    target: { value: '0.5' },
  });

  expect(new URLSearchParams(window.location.search).get('w')).toBe('0.5');
  expect(within(dialog).getByText('Warmer +0.5')).toBeTruthy();
  expect(colors()).not.toEqual(originalColors);

  fireEvent.click(within(dialog).getByRole('button', { name: 'Reset' }));
  expect(new URLSearchParams(window.location.search).has('w')).toBe(false);
  expect(within(dialog).getAllByText('Balanced 0')).toHaveLength(3);
});

test('a shared remix URL restores its slider values and selected palette', () => {
  cleanup();
  window.history.replaceState(null, '', '/?p=royal&s=42&w=-0.3&b=0.7&l=1&c=2');
  render(<App />);

  const dialog = screen.getByRole('dialog');
  expect(within(dialog).getByRole('heading', { level: 2 })).toBeTruthy();
  expect(
    within(dialog).getByRole('slider', { name: 'Cooler / warmer' }).getAttribute('value'),
  ).toBe('-0.3');
  expect(
    within(dialog).getByRole('slider', { name: 'Softer / bolder' }).getAttribute('value'),
  ).toBe('0.7');
  expect(
    within(dialog).getByRole('slider', { name: 'Darker / lighter' }).getAttribute('value'),
  ).toBe('1');
});

test('clicking a detail swatch code copies its color', async () => {
  cleanup();
  writeText.mockClear();
  window.history.replaceState(null, '', '/?p=trust&s=1');
  render(<App />);
  fireEvent.click(screen.getAllByRole('button', { name: /open .* palette/i })[0]);

  const dialog = screen.getByRole('dialog');
  const copyCode = within(dialog).getByRole('button', { name: /Copy Primary color #[0-9a-f]{6}/i });
  const hex = copyCode.textContent;
  fireEvent.click(copyCode);

  await waitFor(() => expect(writeText).toHaveBeenCalledWith(hex));
  expect(dialog.querySelector('.copy-toast-dialog')?.textContent).toBe(
    `${hex} copied to clipboard.`,
  );
  expect(document.querySelector('.copy-toast:not(.copy-toast-dialog)')).toBeNull();
});
