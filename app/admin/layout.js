// app/admin/layout.js
import Link from 'next/link'

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <nav className="bg-gray-800 p-4">
        <div className="container mx-auto flex gap-6">
          <Link href="/admin/players" className="hover:text-purple-400">
            👤 Players
          </Link>
          <Link href="/admin/matches" className="hover:text-purple-400">
            ⚔️ Matches
          </Link>
          <Link href="/" className="ml-auto hover:text-purple-400">
            ← Back to Home
          </Link>
        </div>
      </nav>
      <div className="container mx-auto p-6">
        {children}
      </div>
    </div>
  )
}