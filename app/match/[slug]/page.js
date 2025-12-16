// app/match/[slug]/page.js
import { notFound } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import MatchLayout from '@/components/MatchLayout'

export async function generateStaticParams() {
    const { data: matches } = await supabase
        .from('matches')
        .select('layout_url')
    
    return matches?.map(match => ({
        slug: match.layout_url
    })) || []
}

export default async function MatchPage({ params }) {
    const { slug } = params
    
    // Fetch match data with player details
    const { data: match } = await supabase
        .from('matches')
        .select(`
            *,
            player1:players!matches_player1_id_fkey(*),
            player2:players!matches_player2_id_fkey(*)
        `)
        .eq('layout_url', slug)
        .single()

    if (!match) notFound()

    return <MatchLayout match={match} />
}