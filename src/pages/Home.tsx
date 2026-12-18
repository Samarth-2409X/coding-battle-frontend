import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import Button from '../components/ui/Button'

const DEMO_CODE_LINES = [
  '#include <bits/stdc++.h>',
  'using namespace std;',
  '',
  'int main() {',
  '    vector<int> a = {2, 7, 11, 15};',
  '    int target = 9;',
  '    unordered_map<int, int> seen;',
  '    for (int i = 0; i < 4; i++) {',
  '        if (seen.count(target - a[i])) {',
  '            cout << seen[target - a[i]] << " " << i;',
  '            return 0;',
  '        }',
  '        seen[a[i]] = i;',
  '    }',
  '}',
]

const Home = () => {
  const { isLoggedIn, user } = useAuthStore()
  const [visibleLines, setVisibleLines] = useState(4)
  const [simPhase, setSimPhase] = useState<'coding' | 'running' | 'won'>('coding')
  const [opponentProgress, setOpponentProgress] = useState(32)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev < DEMO_CODE_LINES.length) {
          setSimPhase('coding')
          setOpponentProgress((opp) => Math.min(84, opp + 4))
          return prev + 1
        }
        if (simPhase === 'coding') {
          setSimPhase('running')
          return prev
        }
        if (simPhase === 'running') {
          setSimPhase('won')
          return prev
        }
        setSimPhase('coding')
        setOpponentProgress(28)
        return 3
      })
    }, 600)

    return () => clearInterval(interval)
  }, [simPhase])

  const myProgress = Math.min(
    100,
    Math.round((visibleLines / DEMO_CODE_LINES.length) * 100)
  )

  const stats = user?.stats
  const rating = stats?.rating ?? 1000
  const wins = stats?.wins ?? 0
  const totalBattles = stats?.totalBattles ?? 0
  const winRate =
    totalBattles > 0 ? `${Math.round((wins / totalBattles) * 100)}%` : '—'

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* LOGGED-IN DASHBOARD OVERVIEW */}
        {isLoggedIn && (
          <section className="pt-8 sm:pt-10">
            <div className="rounded-xl bg-[#F8FAFC] border border-[#E5E7EB] p-5 sm:p-7">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-medium text-[#15803D] bg-[#F0FDF4] border border-[#BBF7D0] px-2.5 py-0.5 rounded-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                    <span>ARENA DASHBOARD</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                    Welcome back,{' '}
                    <span className="text-[#15803D]">{user?.username}</span>
                  </h2>
                  <p className="text-sm text-[#475569]">
                    Jump straight into a 1v1 duel or sharpen your skills on DSA problems.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link to="/battle/create">
                    <Button
                      variant="primary"
                      className="px-5 py-2.5 text-sm !bg-[#15803D] hover:!bg-[#166534] !text-white"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="w-4 h-4"
                      >
                        <path d="M11.983 1.907a.75.75 0 0 0-1.292-.657l-8.5 9.5A.75.75 0 0 0 2.75 12h6.572l-1.305 6.093a.75.75 0 0 0 1.292.657l8.5-9.5A.75.75 0 0 0 17.25 8h-6.572l1.305-6.093Z" />
                      </svg>
                      New Battle
                    </Button>
                  </Link>
                  <Link to="/problems">
                    <Button
                      variant="secondary"
                      className="px-5 py-2.5 text-sm !bg-white hover:!bg-[#F1F5F9] !text-[#0F172A] !border-[#E5E7EB]"
                    >
                      Practice (20)
                    </Button>
                  </Link>
                  <Link to="/leaderboard">
                    <Button
                      variant="ghost"
                      className="px-4 py-2.5 text-sm !text-[#475569] hover:!text-[#0F172A] hover:!bg-white border border-[#E5E7EB]"
                    >
                      Leaderboard →
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6">
                {[
                  {
                    label: 'ELO Rating',
                    value: rating,
                    sub: '+25 / -15 per match',
                    accent: 'text-[#15803D]',
                  },
                  {
                    label: 'Victories',
                    value: wins,
                    sub: '1v1 arena wins',
                    accent: 'text-[#16A34A]',
                  },
                  {
                    label: 'Total Battles',
                    value: totalBattles,
                    sub: 'Completed duels',
                    accent: 'text-[#0F172A]',
                  },
                  {
                    label: 'Win Rate',
                    value: winRate,
                    sub: 'All-time accuracy',
                    accent: 'text-[#0F172A]',
                  },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-lg bg-white border border-[#E5E7EB] p-4 hover:border-[#16A34A]/50 transition-colors"
                  >
                    <p className="text-xs font-medium text-[#64748B]">
                      {metric.label}
                    </p>
                    <p
                      className={`mt-1.5 text-2xl sm:text-3xl font-bold font-mono tabular-nums ${metric.accent}`}
                    >
                      {metric.value}
                    </p>
                    <p className="mt-1 text-[11px] font-mono text-[#64748B]">
                      {metric.sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* HERO SECTION */}
        <section
          className={`${
            isLoggedIn
              ? 'pt-12 pb-16 lg:pt-14 lg:pb-20'
              : 'pt-14 pb-20 lg:pt-20 lg:pb-24'
          }`}
        >
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Side: Headline + Actions */}
            <div className="lg:col-span-6 text-left space-y-6">
              <div className="inline-flex items-center gap-2 bg-[#F0FDF4] border border-[#BBF7D0] text-[#15803D] text-xs font-mono font-medium px-3 py-1 rounded-md">
                <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
                <span>REAL-TIME 1V1 CODING ARENA</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#0F172A] leading-[1.08] tracking-tight">
                Compete. Code.{' '}
                <span className="text-[#15803D]">Conquer.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#475569] max-w-xl leading-relaxed">
                Challenge developers to live 1v1 algorithmic duels. Write C++,
                Python, Java, or JavaScript in an embedded Monaco editor, pass
                every test case first, and climb the ELO leaderboard.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                {isLoggedIn ? (
                  <>
                    <Link to="/battle/create">
                      <Button
                        variant="primary"
                        className="px-6 py-3 text-base !bg-[#15803D] hover:!bg-[#166534] !text-white"
                      >
                        Start Battle →
                      </Button>
                    </Link>
                    <Link to="/problems">
                      <Button
                        variant="secondary"
                        className="px-6 py-3 text-base !bg-white hover:!bg-[#F8FAFC] !text-[#0F172A] !border-[#E5E7EB]"
                      >
                        Browse Problems
                      </Button>
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to="/register">
                      <Button
                        variant="primary"
                        className="px-6 py-3 text-base !bg-[#15803D] hover:!bg-[#166534] !text-white"
                      >
                        Get Started →
                      </Button>
                    </Link>
                    <Link to="/login">
                      <Button
                        variant="secondary"
                        className="px-6 py-3 text-base !bg-white hover:!bg-[#F8FAFC] !text-[#0F172A] !border-[#E5E7EB]"
                      >
                        Login
                      </Button>
                    </Link>
                  </>
                )}
              </div>

              {/* Supported Languages & ELO Strip */}
              <div className="pt-2 flex flex-wrap items-center gap-2 text-xs font-mono">
                {['C++17', 'Python 3', 'Java 13', 'JavaScript'].map((lang) => (
                  <span
                    key={lang}
                    className="px-2.5 py-1 rounded-md bg-[#F8FAFC] border border-[#E5E7EB] text-[#334155]"
                  >
                    {lang}
                  </span>
                ))}
                <span className="px-2.5 py-1 rounded-md bg-[#F0FDF4] border border-[#BBF7D0] text-[#15803D] font-medium">
                  +25 / -15 ELO
                </span>
              </div>
            </div>

            {/* Right Side: Live Animated 1v1 Duel Terminal */}
            <div className="lg:col-span-6">
              <div className="rounded-xl bg-white border border-[#E5E7EB] shadow-sm overflow-hidden">
                {/* Editor Window Header */}
                <div className="px-4 py-3 bg-[#F8FAFC] border-b border-[#E5E7EB] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#CBD5E1]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#16A34A]" />
                    <span className="ml-1.5 text-xs font-mono text-[#334155] truncate">
                      TwoSum.cpp — Live 1v1 Match
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono font-medium px-2 py-0.5 rounded border ${
                        simPhase === 'won'
                          ? 'bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]'
                          : 'bg-white text-[#475569] border-[#E5E7EB]'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          simPhase === 'won' ? 'bg-[#16A34A]' : 'bg-[#64748B]'
                        }`}
                      />
                      {simPhase === 'won' ? 'ACCEPTED • 8 ms' : 'ROOM #X7K9P2'}
                    </span>
                    <span className="text-xs font-mono tabular-nums px-2 py-0.5 rounded bg-white text-[#0F172A] border border-[#E5E7EB]">
                      29:41
                    </span>
                  </div>
                </div>

                {/* Live Player vs Opponent Progress Bars */}
                <div className="px-4 py-3 bg-white border-b border-[#E5E7EB] grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <div className="flex justify-between mb-1.5">
                      <span className="font-semibold text-[#0F172A] truncate pr-2">
                        {user?.username || 'You'} (C++)
                      </span>
                      <span className="font-mono tabular-nums text-[#15803D] font-semibold shrink-0">
                        {simPhase === 'won' ? '5/5 Passed' : `${myProgress}%`}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#E2E8F0] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#16A34A] transition-all duration-500"
                        style={{ width: `${myProgress}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1.5">
                      <span className="font-semibold text-[#475569] truncate pr-2">
                        Opponent (Python)
                      </span>
                      <span className="font-mono tabular-nums text-[#64748B] shrink-0">
                        {opponentProgress}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#E2E8F0] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#64748B] transition-all duration-500"
                        style={{ width: `${opponentProgress}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Animated C++ Code Area */}
                <div className="p-4 font-mono text-xs sm:text-[13px] leading-6 min-h-[290px] bg-[#F9FAFB]">
                  {DEMO_CODE_LINES.slice(0, visibleLines).map((line, idx) => {
                    const isActiveLine =
                      idx === visibleLines - 1 && simPhase === 'coding'
                    return (
                      <div
                        key={idx}
                        className={`flex ${
                          isActiveLine
                            ? 'bg-[#F0FDF4] -mx-4 px-4 border-l-2 border-[#16A34A]'
                            : ''
                        }`}
                      >
                        <span className="w-7 text-[#94A3B8] select-none text-right pr-3 shrink-0">
                          {idx + 1}
                        </span>
                        <span className="text-[#0F172A] whitespace-pre">
                          {line}
                          {isActiveLine && (
                            <span className="inline-block w-2 h-4 ml-0.5 bg-[#15803D] align-middle animate-cursor" />
                          )}
                        </span>
                      </div>
                    )
                  })}
                </div>

                {/* Simulated Judge0 Execution Bar */}
                <div className="px-4 py-3 bg-[#F8FAFC] border-t border-[#E5E7EB] flex items-center justify-between text-xs font-mono">
                  {simPhase === 'coding' && (
                    <span className="text-[#475569] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                      Coding in Monaco Editor...
                    </span>
                  )}
                  {simPhase === 'running' && (
                    <span className="text-[#B45309] font-medium">
                      Running 5/5 test cases via Judge0...
                    </span>
                  )}
                  {simPhase === 'won' && (
                    <div className="flex items-center justify-between w-full">
                      <span className="text-[#15803D] font-semibold">
                        ✓ Accepted (5/5) • Victory!
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0] font-semibold">
                        +25 ELO
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PLATFORM STATS BAR */}
        <section className="pb-16">
          <div className="rounded-xl bg-[#F8FAFC] border border-[#E5E7EB] grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E5E7EB]">
            {[
              { value: '1v1', label: 'Battle Mode', detail: 'Head-to-head rooms' },
              { value: '20', label: 'DSA Problems', detail: 'Easy to Hard tiers' },
              { value: '100', label: 'Test Cases', detail: 'Automated Judge0 runs' },
              { value: 'Live', label: 'Socket.io Sync', detail: 'Instant match state' },
            ].map((stat) => (
              <div key={stat.label} className="p-6 text-center sm:text-left">
                <p className="text-xs font-mono uppercase tracking-wider text-[#64748B]">
                  {stat.label}
                </p>
                <p className="mt-2 text-3xl font-bold font-mono tabular-nums text-[#0F172A]">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-[#64748B]">{stat.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="pb-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#15803D]">
                Arena Flow
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mt-1 tracking-tight">
                How it works
              </h2>
            </div>
            <p className="text-sm text-[#475569] max-w-md">
              From room creation to final verdict in three streamlined steps.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                step: '01',
                tag: 'ROOM CODE',
                title: 'Create a room',
                desc: 'Create a battle room and share the 6-character code with your opponent.',
              },
              {
                step: '02',
                tag: 'COUNTDOWN',
                title: 'Both players ready',
                desc: 'Once both players join and click ready, a problem is revealed to both.',
              },
              {
                step: '03',
                tag: 'JUDGE0 API',
                title: 'First to solve wins',
                desc: 'Write your solution, submit it, and if all test cases pass — you win!',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="group rounded-xl bg-[#F8FAFC] border border-[#E5E7EB] p-6 hover:bg-white hover:border-[#16A34A] transition-colors"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#F0FDF4] border border-[#BBF7D0] font-mono font-bold text-sm text-[#15803D]">
                    {item.step}
                  </span>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-white border border-[#E5E7EB] text-[#64748B] group-hover:text-[#15803D] group-hover:border-[#BBF7D0] transition-colors">
                    {item.tag}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[#0F172A] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* LOGGED-IN QUICK-LAUNCH BANNER */}
        {isLoggedIn && (
          <section className="pb-20">
            <div className="rounded-xl bg-[#F8FAFC] border border-[#E5E7EB] border-l-4 border-l-[#15803D] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                  Ready for your next match, {user?.username}?
                </h3>
                <p className="text-[#475569] mt-1 text-sm">
                  Current rating:{' '}
                  <span className="text-[#15803D] font-mono font-bold tabular-nums">
                    {rating} ELO
                  </span>
                </p>
              </div>
              <Link to="/battle/create" className="shrink-0">
                <Button
                  variant="primary"
                  className="px-6 py-3 !bg-[#15803D] hover:!bg-[#166534] !text-white"
                >
                  Find a Battle →
                </Button>
              </Link>
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

export default Home