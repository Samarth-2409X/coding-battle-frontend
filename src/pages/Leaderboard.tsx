import { useState, useEffect } from 'react'
import api from '../api/axios'
import { IUser } from '../types'
import Loader from '../components/ui/Loader'
import useAuthStore from '../store/authStore'

const Leaderboard = () => {
  const [users, setUsers] = useState<IUser[]>([])
  const [loading, setLoading] = useState(true)
  const { user: currentUser } = useAuthStore()

  useEffect(() => {
    api.get('/api/auth/leaderboard')
      .then((res) => setUsers(res.data.data.users))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <Loader text="Loading leaderboard..." />

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#0F172A] mb-1">Leaderboard</h1>
        <p className="text-[#475569] text-sm">Top players ranked by rating</p>
      </div>

      <div className="card p-0 overflow-hidden">
        
        <div className="grid grid-cols-12 px-5 py-3 bg-[#F8FAFC] border-b border-[#E5E7EB] text-xs font-semibold text-[#475569] uppercase tracking-wider">
          <span className="col-span-1">#</span>
          <span className="col-span-5">Player</span>
          <span className="col-span-2 text-center">Rating</span>
          <span className="col-span-2 text-center">Wins</span>
          <span className="col-span-2 text-center">Battles</span>
        </div>

        
        {users.map((u, index) => {
          const isMe = u._id === currentUser?._id
          const rankColors = ['text-amber-600', 'text-slate-500', 'text-amber-700']
          const rankColor = index < 3 ? rankColors[index] : 'text-[#64748B]'
          const winRate = u.stats.totalBattles > 0
            ? Math.round((u.stats.wins / u.stats.totalBattles) * 100)
            : 0

          return (
            <div
              key={u._id}
              className={`grid grid-cols-12 px-5 py-4 border-b border-[#E5E7EB] last:border-b-0 items-center
                ${isMe ? 'bg-[#F0FDF4]' : 'hover:bg-[#F8FAFC]'} transition-colors`}
            >
              
              <span className={`col-span-1 font-bold text-sm tabular-nums ${rankColor}`}>
                {index + 1}
              </span>

              
              <div className="col-span-5 flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center
                  font-bold text-sm
                  ${isMe ? 'bg-[#15803D] text-white' : 'bg-gray-100 text-[#334155] border border-[#E5E7EB]'}`}
                >
                  {u.username.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className={`text-sm font-medium ${isMe ? 'text-[#15803D] font-semibold' : 'text-[#0F172A]'}`}>
                    {u.username}
                    {isMe && <span className="ml-1.5 text-xs text-[#16A34A]">(You)</span>}
                  </p>
                  <p className="text-xs text-[#64748B]">{winRate}% win rate</p>
                </div>
              </div>

              
              <span className="col-span-2 text-center text-sm font-bold font-mono tabular-nums text-[#15803D]">
                {u.stats.rating}
              </span>

              
              <span className="col-span-2 text-center text-sm font-medium tabular-nums text-[#16A34A]">
                {u.stats.wins}
              </span>

              
              <span className="col-span-2 text-center text-sm tabular-nums text-[#475569]">
                {u.stats.totalBattles}
              </span>
            </div>
          )
        })}

        {users.length === 0 && (
          <div className="text-center py-16 text-[#64748B] text-sm">
            No players yet. Be the first to battle!
          </div>
        )}
      </div>
    </div>
  )
}

export default Leaderboard
