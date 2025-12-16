// app/admin/matches/page.js
'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function CreateMatchPage() {
    const [players, setPlayers] = useState([])
    const [formData, setFormData] = useState({
        player1_id: '',
        player2_id: '',
        round: 'QUARTER FINAL',
        match_date: '',
        match_time: '19:00'
    })
    const router = useRouter()

    useEffect(() => {
        fetchPlayers()
    }, [])

    async function fetchPlayers() {
        const { data } = await supabase
            .from('players')
            .select('id, name, twitch_username')
        setPlayers(data || [])
    }

    async function createMatch() {
        // Generate unique slug
        const slug = `match-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
        
        const matchData = {
            ...formData,
            layout_url: slug,
            status: 'scheduled'
        }

        const { data, error } = await supabase
            .from('matches')
            .insert([matchData])
            .select(`
                *,
                player1:players!matches_player1_id_fkey(name, twitch_username, display_name),
                player2:players!matches_player2_id_fkey(name, twitch_username, display_name)
            `)
            .single()

        if (!error && data) {
            // Redirect to the match layout page
            router.push(`/match/${slug}`)
        }
    }

    return (
        <div className="match-creation">
            <h1>Create New Match</h1>
            
            <div className="match-form">
                {/* Player 1 Selection */}
                <select
                    value={formData.player1_id}
                    onChange={(e) => setFormData({...formData, player1_id: e.target.value})}
                >
                    <option value="">Select Player 1</option>
                    {players.map(player => (
                        <option key={player.id} value={player.id}>
                            {player.name} (@{player.twitch_username})
                        </option>
                    ))}
                </select>

                {/* Player 2 Selection */}
                <select
                    value={formData.player2_id}
                    onChange={(e) => setFormData({...formData, player2_id: e.target.value})}
                >
                    <option value="">Select Player 2</option>
                    {players.map(player => (
                        <option key={player.id} value={player.id}>
                            {player.name} (@{player.twitch_username})
                        </option>
                    ))}
                </select>

                {/* Round Selection */}
                <select
                    value={formData.round}
                    onChange={(e) => setFormData({...formData, round: e.target.value})}
                >
                    <option value="QUARTER FINAL">Quarter Final</option>
                    <option value="SEMI FINAL">Semi Final</option>
                    <option value="FINAL">Final</option>
                    <option value="GRAND FINAL">Grand Final</option>
                </select>

                {/* Date and Time */}
                <input
                    type="date"
                    value={formData.match_date}
                    onChange={(e) => setFormData({...formData, match_date: e.target.value})}
                />
                <input
                    type="time"
                    value={formData.match_time}
                    onChange={(e) => setFormData({...formData, match_time: e.target.value})}
                />

                <button onClick={createMatch} className="create-match-btn">
                    Create Match & View Layout
                </button>
            </div>
        </div>
    )
}