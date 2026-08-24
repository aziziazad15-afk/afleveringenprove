'use client'

import { useState, type FormEvent } from 'react'

const Contact = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [comment, setComment] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, comment }),
    })

    setSent(true)
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-0 right-0 bg-menu-active-bg px-4 py-2 text-menu-active-fg"
      >
        Contact
      </button>

      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70">
          <div className="bg-black border border-white p-6 w-full max-w-sm">
            <button onClick={() => setIsOpen(false)}>Luk</button>

            {sent ? (
              <p>Tak for din henvendelse!</p>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-2 mt-2">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Navn"
                  className="border border-white p-2"
                />
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="border border-white p-2"
                />
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Kommentar"
                  className="border border-white p-2"
                />
                <button type="submit" className="bg-menu-active-bg text-menu-active-fg p-2">
                  Send
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default Contact
