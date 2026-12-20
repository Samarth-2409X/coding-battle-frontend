import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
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
    api
      .get('/api/submissions/my')
      .then((res) => setSubmissions(res.data.data.submissions))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (!user) return null

  const winRate =
    user.stats.totalBattles > 0
      ? Math.round((user.stats.wins / user.stats.totalBattles) * 100)
      : 0

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0F172A]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Profile Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#F8FAFC] via-white to-[#F0FDF4]/60 border border-[#E5E7EB] p-6 sm:p-8 shadow-sm"
        >
          {/* Subtle decorative glow */}
          <div className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#16A34A]/10 blur-3xl" />

          <div className="relative flex items-center gap-5">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#15803D] to-[#059669] flex items-center justify-center text-2xl sm:text-3xl font-black text-white shadow-[0_10px_24px_-6px_rgba(22,163,74,0.45)] shrink-0">
              {user.username.charAt(0).toUpperCase()}
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1
                  style={{ fontFamily: "'Syne', sans-serif" }}
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]"
                >
                  {user.username}
                </h1>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                  {user.stats.rating} ELO
                </span>
              </div>
              <p className="text-sm text-[#475569]">{user.email}</p>
              <p className="text-xs font-mono text-[#64748B]">
                Member since {new Date(user.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Staggered Stats Grid */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.08, delayChildren: 0.1 },
            },
          }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4"
        >
          {[
            {
              label: 'Rating',
              value: user.stats.rating,
              sub: 'Current ELO',
              color: 'text-[#15803D]',
              dot: 'bg-[#15803D]',
            },
            {
              label: 'Battles',
              value: user.stats.totalBattles,
              sub: 'Total duels',
              color: 'text-[#0F172A]',
              dot: 'bg-[#64748B]',
            },
            {
              label: 'Wins',
              value: user.stats.wins,
              sub: '1v1 victories',
              color: 'text-[#16A34A]',
              dot: 'bg-[#16A34A]',
            },
            {
              label: 'Win Rate',
              value: `${winRate}%`,
              sub: 'All-time',
              color: 'text-[#0F172A]',
              dot: 'bg-[#0F172A]',
            },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group rounded-xl bg-white border border-[#E5E7EB] p-5 shadow-sm hover:shadow-md hover:border-[#16A34A]/60 transition-colors"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-[#64748B]">
                  {stat.label}
                </p>
                <span
                  className={`w-2 h-2 rounded-full ${stat.dot} opacity-60 group-hover:opacity-100 transition-opacity`}
                />
              </div>
              <p
                className={`mt-2 text-2xl sm:text-3xl font-extrabold font-mono tabular-nums ${stat.color}`}
              >
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] font-mono text-[#64748B]">
                {stat.sub}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Recent Submissions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2
              style={{ fontFamily: "'Syne', sans-serif" }}
              className="text-xl font-extrabold text-[#0F172A] tracking-tight"
            >
              Recent Submissions
            </h2>
            {!loading && submissions.length > 0 && (
              <span className="text-xs font-mono text-[#64748B] bg-[#F8FAFC] border border-[#E5E7EB] px-2.5 py-1 rounded-full">
                {submissions.length} total
              </span>
            )}
          </div>

          {loading ? (
            <div className="rounded-2xl bg-white border border-[#E5E7EB] p-10 shadow-sm">
              <Loader text="Loading submissions..." />
            </div>
          ) : submissions.length === 0 ? (
            <div className="rounded-2xl bg-gradient-to-br from-[#F8FAFC] to-white border border-dashed border-[#CBD5E1] text-center py-14 px-6">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#F0FDF4] border border-[#BBF7D0] flex items-center justify-center text-[#15803D] mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path d="M10.478 1.647a.5.5 0 1 0-.956-.294l-4 13a.5.5 0 0 0 .956.294zM4.854 4.146a.5.5 0 0 1 0 .708L1.707 8l3.147 3.146a.5.5 0 0 1-.708.708l-3.5-3.5a.5.5 0 0 1 0-.708l3.5-3.5a.5.5 0 0 1 .708 0m6.292 0a.5.5 0 0 0 0 .708L14.293 8l-3.147 3.146a.5.5 0 0 0 .708.708l3.5-3.5a.5.5 0 0 0 0-.708l-3.5-3.5a.5.5 0 0 0-.708 0" />
                </svg>
              </div>
              <p className="text-sm font-semibold text-[#0F172A]">
                No submissions yet
              </p>
              <p className="text-sm text-[#64748B] mt-1 mb-5">
                Start practicing DSA problems to track your progress here.
              </p>
              <Link to="/problems">
                <button className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white rounded-full bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#059669] shadow-[0_8px_20px_-6px_rgba(22,163,74,0.45)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer">
                  Browse Problems →
                </button>
              </Link>
            </div>
          ) : (
            <div className="rounded-2xl bg-white border border-[#E5E7EB] shadow-sm overflow-hidden divide-y divide-[#E5E7EB]">
              {submissions.map((sub) => {
                const problem = sub.problemId as any
                const isAccepted = sub.status === 'accepted'
                return (
                  <div
                    key={sub._id}
                    className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-[#F8FAFC] transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold shrink-0 ${
                          isAccepted
                            ? 'bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0]'
                            : 'bg-red-50 text-red-600 border border-red-200'
                        }`}
                      >
                        {isAccepted ? '✓' : '✗'}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#0F172A] truncate">
                          {typeof problem === 'object' ? problem.title : 'Problem'}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#F8FAFC] text-[#475569] border border-[#E5E7EB]">
                            {sub.language}
                          </span>
                          <span className="text-xs font-mono text-[#64748B]">
                            {sub.passedTestCases}/{sub.totalTestCases} cases
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {typeof problem === 'object' && (
                        <DifficultyBadge difficulty={problem.difficulty} />
                      )}
                      <span className="hidden sm:inline-block text-xs font-mono text-[#64748B]">
                        {new Date(sub.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default Profile