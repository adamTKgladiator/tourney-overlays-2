// app/page.js
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-4xl font-bold mb-8 text-purple-400">
        🎮 Tournament Platform
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        <Link 
          href="/admin/players" 
          className="bg-purple-700 hover:bg-purple-600 p-6 rounded-lg"
        >
          <h2 className="text-2xl font-bold mb-2">👤 Manage Players</h2>
          <p>Add/remove players with Twitch info</p>
        </Link>
        
        <Link 
          href="/admin/matches" 
          className="bg-blue-700 hover:bg-blue-600 p-6 rounded-lg"
        >
          <h2 className="text-2xl font-bold mb-2">⚔️ Create Matches</h2>
          <p>Schedule matches with players</p>
        </Link>
        
        <div className="md:col-span-2 bg-gray-800 p-6 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">🎯 How to Use</h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Add players in Admin → Players</li>
            <li>Create matches in Admin → Matches</li>
            <li>Share match URL with viewers</li>
          </ol>
        </div>
      </div>
    </div>
  )
}