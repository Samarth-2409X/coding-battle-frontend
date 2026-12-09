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

  return (
    <div className="min-h-screen bg-[#07090f] bg-dev-grid relative overflow-hidden">
      {/* Ambient Radial Glows */}
      <div className="pointer-events-none absolute -top-32 left-1/4 w-[500px] h-[500px] rounded-full bg-indigo-600/15 blur-[130px]" />
      <div className="pointer-events-none absolute top-48 right-1/4 w-[420px] h-[420px] rounded-full bg-cyan-500/10 blur-[120px]" />

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-20 lg:pt-20 lg:pb-24 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Side: Headline + Actions */}
          <div className="lg:col-span-6 text-left space-y-6">
            <div className="inline-flex items-center gap-2.5 bg-indigo-950/70 border border-indigo-500/30 text-indigo-300 text-xs font-mono px-3.5 py-1.5 rounded-full">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
              <span>REAL-TIME 1V1 CODING ARENA</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight">
              Compete. Code.{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Conquer.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-gray-400 max-w-xl leading-relaxed">
              Challenge developers to live 1v1 algorithmic duels. Write C++,
              Python, Java, or JavaScript in an embedded Monaco editor, pass
              every test case first, and climb the ELO leaderboard.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              {isLoggedIn ? (
                <>
                  <Link to="/battle/create">
                    <Button
                      variant="primary"
                      className="px-7 py-3 text-base shadow-lg shadow-indigo-600/25 transition-transform hover:-translate-y-0.5"
                    >
                      ⚔️ Start Battle
                    </Button>
                  </Link>
                  <Link to="/problems">
                    <Button
                      variant="secondary"
                      className="px-7 py-3 text-base transition-transform hover:-translate-y-0.5"
                    >
                      Practice (20)
                    </Button>
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/register">
                    <Button
                      variant="primary"
                      className="px-7 py-3 text-base shadow-lg shadow-indigo-600/25 transition-transform hover:-translate-y-0.5"
                    >
                      Get Started →
                    </Button>
                  </Link>
                  <Link to="/login">
                    <Button
                      variant="secondary"
                      className="px-7 py-3 text-base transition-transform hover:-translate-y-0.5"
                    >
                      Login
                    </Button>
                  </Link>
                </>
              )}
            </div>

            {/* Supported Languages & ELO Strip */}
            <div className="pt-3 flex flex-wrap items-center gap-2 text-xs font-mono text-gray-500">
              {['C++17', 'Python 3', 'Java 13', 'JavaScript'].map((lang) => (
                <span
                  key={lang}
                  className="px-2.5 py-1 rounded bg-gray-900/90 border border-gray-800 text-gray-400"
                >
                  {lang}
                </span>
              ))}
              <span className="pl-1 text-indigo-400/80">• +25 / -15 ELO</span>
            </div>
          </div>

          {/* Right Side: Live Animated 1v1 Duel Terminal */}
          <div className="lg:col-span-6 relative">
            {/* Floating Room / Verdict Pill */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gray-900/95 border border-emerald-500/30 shadow-xl absolute -top-4 -right-2 z-20 animate-float">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-xs font-mono text-emerald-300 font-semibold">
                {simPhase === 'won' ? 'ACCEPTED • 8 ms' : 'ROOM #X7K9P2'}
              </span>
            </div>

            <div className="rounded-2xl bg-[#0d111a]/95 border border-gray-800 shadow-2xl shadow-black/70 overflow-hidden">
              {/* Editor Window Header */}
              <div className="px-4 py-3 bg-[#121725] border-b border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-mono text-gray-400">
                    TwoSum.cpp — Live 1v1 Match
                  </span>
                </div>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                  29:41
                </span>
              </div>

              {/* Live Player vs Opponent Progress Bars */}
              <div className="px-4 py-2.5 bg-gray-900/70 border-b border-gray-800/80 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="font-semibold text-indigo-300">
                      {user?.username || 'You'} (C++)
                    </span>
                    <span className="font-mono text-emerald-400">
                      {simPhase === 'won' ? '5/5 Passed' : `${myProgress}%`}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-gray-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-500"
                      style={{ width: `${myProgress}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="font-semibold text-gray-400">
                      Opponent (Python)
                    </span>
                    <span className="font-mono text-gray-500">
                      {opponentProgress}%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-gray-800 overflow-hidden">
                    <div
                      className="h-full bg-amber-500/70 transition-all duration-500"
                      style={{ width: `${opponentProgress}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Animated C++ Code Area */}
              <div className="p-4 font-mono text-xs sm:text-[13px] leading-6 min-h-[290px] bg-[#0a0d14]">
                {DEMO_CODE_LINES.slice(0, visibleLines).map((line, idx) => (
                  <div key={idx} className="flex">
                    <span className="w-7 text-gray-600 select-none text-right pr-3">
                      {idx + 1}
                    </span>
                    <span className="text-gray-200 whitespace-pre">
                      {line}
                      {idx === visibleLines - 1 && simPhase === 'coding' && (
                        <span className="inline-block w-2 h-4 ml-0.5 bg-indigo-400 align-middle animate-cursor" />
                      )}
                    </span>
                  </div>
                ))}
              </div>

              {/* Simulated Judge0 Execution Bar */}
              <div className="px-4 py-3 bg-[#121725] border-t border-gray-800 flex items-center justify-between text-xs font-mono">
                {simPhase === 'coding' && (
                  <span className="text-gray-400">
                    ● Coding in Monaco Editor...
                  </span>
                )}
                {simPhase === 'running' && (
                  <span className="text-amber-300 animate-pulse">
                    ⚡ Judge0 executing 5/5 test cases...
                  </span>
                )}
                {simPhase === 'won' && (
                  <div className="flex items-center justify-between w-full">
                    <span className="text-emerald-400 font-bold">
                      ✓ Accepted (5/5) • Victory!
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                      +25 ELO
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="border-y border-gray-800 bg-gray-900/60 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {[
            { value: '1v1', label: 'Battle Mode' },
            { value: '20', label: 'DSA Problems' },
            { value: '100', label: 'Test Cases' },
            { value: 'Live', label: 'Socket.io Sync' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-bold font-mono text-indigo-400">
                {stat.value}
              </p>
              <p className="text-xs uppercase tracking-wider text-gray-400 mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-5xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-400">
            Arena Flow
          </span>
          <h2 className="text-3xl font-bold text-white mt-2">How it works</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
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
              className="card group border-gray-800 hover:border-indigo-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-950/30"
            >
              <div className="flex items-center justify-between mb-4">
                <p className="text-4xl font-black font-mono text-gray-800 group-hover:text-indigo-400 transition-colors">
                  {item.step}
                </p>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-gray-900 border border-gray-800 text-gray-400 group-hover:text-indigo-300 group-hover:border-indigo-500/30 transition-colors">
                  {item.tag}
                </span>
              </div>
              <h3 className="font-semibold text-gray-100 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* LOGGED-IN CTA CARD */}
      {isLoggedIn && (
        <section className="max-w-5xl mx-auto px-4 pb-20">
          <div className="card text-center bg-gradient-to-r from-indigo-950/60 via-indigo-900/25 to-cyan-950/40 border-indigo-700/50 py-10">
            <h3 className="text-2xl font-bold text-white mb-2">
              Ready to battle, {user?.username}?
            </h3>
            <p className="text-gray-300 mb-6 text-sm">
              Your current rating:{' '}
              <span className="text-indigo-400 font-mono font-bold">
                {user?.stats.rating}
              </span>
            </p>
            <Link to="/battle/create">
              <Button
                variant="primary"
                className="px-8 py-3 shadow-lg shadow-indigo-600/25"
              >
                Find a Battle →
              </Button>
            </Link>
          </div>
        </section>
      )}
    </div>
  )
}

export default Home