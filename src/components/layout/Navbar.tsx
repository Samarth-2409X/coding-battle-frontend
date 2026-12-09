import { Link, useNavigate, useLocation } from 'react-router-dom'
import useAuthStore from '../../store/authStore'
import { disconnectSocket } from '../../socket/socket'
import Button from '../ui/Button'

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
    { path: '/problems', label: 'Problems' },
    { path: '/battle/create', label: 'Battle', live: true },
    { path: '/leaderboard', label: 'Leaderboard' },
  ]

  const isActive = (path: string) =>
    path === '/battle/create'
      ? location.pathname.startsWith('/battle')
      : location.pathname.startsWith(path)

  return (
    <nav className="sticky top-0 z-40 bg-[#07090f]/80 backdrop-blur-xl border-b border-gray-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="group flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 border border-indigo-500/40 flex items-center justify-center shadow-inner shadow-indigo-500/20 group-hover:border-indigo-400 transition-all">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              fill="currentColor"
              className="text-indigo-400 group-hover:text-cyan-300 group-hover:scale-110 transition-all"
              viewBox="0 0 16 16"
            >
              <path d="M10.478 1.647a.5.5 0 1 0-.956-.294l-4 13a.5.5 0 0 0 .956.294zM4.854 4.146a.5.5 0 0 1 0 .708L1.707 8l3.147 3.146a.5.5 0 0 1-.708.708l-3.5-3.5a.5.5 0 0 1 0-.708l3.5-3.5a.5.5 0 0 1 .708 0m6.292 0a.5.5 0 0 0 0 .708L14.293 8l-3.147 3.146a.5.5 0 0 0 .708.708l3.5-3.5a.5.5 0 0 0 0-.708l-3.5-3.5a.5.5 0 0 0-.708 0" />
            </svg>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-extrabold tracking-tight bg-gradient-to-r from-white via-gray-100 to-indigo-300 bg-clip-text text-transparent">
              CodeClash
            </span>
            <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/25">
              ARENA
            </span>
          </div>
        </Link>

        {/* Center Segmented Navigation Pill */}
        {isLoggedIn && (
          <div className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-gray-900/90 border border-gray-800/90">
            {navItems.map((item) => {
              const active = isActive(item.path)
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                    active
                      ? 'bg-indigo-600/20 text-white border border-indigo-500/40 shadow-sm shadow-indigo-500/10'
                      : 'text-gray-400 hover:text-gray-100 hover:bg-gray-800/60 border border-transparent'
                  }`}
                >
                  {item.live && (
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  )}
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </div>
        )}

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {isLoggedIn ? (
            <>
              <Link
                to="/profile"
                className="group flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full bg-gray-900/90 hover:bg-gray-800/90 border border-gray-800 hover:border-indigo-500/40 transition-all"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-indigo-600 to-cyan-500 flex items-center justify-center text-white font-bold text-xs shadow-md shadow-indigo-500/20">
                  {user?.username?.charAt(0).toUpperCase()}
                </div>
                <span className="hidden sm:block text-sm font-medium text-gray-200 group-hover:text-white">
                  {user?.username}
                </span>
                <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                  {user?.stats?.rating ?? 1000} ELO
                </span>
              </Link>

              <Button
                variant="ghost"
                onClick={handleLogout}
                className="text-xs text-gray-400 hover:text-rose-300 hover:bg-rose-950/30 border border-transparent hover:border-rose-500/30 px-3 py-1.5 rounded-lg transition-all"
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" className="text-sm">
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button
                  variant="primary"
                  className="text-sm shadow-lg shadow-indigo-600/25"
                >
                  Register
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Mobile Navigation Strip */}
      {isLoggedIn && (
        <div className="flex md:hidden items-center justify-around border-t border-gray-800/80 bg-[#07090f]/95 px-2 py-1.5 text-xs font-medium">
          {navItems.map((item) => {
            const active = isActive(item.path)
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-1 rounded-md flex items-center gap-1.5 ${
                  active ? 'bg-indigo-600/20 text-indigo-300' : 'text-gray-400'
                }`}
              >
                {item.live && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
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