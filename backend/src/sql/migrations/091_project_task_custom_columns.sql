CREATE TABLE IF NOT EXISTS pcmazing_project_task_columns (
  id BIGSERIAL PRIMARY KEY,
  project_id BIGINT NOT NULL REFERENCES pcmazing_projects(id) ON DELETE CASCADE,
  title VARCHAR(100) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_pcmazing_project_task_columns_project
  ON pcmazing_project_task_columns (project_id, sort_order, id);

ALTER TABLE pcmazing_project_tasks
  DROP CONSTRAINT IF EXISTS pcmazing_project_tasks_status_check;

ALTER TABLE pcmazing_project_tasks
  ADD CONSTRAINT pcmazing_project_tasks_status_check
  CHECK (
    status IN ('backlog', 'todo', 'in_progress', 'in_review', 'testing', 'done')
    OR status ~ '^custom_[1-9][0-9]*$'
  );
