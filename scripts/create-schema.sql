-- Create leads table
CREATE TABLE IF NOT EXISTS leads (
  id BIGINT PRIMARY KEY,
  empresa TEXT NOT NULL,
  cliente_nombre TEXT,
  telefono TEXT,
  email TEXT,
  tipo_servicio TEXT,
  mensaje TEXT,
  skills_must TEXT,
  skills_nice TEXT,
  responsabilidades TEXT,
  presupuesto TEXT,
  estado TEXT DEFAULT 'Nuevo Lead',
  intentos INT DEFAULT 1,
  feedback_comercial TEXT,
  historico_candidatos_rechazados JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create candidates table
CREATE TABLE IF NOT EXISTS candidates (
  id BIGSERIAL PRIMARY KEY,
  lead_id BIGINT REFERENCES leads(id) ON DELETE CASCADE,
  nombre TEXT NOT NULL,
  contacto TEXT NOT NULL,
  status_decision TEXT DEFAULT 'pendiente',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE candidates ENABLE ROW LEVEL SECURITY;

-- RLS Policies - authenticated users can access all data (admin panel)
CREATE POLICY "Authenticated users can view leads" ON leads
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can insert leads" ON leads
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update leads" ON leads
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete leads" ON leads
  FOR DELETE USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can view candidates" ON candidates
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can insert candidates" ON candidates
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can update candidates" ON candidates
  FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Authenticated users can delete candidates" ON candidates
  FOR DELETE USING (auth.role() = 'authenticated');

-- Indexes
CREATE INDEX IF NOT EXISTS idx_leads_estado ON leads(estado);
CREATE INDEX IF NOT EXISTS idx_candidates_lead_id ON candidates(lead_id);