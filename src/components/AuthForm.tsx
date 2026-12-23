import { useState, type FormEvent } from 'react'

interface AuthFormProps {
  onSignIn: (email: string, password: string) => Promise<string | null>
  onSignUp: (
    email: string,
    password: string,
  ) => Promise<{ error: string | null; needsConfirmation: boolean }>
}

function AuthForm({ onSignIn, onSignUp }: AuthFormProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  const isSignIn = mode === 'signin'

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setMessage(null)

    if (isSignIn) {
      const error = await onSignIn(email, password)
      if (error) setMessage(error)
    } else {
      const { error, needsConfirmation } = await onSignUp(email, password)
      if (error) {
        setMessage(error)
      } else if (needsConfirmation) {
        setMessage('Account created. Check your email to confirm it, then sign in.')
      }
    }

    setBusy(false)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-900 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-xl bg-slate-800 p-6 shadow-xl"
      >
        <h1 className="text-2xl font-bold text-white">TaskBoard</h1>
        <p className="mb-6 mt-1 text-sm text-slate-400">
          {isSignIn ? 'Sign in to see your board.' : 'Create an account to get started.'}
        </p>

        <label htmlFor="email" className="mb-1 block text-sm text-slate-300">
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mb-4 w-full rounded-lg bg-slate-900 px-3 py-2 text-white outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <label htmlFor="password" className="mb-1 block text-sm text-slate-300">
          Password
        </label>
        <input
          id="password"
          type="password"
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mb-4 w-full rounded-lg bg-slate-900 px-3 py-2 text-white outline-none focus:ring-2 focus:ring-indigo-500"
        />

        {message && <p className="mb-4 text-sm text-amber-300">{message}</p>}

        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-lg bg-indigo-600 py-2 font-medium text-white hover:bg-indigo-500 disabled:opacity-60"
        >
          {busy ? 'Please wait...' : isSignIn ? 'Sign in' : 'Create account'}
        </button>

        <button
          type="button"
          onClick={() => {
            setMode(isSignIn ? 'signup' : 'signin')
            setMessage(null)
          }}
          className="mt-4 w-full text-center text-sm text-slate-400 hover:text-white"
        >
          {isSignIn ? "Don't have an account? Create one" : 'Already have an account? Sign in'}
        </button>
      </form>
    </div>
  )
}

export default AuthForm