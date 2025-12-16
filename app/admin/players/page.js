// app/admin/players/page.js
'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

export default function PlayersPage() {
    const [players, setPlayers] = useState([])
    const [formData, setFormData] = useState({
        name: '',
        twitch_username: '',
        timezone: 'UTC',
        display_name: ''
    })

    // Fetch players
    useEffect(() => {
        fetchPlayers()
    }, [])

    async function fetchPlayers() {
        const { data, error } = await supabase
            .from('players')
            .select('*')
            .order('created_at', { ascending: false })
        
        if (!error) setPlayers(data)
    }

    async function handleSubmit(e) {
        e.preventDefault()
        const { error } = await supabase
            .from('players')
            .insert([formData])
        
        if (!error) {
            setFormData({ name: '', twitch_username: '', timezone: 'UTC', display_name: '' })
            fetchPlayers()
        }
    }

    return (
        <div className="admin-container">
            <h1>Manage Players</h1>
            
            {/* Add Player Form */}
            <form onSubmit={handleSubmit} className="player-form">
                <input
                    type="text"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                />
                <input
                    type="text"
                    placeholder="Twitch Username"
                    value={formData.twitch_username}
                    onChange={(e) => setFormData({...formData, twitch_username: e.target.value})}
                    required
                />
                <input
                    type="text"
                    placeholder="Display Name (for layout)"
                    value={formData.display_name}
                    onChange={(e) => setFormData({...formData, display_name: e.target.value})}
                />
                <select
                    value={formData.timezone}
                    onChange={(e) => setFormData({...formData, timezone: e.target.value})}
                >
                    <option value="UTC">UTC</option>
                    <option value="EST">EST</option>
                    <option value="PST">PST</option>
                    <option value="CET">CET</option>
                </select>
                <button type="submit">Add Player</button>
            </form>

            {/* Players List */}
            <div className="players-list">
                {players.map(player => (
                    <div key={player.id} className="player-card">
                        <h3>{player.name}</h3>
                        <p>Twitch: {player.twitch_username}</p>
                        <p>Timezone: {player.timezone}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}