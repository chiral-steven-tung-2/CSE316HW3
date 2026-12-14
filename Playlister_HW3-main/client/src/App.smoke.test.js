import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import App from './App';
import api from './api';
import { GlobalStoreContext, useGlobalStore } from './store';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

test('the migrated client renders its playlist screen and loads the API', async () => {
  const load = vi.spyOn(api, 'getPlaylistPairs').mockResolvedValue({
    status: 200, data: { success: true, idNamePairs: [] },
  });
  function AppWrapper() {
    const store = useGlobalStore();
    return <GlobalStoreContext.Provider value={store}><App /></GlobalStoreContext.Provider>;
  }
  render(<AppWrapper />);
  expect(await screen.findByText('Your Lists')).toBeTruthy();
  await waitFor(() => expect(load).toHaveBeenCalled());
});
