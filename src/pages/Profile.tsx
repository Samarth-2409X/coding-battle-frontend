import { useState, useEffect } from 'react'
import api from '../api/axios'
import useAuthStore from '../store/authStore'
import { ISubmission } from '../types'
import Loader from '../components/ui/Loader'
import { DifficultyBadge } from '../components/ui/Badge'

const Profile = () => {
  const { user } = useAuthStore()
  const [submissions, setSubmissions] = useState<ISubmission[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/api/submissions/my')
      .then((res) => setSubmissions(res.data.data.submissions))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (!user) return null

  const winRate = user.stats.totalBattles > 0
    ? Math.round((user.stats.wins / user.stats.totalBattles) * 100)
    : 0

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-8">

      
      <div className="card flex items-center gap-5">
        <div className="w-16 h-16 rounded-full bg-[#15803D] flex items-center justify-center text-2xl font-black text-white">
          {user.username.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 className="text-xl font-bold text-[#0F172A]">{user.username}</h1>
          <p className="text-[#475569] text-sm">{user.email}</p>
          <p className="text-[#64748B] text-xs mt-0.5">
            Member since {new Date(user.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Rating', value: user.stats.rating, color: 'text-[#15803D]' },
          { label: 'Battles', value: user.stats.totalBattles, color: 'text-[#0F172A]' },
          { label: 'Wins', value: user.stats.wins, color: 'text-[#16A34A]' },
          { label: 'Win Rate', value: `${winRate}%`, color: 'text-[#0F172A]' },
        ].map((stat) => (
          <div key={stat.label} className="card text-center p-4">
            <p className={`text-2xl font-bold font-mono tabular-nums ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-[#64748B] mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      
      <div>
        <h2 className="text-lg font-semibold text-[#0F172A] mb-4">Recent Submissions</h2>

        {loading ? (
          <Loader text="Loading submissions..." />
        ) : submissions.length === 0 ? (
          <div className="card text-center text-[#64748B] py-10">
            No submissions yet. Start practicing!
          </div>
        ) : (
          <div className="card p-0 overflow-hidden">
            {submissions.map((sub) => {
              const problem = sub.problemId as any
              const isAccepted = sub.status === 'accepted'
              return (
                <div
                  key={sub._id}
                  className="flex items-center justify-between px-5 py-3.5 border-b border-[#E5E7EB] last:border-b-0 hover:bg-[#F8FAFC] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className={`text-sm font-semibold ${isAccepted ? 'text-[#15803D]' : 'text-red-600'}`}>
                      {isAccepted ? '✓' : '✗'}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-[#0F172A]">
                        {typeof problem === 'object' ? problem.title : 'Problem'}
                      </p>
                      <p className="text-xs text-[#64748B]">
                        {sub.language} · {sub.passedTestCases}/{sub.totalTestCases} cases
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {typeof problem === 'object' && (
                      <DifficultyBadge difficulty={problem.difficulty} />
                    )}
                    <span className="text-xs text-[#64748B]">
                      {new Date(sub.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default Profile
