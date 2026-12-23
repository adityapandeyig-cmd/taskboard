import AuthForm from './components/AuthForm'
import Board from './components/Board'
import { useAuth } from './hooks/useAuth'

function App() {
  const { session, loading, signIn, signUp, signOut } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-900 text-slate-400">
        Loading...
      </div>
    )
  }

  if (!session) {
    return <AuthForm onSignIn={signIn} onSignUp={signUp} />
  }

  return (
    <Board
      key={session.user.id}
      userId={session.user.id}
      email={session.user.email ?? ''}
      onSignOut={signOut}
    />
  )
}

export default App