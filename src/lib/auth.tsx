import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { insforge, type UserProfile, type UserWithProfile } from './insforge';

interface AuthContextType {
  user: UserWithProfile | null;
  profile: UserProfile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ error?: string }>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

async function fetchProfile(userId: string): Promise<UserProfile | null> {
  const { data, error } = await insforge.database
    .from('user_profiles')
    .select(`
      *,
      department:departments(*),
      company:companies(*)
    `)
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Error fetching profile:', error);
    return null;
  }
  return data;
}

function mapUser(user: { id: string; email: string; createdAt: string } | null) {
  if (!user) return null;
  return {
    id: user.id,
    email: user.email,
    created_at: user.createdAt,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserWithProfile | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = async () => {
    if (!user?.user?.id) return;
    const profileData = await fetchProfile(user.user.id);
    setProfile(profileData);
    setUser(prev => prev ? { ...prev, profile: profileData } : null);
  };

  const refreshAuth = async () => {
    const { data } = await insforge.auth.getCurrentUser();
    if (data.user) {
      const profileData = await fetchProfile(data.user.id);
      const mappedUser = mapUser(data.user);
      if (mappedUser) {
        setUser({ user: mappedUser, profile: profileData });
        setProfile(profileData);
      }
    } else {
      setUser(null);
      setProfile(null);
    }
  };

  useEffect(() => {
    let mounted = true;

    const initAuth = async () => {
      const { data } = await insforge.auth.getCurrentUser();
      if (data.user && mounted) {
        const profileData = await fetchProfile(data.user.id);
        const mappedUser = mapUser(data.user);
        if (mappedUser) {
          setUser({ user: mappedUser, profile: profileData });
          setProfile(profileData);
        }
      }
      if (mounted) setLoading(false);
    };
    initAuth();

    const handleTokenChange = () => {
      if (mounted) refreshAuth();
    };

    const httpClient = insforge.getHttpClient();
    const tokenManager = (httpClient as any).tokenManager;
    if (tokenManager) {
      tokenManager.onTokenChange = handleTokenChange;
    }

    return () => {
      mounted = false;
      if (tokenManager) {
        tokenManager.onTokenChange = null;
      }
    };
  }, []);

  const login = async (email: string, password: string) => {
    const { data, error } = await insforge.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };
    if (data?.user) {
      const profileData = await fetchProfile(data.user.id);
      const mappedUser = mapUser(data.user);
      if (mappedUser) {
        setUser({ user: mappedUser, profile: profileData });
        setProfile(profileData);
      }
    }
    return {};
  };

  const logout = async () => {
    await insforge.auth.signOut();
    setUser(null);
    setProfile(null);
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, login, logout, refreshProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}

export function useProfile() {
  const { profile } = useAuth();
  return profile;
}

export function useDepartment() {
  const { profile } = useAuth();
  return profile?.department || null;
}

export function useCompany() {
  const { profile } = useAuth();
  return profile?.company || null;
}

export function useUserRole() {
  const { profile } = useAuth();
  return profile?.role || 'member';
}