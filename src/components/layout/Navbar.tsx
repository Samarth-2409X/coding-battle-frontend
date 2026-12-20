import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import useAuthStore from '../../store/authStore'
import { disconnectSocket } from '../../socket/socket'

const Navbar = () => {
  const { user, isLoggedIn, logout } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    disconnectSocket()
    logout()
    navigate('/login')
  }

  const navItems = [
    {
      path: '/problems',
      label: 'Problems',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="w-4 h-4"
        >
          <path
            fillRule="evenodd"
            d="M4.25 2A2.25 2.25 0 0 0 2 4.25v11.5A2.25 2.25 0 0 0 4.25 18h11.5A2.25 2.25 0 0 0 18 15.75V4.25A2.25 2.25 0 0 0 15.75 2H4.25Zm4.03 6.28a.75.75 0 0 0-1.06-1.06L4.97 9.47a.75.75 0 0 0 0 1.06l2.25 2.25a.75.75 0 0 0 1.06-1.06L6.56 10l1.72-1.72Zm4.5-1.06a.75.75 0 1 0-1.06 1.06L13.44 10l-1.72 1.72a.75.75 0 1 0 1.06 1.06l2.25-2.25a.75.75 0 0 0 0-1.06l-2.25-2.25Z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    {
      path: '/battle/create',
      label: 'Battle',
      live: true,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="w-4 h-4"
        >
          <path d="M11.983 1.907a.75.75 0 0 0-1.292-.657l-8.5 9.5A.75.75 0 0 0 2.75 12h6.572l-1.305 6.093a.75.75 0 0 0 1.292.657l8.5-9.5A.75.75 0 0 0 17.25 8h-6.572l1.305-6.093Z" />
        </svg>
      ),
    },
    {
      path: '/leaderboard',
      label: 'Leaderboard',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="w-4 h-4"
        >
          <path
            fillRule="evenodd"
            d="M10 1a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-1.5 0v-1.5A.75.75 0 0 1 10 1ZM5.05 3.05a.75.75 0 0 1 1.06 0l1.062 1.06A.75.75 0 1 1 6.11 5.173L5.05 4.11a.75.75 0 0 1 0-1.06Zm9.9 0a.75.75 0 0 1 0 1.06l-1.06 1.062a.75.75 0 0 1-1.062-1.061l1.061-1.06a.75.75 0 0 1 1.06 0ZM3 15.25a.75.75 0 0 1 .75-.75h2.5v-4a.75.75 0 0 1 .75-.75h6a.75.75 0 0 1 .75.75v4h2.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
  ]

  const isActive = (path: string) =>
    path === '/battle/create'
      ? location.pathname.startsWith('/battle')
      : location.pathname.startsWith(path)

  return (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-[#E5E7EB]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="group flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7] border border-[#BBF7D0] flex items-center justify-center group-hover:border-[#16A34A] group-hover:shadow-sm transition-all duration-200">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="17"
              height="17"
              fill="currentColor"
              className="text-[#15803D]"
              viewBox="0 0 16 16"
            >
              <path d="M10.478 1.647a.5.5 0 1 0-.956-.294l-4 13a.5.5 0 0 0 .956.294zM4.854 4.146a.5.5 0 0 1 0 .708L1.707 8l3.147 3.146a.5.5 0 0 1-.708.708l-3.5-3.5a.5.5 0 0 1 0-.708l3.5-3.5a.5.5 0 0 1 .708 0m6.292 0a.5.5 0 0 0 0 .708L14.293 8l-3.147 3.146a.5.5 0 0 0 .708.708l3.5-3.5a.5.5 0 0 0 0-.708l-3.5-3.5a.5.5 0 0 0-.708 0" />
            </svg>
          </div>
          <div className="flex items-center gap-2">
            <span
              style={{ fontFamily: "'Syne', sans-serif" }}
              className="text-lg font-extrabold tracking-tight bg-gradient-to-r from-[#0F172A] to-[#15803D] bg-clip-text text-transparent"
            >
              CodeClash
            </span>
            <span className="hidden sm:inline-block text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0]">
              ARENA
            </span>
          </div>
        </Link>

        {/* Center Segmented Navigation Pill (with Framer Motion Sliding Active State) */}
        {isLoggedIn && (
          <div className="hidden md:flex items-center gap-1 p-1.5 rounded-full bg-[#F8FAFC]/90 border border-[#E5E7EB] shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)]">
            {navItems.map((item) => {
              const active = isActive(item.path)
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative px-4 py-1.5 rounded-full text-sm font-semibold transition-colors duration-200 flex items-center gap-2 ${
                    active
                      ? 'text-[#15803D]'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-white border border-[#BBF7D0] shadow-[0_2px_10px_-2px_rgba(22,163,74,0.2)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <span className={active ? 'text-[#15803D]' : 'text-[#64748B]'}>
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                    {item.live && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse" />
                    )}
                  </span>
                </Link>
              )
            })}
          </div>
        )}

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {isLoggedIn ? (
            <div className="flex items-center gap-2">
              <Link
                to="/profile"
                className="group flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full bg-white hover:bg-[#F0FDF4]/60 border border-[#E5E7EB] hover:border-[#BBF7D0] shadow-[0_1px_3px_rgba(15,23,42,0.04)] hover:shadow-[0_4px_12px_-2px_rgba(22,163,74,0.18)] transition-all duration-200"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#15803D] to-[#059669] flex items-center justify-center text-white font-bold text-xs shadow-sm ring-2 ring-[#DCFCE7] group-hover:scale-105 transition-transform">
                  {user?.username?.charAt(0).toUpperCase()}
                </div>
                <span className="hidden sm:block text-sm font-semibold text-[#0F172A]">
                  {user?.username}
                </span>
                <span className="hidden sm:block h-3.5 w-px bg-[#E5E7EB]" />
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                  {user?.stats?.rating ?? 1000}
                </span>
              </Link>

              <button
                onClick={handleLogout}
                title="Logout"
                className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-red-600 bg-[#F8FAFC] hover:bg-red-50 border border-[#E5E7EB] hover:border-red-200 px-3 py-2 rounded-full transition-all duration-200 cursor-pointer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 4.25A2.25 2.25 0 0 1 5.25 2h5.5A2.25 2.25 0 0 1 13 4.25v2a.75.75 0 0 1-1.5 0v-2a.75.75 0 0 0-.75-.75h-5.5a.75.75 0 0 0-.75.75v11.5c0 .414.336.75.75.75h5.5a.75.75 0 0 0 .75-.75v-2a.75.75 0 0 1 1.5 0v2A2.25 2.25 0 0 1 10.75 18h-5.5A2.25 2.25 0 0 1 3 15.75V4.25Z"
                    clipRule="evenodd"
                  />
                  <path
                    fillRule="evenodd"
                    d="M19 10a.75.75 0 0 0-.75-.75H8.704l1.048-.943a.75.75 0 1 0-1.004-1.114l-2.5 2.25a.75.75 0 0 0 0 1.114l2.5 2.25a.75.75 0 1 0 1.004-1.114l-1.048-.943h9.546A.75.75 0 0 0 19 10Z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          ) : (
            <>
              <Link to="/login">
                <button className="px-5 py-2 text-sm font-semibold text-[#0F172A] rounded-full hover:bg-[#F8FAFC] border border-transparent hover:border-[#E5E7EB] transition-all duration-200 cursor-pointer">
                  Login
                </button>
              </Link>
              <Link to="/register">
                <button className="px-5 py-2 text-sm font-semibold text-white rounded-full bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#059669] shadow-[0_6px_18px_-4px_rgba(22,163,74,0.45)] hover:shadow-[0_8px_22px_-4px_rgba(22,163,74,0.6)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer">
                  Register
                </button>
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Mobile Navigation Strip */}
      {isLoggedIn && (
        <div className="flex md:hidden items-center justify-around border-t border-[#E5E7EB] bg-white/90 px-2 py-1.5 text-xs font-medium">
          {navItems.map((item) => {
            const active = isActive(item.path)
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3.5 py-1 rounded-full flex items-center gap-1.5 transition-colors ${
                  active
                    ? 'bg-[#F0FDF4] text-[#15803D] font-semibold border border-[#BBF7D0]'
                    : 'text-[#475569] border border-transparent'
                }`}
              >
                {item.live && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse" />
                )}
                <span>{item.label}</span>
              </Link>
            )
          })}
        </div>
      )}
    </nav>
  )
}

export default Navbar