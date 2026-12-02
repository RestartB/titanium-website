import { query } from '$app/server';
import { TITANIUM_URL } from '$app/env/private';

import type { botStats } from '#lib/interfaces/stats.ts';

export const getStats = query(async () => {
  try {
    const statsRequeset = await fetch(`${TITANIUM_URL}/stats`);
    if (!statsRequeset.ok) {
      return { success: false };
    }

    return { success: true, stats: (await statsRequeset.json()) as botStats };
  } catch {
    return { success: false };
  }
});
