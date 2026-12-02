import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
  TITANIUM_URL: {
    schema: (input) => {
      if (!input) throw new Error('TITANIUM_URL is required');

      const url = new URL(input);
      if (url.protocol !== 'http:' && url.protocol !== 'https:') {
        throw new Error('TITANIUM_URL must be an HTTP or HTTPS URL');
      }

      return input;
    }
  },
  DATABASE_URL: { static: true }
});
