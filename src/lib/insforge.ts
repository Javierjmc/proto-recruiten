import { createClient, InsForgeClient, type UserSchema } from '@insforge/sdk';

const PROJECT_URL = 'https://a34mb9dc.us-east.insforge.app';
const ANON_KEY = import.meta.env.VITE_INSFORGE_ANON_KEY;

export const insforge: InsForgeClient = createClient({
  baseUrl: PROJECT_URL,
  anonKey: ANON_KEY,
});

export type Company = {
  id: string;
  name: string;
  slug: string;
  created_at: string;
  updated_at: string;
};

export type Department = {
  id: string;
  company_id: string;
  name: string;
  slug: string;
  description: string | null;
  created_at: string;
  updated_at: string;
};

export type UserProfile = {
  id: string;
  company_id: string;
  department_id: string | null;
  full_name: string | null;
  avatar_url: string | null;
  role: string;
  created_at: string;
  updated_at: string;
  department?: Department;
  company?: Company;
};

export type UserWithProfile = {
  user: {
    id: string;
    email: string;
    created_at: string;
  };
  profile: UserProfile | null;
};

export type { UserSchema };