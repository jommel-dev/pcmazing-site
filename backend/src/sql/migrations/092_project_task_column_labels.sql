CREATE TABLE IF NOT EXISTS pcmazing_project_task_column_labels (
  project_id BIGINT NOT NULL REFERENCES pcmazing_projects(id) ON DELETE CASCADE,
  column_key VARCHAR(30) NOT NULL,
  title VARCHAR(100) NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (project_id, column_key)
);
