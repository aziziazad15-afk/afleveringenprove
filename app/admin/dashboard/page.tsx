'use client'

import { useState, type FormEvent } from 'react'

const DashboardPage = () => {
  const [name, setName] = useState('')
  const [img, setImg] = useState('')
  const [paragraph, setParagraph] = useState('')
  const [headline, setHeadline] = useState('')
  const [text, setText] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setMessage('')

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/menu`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({
        name,
        img,
        description: {
          paragraph,
          content: [{ headline, text }],
        },
      }),
    })

    if (response.status === 401) {
      setMessage('Du skal være logget ind — gå til /admin/login')
      return
    }

    if (!response.ok) {
      setMessage('Noget gik galt, prøv igen')
      return
    }

    setMessage('Menupunkt oprettet!')
    setName('')
    setImg('')
    setParagraph('')
    setHeadline('')
    setText('')
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white">
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 w-full max-w-sm p-6 border border-white">
        <h1 className="text-headline-sub mb-2">Opret menupunkt</h1>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Navn"
          className="border border-white p-2"
        />
        <input
          value={img}
          onChange={(e) => setImg(e.target.value)}
          placeholder="Billedefil (fx five.jpg)"
          className="border border-white p-2"
        />
        <input
          value={paragraph}
          onChange={(e) => setParagraph(e.target.value)}
          placeholder="Overskrift i modal"
          className="border border-white p-2"
        />
        <input
          value={headline}
          onChange={(e) => setHeadline(e.target.value)}
          placeholder="Under-overskrift"
          className="border border-white p-2"
        />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Tekst"
          className="border border-white p-2"
        />

        {message && <p>{message}</p>}

        <button type="submit" className="bg-menu-active-bg text-menu-active-fg p-2">
          Opret
        </button>
      </form>
    </main>
  )
}

export default DashboardPage
