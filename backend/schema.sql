CREATE TABLE IF NOT EXISTS recruitment_positions (
  slug text PRIMARY KEY,
  name text NOT NULL,
  department text NOT NULL,
  kind text NOT NULL CHECK (kind IN ('staff', 'interest', 'partnership')),
  description text NOT NULL,
  responsibilities jsonb NOT NULL,
  questions jsonb NOT NULL,
  availability text NOT NULL DEFAULT 'Closed' CHECK (availability IN ('Open', 'Paused', 'Closed'))
);

CREATE TABLE IF NOT EXISTS recruitment_applications (
  reference text PRIMARY KEY,
  position_slug text NOT NULL REFERENCES recruitment_positions(slug),
  application_type text NOT NULL,
  discord_username text NOT NULL,
  roblox_username text NOT NULL,
  questions jsonb NOT NULL,
  answers jsonb NOT NULL,
  status text NOT NULL DEFAULT 'Submitted' CHECK (status IN ('Submitted', 'Under Review', 'Shortlisted', 'Interview / Discussion', 'Accepted', 'Rejected', 'Withdrawn')),
  submitted_at timestamptz NOT NULL DEFAULT now(),
  archived boolean NOT NULL DEFAULT false
);

CREATE TABLE IF NOT EXISTS partnership_details (
  application_reference text PRIMARY KEY REFERENCES recruitment_applications(reference),
  community_name text NOT NULL,
  community_link text NOT NULL,
  representative_role text NOT NULL,
  community_size text NOT NULL,
  community_focus text NOT NULL,
  partnership_reason text NOT NULL,
  mutual_benefits text NOT NULL,
  additional_information text NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS application_notes (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  application_reference text NOT NULL REFERENCES recruitment_applications(reference),
  author_id text NOT NULL,
  note text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS application_status_history (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  application_reference text NOT NULL REFERENCES recruitment_applications(reference),
  previous_status text,
  next_status text NOT NULL,
  changed_by text,
  changed_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS recruitment_application_position_idx ON recruitment_applications(position_slug);
CREATE INDEX IF NOT EXISTS recruitment_application_status_idx ON recruitment_applications(status);
CREATE INDEX IF NOT EXISTS application_notes_reference_idx ON application_notes(application_reference);
CREATE INDEX IF NOT EXISTS status_history_reference_idx ON application_status_history(application_reference);
