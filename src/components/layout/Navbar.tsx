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
    <nav className="sticky top-0 z-40 bg-white border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="group flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-[#F0FDF4] border border-[#BBF7D0] flex items-center justify-center group-hover:border-[#16A34A] transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              fill="currentColor"
              className="text-[#15803D] transition-colors"
              viewBox="0 0 16 16"
            >
              <path d="M10.478 1.647a.5.5 0 1 0-.956-.294l-4 13a.5.5 0 0 0 .956.294zM4.854 4.146a.5.5 0 0 1 0 .708L1.707 8l3.147 3.146a.5.5 0 0 1-.708.708l-3.5-3.5a.5.5 0 0 1 0-.708l3.5-3.5a.5.5 0 0 1 .708 0m6.292 0a.5.5 0 0 0 0 .708L14.293 8l-3.147 3.146a.5.5 0 0 0 .708.708l3.5-3.5a.5.5 0 0 0 0-.708l-3.5-3.5a.5.5 0 0 0-.708 0" />
            </svg>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold tracking-tight text-[#0F172A]">
              CodeClash
            </span>
            <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#F8FAFC] text-[#475569] border border-[#E5E7EB]">
              ARENA
            </span>
          </div>
        </Link>

        {/* Center Segmented Navigation Pill */}
        {isLoggedIn && (
          <div className="hidden md:flex items-center gap-1 p-1 rounded-lg bg-[#F8FAFC] border border-[#E5E7EB]">
            {navItems.map((item) => {
              const active = isActive(item.path)
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3.5 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${
                    active
                      ? 'bg-white text-[#15803D] border border-[#E5E7EB] shadow-sm'
                      : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/60 border border-transparent'
                  }`}
                >
                  {item.live && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                  )}
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </div>
        )}

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {isLoggedIn ? (
            <>
              <Link
                to="/profile"
                className="group flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E5E7EB] hover:border-[#16A34A]/50 transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-[#15803D] flex items-center justify-center text-white font-semibold text-xs">
                  {user?.username?.charAt(0).toUpperCase()}
                </div>
                <span className="hidden sm:block text-sm font-medium text-[#0F172A]">
                  {user?.username}
                </span>
                <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-full bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0]">
                  {user?.stats?.rating ?? 1000} ELO
                </span>
              </Link>

              <Button
                variant="ghost"
                onClick={handleLogout}
                className="text-xs !text-[#475569] hover:!text-red-700 hover:!bg-red-50 border border-transparent hover:border-red-200 px-3 py-1.5 rounded-lg transition-colors"
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button
                  variant="ghost"
                  className="text-sm !text-[#0F172A] hover:!bg-[#F8FAFC]"
                >
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button
                  variant="primary"
                  className="text-sm !bg-[#15803D] hover:!bg-[#166534] !text-white"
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
        <div className="flex md:hidden items-center justify-around border-t border-[#E5E7EB] bg-white px-2 py-1.5 text-xs font-medium">
          {navItems.map((item) => {
            const active = isActive(item.path)
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-1 rounded-md flex items-center gap-1.5 ${
                  active
                    ? 'bg-[#F0FDF4] text-[#15803D] font-semibold'
                    : 'text-[#475569]'
                }`}
              >
                {item.live && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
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