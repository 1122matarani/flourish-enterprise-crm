
CREATE TABLE IF NOT EXISTS app_state (
  id INTEGER PRIMARY KEY DEFAULT 1,
  db JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO app_state (id, db)
VALUES (1, '{
  "users":[{"role":"super","email":"admin@flourishdigital.in","pass":"123456","name":"Super Admin","status":"Active","color":"#281668","photo":""}],
  "branches":[], "employees":[], "clients":[], "packages":[], "tasks":[], "workCalendar":[],
  "attendance":[], "leaves":[], "payroll":[], "invoices":[], "expenses":[], "leads":[],
  "notificationsEx":[], "clientCredentials":[], "employeeDocs":[], "rules":[], "trash":[], "auditLogs":[]
}'::jsonb)
ON CONFLICT (id) DO NOTHING;
