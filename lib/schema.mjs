// Initial schema for the dedicated challenge database. The legacy guide is never written to.
export const schema = `
CREATE TABLE IF NOT EXISTS challenge_hotels (
  id uuid PRIMARY KEY,
  profile jsonb NOT NULL,
  invite_hash text NOT NULL,
  session_version integer NOT NULL DEFAULT 1,
  active boolean NOT NULL DEFAULT true,
  completed integer[] NOT NULL DEFAULT ARRAY[]::integer[],
  legacy_imported boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz,
  CONSTRAINT challenge_valid_tasks CHECK (
    completed <@ ARRAY[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38]::integer[]
  )
);
CREATE UNIQUE INDEX IF NOT EXISTS challenge_one_legacy_hotel ON challenge_hotels ((profile->>'legacy')) WHERE profile->>'legacy'='true';
`;
