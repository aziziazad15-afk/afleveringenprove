'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'

const LoginPage = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ username, password }),
    })

    if (!response.ok) {
      setError('Forkert brugernavn eller adgangskode')
      return
    }

    router.push('/admin/dashboard')
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white">
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 w-full max-w-sm p-6 border border-white">
        <h1 className="text-headline-sub mb-2">Admin login</h1>

        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Brugernavn"
          className="border border-white p-2"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Adgangskode"
          className="border border-white p-2"
        />

        {error && <p className="text-menu-active-bg">{error}</p>}

        <button type="submit" className="bg-menu-active-bg text-menu-active-fg p-2">
          Log ind
        </button>
      </form>
    </main>
  )
}

export default LoginPage
