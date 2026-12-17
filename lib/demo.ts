/** The demo request: one set of rules for the form and the server. */
export const INTERESTS = ['Design', 'Studio', 'Design and Studio', 'A product that is coming soon'] as const;
export const DEMO_EMAIL = 'demo@modetrix.com';
const MAX = { name: 100, email: 200, company: 150, message: 2000 } as const;

export type DemoRequest = { name: string; email: string; company: string; interest: string; message: string };
export type DemoErrors = Partial<Record<keyof DemoRequest, string>>;

export function checkDemo(input: unknown): { data: DemoRequest; errors: DemoErrors } {
  const o = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>;
  // Postgres text cannot hold a NUL character
  const s = (k: string) => (typeof o[k] === 'string' ? (o[k] as string).replace(/\0/g, '').trim() : '');
  const data = { name: s('name'), email: s('email'), company: s('company'), interest: s('interest'), message: s('message') };
  const errors: DemoErrors = {};
  if (!data.name) errors.name = 'Enter your name.';
  if (!data.email) errors.email = 'Enter your work email.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) errors.email = 'Enter an email like name@company.com.';
  if (!data.company) errors.company = 'Enter your company or brand.';
  if (!(INTERESTS as readonly string[]).includes(data.interest)) errors.interest = 'Choose what you would like to see.';
  for (const k of Object.keys(MAX) as (keyof typeof MAX)[]) if (data[k].length > MAX[k]) errors[k] = `Keep this under ${MAX[k]} characters.`;
  return { data, errors };
}
