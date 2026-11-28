-- Da incollare in Supabase > SQL Editor > Run

create table if not exists public.richieste (
  id         bigint generated always as identity primary key,
  creato_il  timestamptz not null default now(),
  nome       text not null check (char_length(nome) between 1 and 120),
  telefono   text check (char_length(telefono) <= 40),
  email      text check (char_length(email) <= 160),
  messaggio  text check (char_length(messaggio) <= 2000),
  gestita    boolean not null default false
);

-- Sicurezza: chi visita il sito può SOLO inviare una richiesta.
-- Nessuno dall'esterno può leggerle o modificarle: le vedi tu dal pannello Supabase.
alter table public.richieste enable row level security;

create policy "chiunque puo inviare una richiesta"
  on public.richieste
  for insert
  to anon
  with check (true);
