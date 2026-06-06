# SPEC 02 — Login

## Objetivo

Completar la pantalla de login con campos de email y contraseña. Validación estática contra credenciales hardcoded.

## Credenciales

```
admin@gtc.com / admin123
```

## Archivos

- `src/routes/public/LoginView.tsx` (reescrito)

## Comportamiento

- Layout split 50/50 desktop, stack mobile
- **Panel izquierdo** (decorativo):
  - Fondo gradiente violeta
  - `hero.png` centrado
  - Headline "Reclutamiento IT especializado"
  - 3 bullets de valor
- **Panel derecho** (formulario):
  - Card blanca con:
    - Logo (favicon SVG inline)
    - Título "Panel de Administración"
    - Subtítulo "Accede para gestionar el pipeline comercial"
    - Input `Email` (type=email)
    - Input `Contraseña` (type=password)
    - Botón "Iniciar sesión" (Button primary, fullWidth, lg)
    - Texto hint: "Acceso demo: admin@gtc.com / admin123"
- Estado de error inline (rojo) si credenciales no coinciden
- Estado de loading en el botón (deshabilitado con texto "Verificando…")

## Lógica (intacta, solo se agregan los 2 inputs y la validación)

```ts
const handleLogin = (e) => {
  e.preventDefault();
  if (email === 'admin@gtc.com' && password === 'admin123') {
    localStorage.setItem('admin_session', 'active');
    navigate('/dashboard');
  } else {
    setError('Credenciales inválidas. Intenta nuevamente.');
  }
};
```

## Verificación

- `npm run build` limpio
- Login correcto navega a `/dashboard`
- Login incorrecto muestra error inline sin navegar
- ProtectedRoute sigue funcionando (no se toca)
