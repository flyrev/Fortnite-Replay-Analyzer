import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import axios from 'axios';
import App from './App';

jest.mock('axios', () => ({
  get: jest.fn(),
  post: jest.fn()
}));

it('renders without crashing', async () => {
  const div = document.createElement('div');
  const root = createRoot(div);

  await act(async () => {
    root.render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );
  });

  await act(async () => {
    root.unmount();
  });
});

it('loads and displays a replay when opened from a direct link', async () => {
  const guid = '12345678-1234-1234-1234-123456789abc';
  axios.get.mockResolvedValueOnce({
    data: { game: { winningDisplayNames: ['Replay winner'] } }
  });
  const container = document.createElement('div');
  const root = createRoot(container);

  try {
    await act(async () => {
      root.render(
        <MemoryRouter initialEntries={[`/view/${guid}`]}>
          <App />
        </MemoryRouter>
      );
    });

    expect(axios.get).toHaveBeenCalledWith(`/replay/${guid}`);
    expect(container.textContent).toContain('Replay winner');
  } finally {
    await act(async () => {
      root.unmount();
    });
  }
});
