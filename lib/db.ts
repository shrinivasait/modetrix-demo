import postgres from 'postgres';
import type { DemoRequest } from './demo';

let sql: ReturnType<typeof postgres> | undefined;
let ready: Promise<unknown> | undefined;

/** Saves one request. Throws when no database is connected or it cannot be reached. */
export async function saveDemo(d: DemoRequest) {
  const env = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!env) throw new Error('DATABASE_URL is not set');
  const url = new URL(env);
  // the driver would send this libpq-only option to the server, which can refuse it
  url.searchParams.delete('channel_binding');
  // prepare: false because hosted Postgres sits behind a connection pooler
  sql ??= postgres(url.href, { max: 1, prepare: false, idle_timeout: 20, connect_timeout: 10, onnotice: () => {} });
  ready ??= sql`
    create table if not exists demo_requests (
      id bigint generated always as identity primary key,
      created_at timestamptz not null default now(),
      name text not null,
      email text not null,
      company text not null,
      interest text not null,
      message text not null default ''
    )`.catch((e) => { ready = undefined; throw e; });
  await ready;
  await sql`insert into demo_requests ${sql(d, 'name', 'email', 'company', 'interest', 'message')}`;
}
