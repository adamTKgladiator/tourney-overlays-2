// components/MatchLayout.js
'use client'
export default function MatchLayout({ match }) {
    const currentDomain = typeof window !== 'undefined' ? window.location.hostname : ''

    return (
        <div className="tournament-container">
            {/* Tournament Header */}
            <div className="tournament-header">
                <div className="header-title">
                    CASINO SPEEDRUN CHAMPIONSHIP | {match.round}
                </div>
                <div className="match-info">
                    {new Date(`${match.match_date}T${match.match_time}`).toLocaleString()}
                </div>
            </div>
            
            {/* Streams Container */}
            <div className="streams-container">
                {/* Player 1 Stream */}
                <div className="stream-box">
                    <iframe
                        className="twitch-embed"
                        src={`https://player.twitch.tv/?channel=${match.player1.twitch_username}&parent=${currentDomain}&autoplay=true&muted=true`}
                        allowFullScreen
                    />
                </div>
                
                {/* Player 2 Stream */}
                <div className="stream-box">
                    <iframe
                        className="twitch-embed"
                        src={`https://player.twitch.tv/?channel=${match.player2.twitch_username}&parent=${currentDomain}&autoplay=true&muted=true`}
                        allowFullScreen
                    />
                </div>
            </div>

            {/* Player Names Display */}
            <div className="players-display">
                <div className="player player1">
                    {match.player1.display_name || match.player1.name}
                </div>
                <div className="player player2">
                    {match.player2.display_name || match.player2.name}
                </div>
            </div>
        </div>
    )
}   