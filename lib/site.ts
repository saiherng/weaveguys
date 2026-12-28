// Everything about the studio that you are likely to change. Null means "not set up yet",
// and the site says so instead of pretending.
export const site = {
  name: 'Weaveguys',
  /** The live address, without a trailing slash. Used for search and sharing tags. */
  url: 'https://saiherng.tech/weaveguys',
  email: null as string | null,
  /** Address that accepts the inquiry form as a JSON POST and emails it to you. */
  formEndpoint: null as string | null,
  /** Both values are safe to publish. See ACCOUNTS.md. */
  supabaseUrl: null as string | null, // 'https://….supabase.co'
  supabaseKey: null as string | null, // 'sb_publishable_…'
};

export const accountsOpen = Boolean(site.supabaseUrl && site.supabaseKey);
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
