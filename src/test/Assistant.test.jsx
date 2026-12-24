import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import Assistant from '../components/assistant/Assistant.jsx';
import { LanguageProvider } from '../i18n/LanguageContext.jsx';

beforeEach(() => {
  localStorage.clear();
  // jsdom does not implement scrolling the latest message into view.
  Element.prototype.scrollIntoView = vi.fn();
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(
    new Response('data: {"text":"Hello"}\n\ndata: [DONE]\n\n')
  ));
  render(
    <MemoryRouter>
      <LanguageProvider>
        <Assistant />
      </LanguageProvider>
    </MemoryRouter>
  );
  fireEvent.click(screen.getByRole('button', { name: 'Toggle AI assistant' }));
});

afterEach(() => {
  delete Element.prototype.scrollIntoView;
  vi.unstubAllGlobals();
});

it('lets the input method handle Enter while confirming a character', () => {
  const input = screen.getByRole('textbox');
  fireEvent.change(input, { target: { value: '南京' } });
  fireEvent.keyDown(input, { key: 'Enter', isComposing: true });
  fireEvent.keyDown(input, { key: 'Enter', isComposing: false, keyCode: 229 });
  expect(fetch).not.toHaveBeenCalled();
  expect(input).toHaveValue('南京');
});

it('sends on Enter and shows just one assistant cue before and after the reply', async () => {
  const input = screen.getByRole('textbox');
  fireEvent.change(input, { target: { value: '南京' } });
  fireEvent.keyDown(input, { key: 'Enter' });
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(screen.getByText('thinking…')).toBeVisible();
  expect(screen.getAllByText('jim.ai')).toHaveLength(1);
  await screen.findByText('Was this helpful?');
  expect(screen.getByRole('status')).toHaveTextContent('Hello');
  expect(screen.queryByText('thinking…')).not.toBeInTheDocument();
  expect(screen.getAllByText('jim.ai')).toHaveLength(1);
});
