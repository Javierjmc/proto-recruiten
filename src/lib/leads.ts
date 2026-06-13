import { insforge } from './insforge';

export type Lead = {
  id: number;
  empresa: string;
  cliente_nombre: string | null;
  telefono: string | null;
  email: string | null;
  tipo_servicio: string | null;
  mensaje: string | null;
  skills_must: string | null;
  skills_nice: string | null;
  responsabilidades: string | null;
  presupuesto: string | null;
  estado: string;
  intentos: number;
  feedback_comercial: string | null;
  historico_candidatos_rechazados: any | null;
  candidatos?: any[];
  created_at: string;
  updated_at: string;
};

export type Candidate = {
  id: number;
  lead_id: number;
  nombre: string;
  contacto: string;
  status_decision: string;
  created_at: string;
  updated_at: string;
};

export async function fetchLeads(): Promise<Lead[]> {
  const { data, error } = await insforge.database
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching leads:', error);
    return [];
  }
  return data || [];
}

export async function fetchLeadById(id: number): Promise<Lead | null> {
  const { data, error } = await insforge.database
    .from('leads')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching lead:', error);
    return null;
  }
  return data;
}

export async function createLead(lead: Partial<Omit<Lead, 'id' | 'created_at' | 'updated_at'>>): Promise<Lead | null> {
  const { data, error } = await insforge.database
    .from('leads')
    .insert([lead])
    .select()
    .single();

  if (error) {
    console.error('Error creating lead:', error);
    return null;
  }
  return data;
}

export async function updateLead(id: number, updates: Partial<Lead> & { candidatos?: any[] }): Promise<Lead | null> {
  const { data, error } = await insforge.database
    .from('leads')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating lead:', error);
    return null;
  }
  return data;
}

export async function deleteLead(id: number): Promise<boolean> {
  const { error } = await insforge.database
    .from('leads')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting lead:', error);
    return false;
  }
  return true;
}

export async function fetchCandidatesByLeadId(leadId: number): Promise<Candidate[]> {
  const { data, error } = await insforge.database
    .from('candidates')
    .select('*')
    .eq('lead_id', leadId)
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error fetching candidates:', error);
    return [];
  }
  return data || [];
}

export async function createCandidate(candidate: Omit<Candidate, 'id' | 'created_at' | 'updated_at'>): Promise<Candidate | null> {
  const { data, error } = await insforge.database
    .from('candidates')
    .insert([candidate])
    .select()
    .single();

  if (error) {
    console.error('Error creating candidate:', error);
    return null;
  }
  return data;
}

export async function updateCandidate(id: number, updates: Partial<Candidate>): Promise<Candidate | null> {
  const { data, error } = await insforge.database
    .from('candidates')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error('Error updating candidate:', error);
    return null;
  }
  return data;
}

export async function deleteCandidate(id: number): Promise<boolean> {
  const { error } = await insforge.database
    .from('candidates')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting candidate:', error);
    return false;
  }
  return true;
}

export async function deleteCandidatesByLeadId(leadId: number): Promise<boolean> {
  const { error } = await insforge.database
    .from('candidates')
    .delete()
    .eq('lead_id', leadId);

  if (error) {
    console.error('Error deleting candidates:', error);
    return false;
  }
  return true;
}

export async function upsertCandidates(leadId: number, candidates: Omit<Candidate, 'id' | 'lead_id' | 'created_at' | 'updated_at'>[]): Promise<boolean> {
  await deleteCandidatesByLeadId(leadId);
  
  if (candidates.length === 0) return true;

  const candidatesWithLeadId = candidates.map(c => ({ ...c, lead_id: leadId }));
  
  const { error } = await insforge.database
    .from('candidates')
    .insert(candidatesWithLeadId);

  if (error) {
    console.error('Error upserting candidates:', error);
    return false;
  }
  return true;
}