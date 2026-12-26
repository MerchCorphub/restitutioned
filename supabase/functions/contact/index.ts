import { createHandler } from './handler.mjs';

const secretKeys = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') ?? '{}');

Deno.serve(createHandler({
  url: Deno.env.get('SUPABASE_URL') ?? '',
  key: secretKeys.default ?? '',
  // Optional: a second address allowed to use the form, for testing before launch.
  extraOrigin: Deno.env.get('CONTACT_TEST_ORIGIN') ?? '',
}));
