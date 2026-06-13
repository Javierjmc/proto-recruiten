import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import { useAuth } from '@/lib/auth';
import heroImg from '@/assets/hero.png';

export default function LoginView() {
  const navigate = useNavigate();
  const { login, loading: authLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(email, password);
    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    navigate('/dashboard');
  };

  return (
    <div className="flex min-h-screen bg-[var(--color-bg)]">
      <aside className="relative hidden flex-1 flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1a0b2e] via-[#3d1275] to-[#7e14ff] p-12 text-white lg:flex">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#aa3bff]/30 blur-3xl" />
        <div className="absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-[#7e14ff]/40 blur-3xl" />

        <div className="relative z-10 flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white/80">
          <span className="inline-block h-2 w-2 rounded-full bg-white" />
          GTC · Recruiting Platform
        </div>

        <div className="relative z-10 flex flex-col items-center gap-8 text-center">
          <img
            src={heroImg}
            alt="GTC recruiting platform"
            className="h-48 w-48 drop-shadow-2xl"
          />
          <h1 className="text-3xl font-bold leading-tight">
            Reclutamiento IT <br /> especializado
          </h1>
          <ul className="space-y-2 text-left text-sm text-white/85">
            <li className="flex items-start gap-2">
              <span className="mt-0.5 text-[#ede6ff]">✓</span>
              Pipeline comercial unificado de leads y vacantes
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5 text-[#ede6ff]">✓</span>
              Calificación estructurada y banco de talento reutilizable
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5 text-[#ede6ff]">✓</span>
              Trazabilidad de cada proceso hasta la contratación
            </li>
          </ul>
        </div>

        <p className="relative z-10 text-xs text-white/60">
          © {new Date().getFullYear()} GTC · Global Talent Connections
        </p>
      </aside>

      <main className="flex flex-1 items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <img src={heroImg} alt="GTC" className="h-10 w-10" />
            <span className="text-sm font-bold uppercase tracking-widest text-[var(--color-primary)]">
              GTC Recruiting
            </span>
          </div>

          <Card className="p-8">
            <header className="mb-6">
              <h2 className="text-2xl font-bold text-[var(--color-text)]">
                Panel de Administración
              </h2>
              <p className="mt-1 text-sm text-[var(--color-muted)]">
                Accede para gestionar el pipeline comercial.
              </p>
            </header>

            <form onSubmit={handleLogin} className="space-y-4">
              <Input
                label="Correo electrónico"
                type="email"
                name="email"
                placeholder="tu@empresa.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />

              <Input
                label="Contraseña"
                type="password"
                name="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />

              {error && (
                <div className="rounded-lg border border-[var(--color-danger)] bg-[var(--color-danger-soft)] px-3 py-2 text-xs font-semibold text-[var(--color-danger)]">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                disabled={loading || authLoading}
              >
                {loading || authLoading ? 'Verificando…' : 'Iniciar sesión'}
              </Button>

              <div className="mt-6 p-4 rounded-lg bg-[var(--color-muted)] text-xs space-y-2">
                <p className="font-semibold text-[var(--color-text)]">Credenciales de prueba:</p>
                <div className="space-y-1 font-mono text-[var(--color-muted)]">
                  <p>admin@proto-recruiten.local / admin123 (Admin - Ventas)</p>
                  <p>rrhh@proto-recruiten.local / rrhh123 (Manager - RRHH)</p>
                  <p>contabilidad@proto-recruiten.local / contabilidad123 (Member - Contabilidad)</p>
                  <p>marketing@proto-recruiten.local / marketing123 (Member - Marketing)</p>
                  <p>calidad@proto-recruiten.local / calidad123 (Member - Calidad)</p>
                </div>
              </div>
            </form>
          </Card>
        </div>
      </main>
    </div>
  );
}