import { query } from '$app/server';
import { TITANIUM_URL } from '$app/env/private';

import { historicPingAvg } from '#lib/server/db/schema.ts';
import { db } from '#lib/server/db/index.ts';

import type { botStatus } from '#lib/interfaces/status.ts';

export const getStatus = query(async () => {
  try {
    const statsRequeset = await fetch(`${TITANIUM_URL}/status`);
    if (!statsRequeset.ok) {
      return { connected: false } as botStatus;
    }

    return (await statsRequeset.json()) as botStatus;
  } catch {
    return { connected: false } as botStatus;
  }
});

export const getHistoricPing = query(async () => {
  const pings = await db.select().from(historicPingAvg);
  return pings;
});
