import { Link } from 'react-router-dom'
import { motion, type Variants } from 'framer-motion'
import useAuthStore from '../store/authStore'

const HERO_WORDS = [
  {
    text: 'CODE',
    className:
      'bg-gradient-to-b from-[#0F172A] via-[#1E293B] to-[#475569] bg-clip-text text-transparent',
  },
  {
    text: 'CLASH',
    className:
      'bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#059669] bg-clip-text text-transparent drop-shadow-[0_6px_24px_rgba(22,163,74,0.22)]',
  },
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
}

const letterVariants: Variants = {
  hidden: { opacity: 0, y: 36, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
}

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
}

const Home = () => {
  const { isLoggedIn, user } = useAuthStore()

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
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#F8FAFC] via-white to-[#F0FDF4]/60 border border-[#E5E7EB] p-6 sm:p-8 shadow-sm"
            >
              {/* Subtle decorative glow */}
              <div className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#16A34A]/10 blur-3xl" />

              <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="space-y-2">
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
                    Welcome back,{' '}
                    <span className="bg-gradient-to-r from-[#15803D] to-[#059669] bg-clip-text text-transparent">
                      {user?.username}
                    </span>
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link to="/battle/create">
                    <button className="group inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white rounded-full bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#059669] shadow-[0_8px_20px_-6px_rgba(22,163,74,0.45)] hover:shadow-[0_10px_24px_-6px_rgba(22,163,74,0.6)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="w-4 h-4 transition-transform duration-200 group-hover:scale-110"
                      >
                        <path d="M11.983 1.907a.75.75 0 0 0-1.292-.657l-8.5 9.5A.75.75 0 0 0 2.75 12h6.572l-1.305 6.093a.75.75 0 0 0 1.292.657l8.5-9.5A.75.75 0 0 0 17.25 8h-6.572l1.305-6.093Z" />
                      </svg>
                      New Battle
                    </button>
                  </Link>
                  <Link to="/problems">
                    <button className="inline-flex items-center px-5 py-2.5 text-sm font-semibold text-[#0F172A] rounded-full bg-white border border-[#E5E7EB] shadow-sm hover:border-[#0F172A] hover:bg-[#F8FAFC] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer">
                      Practice (20)
                    </button>
                  </Link>
                  <Link to="/leaderboard">
                    <button className="inline-flex items-center gap-1 px-5 py-2.5 text-sm font-medium text-[#475569] rounded-full bg-white/80 border border-[#E5E7EB] hover:text-[#15803D] hover:border-[#BBF7D0] hover:bg-[#F0FDF4] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer">
                      Leaderboard →
                    </button>
                  </Link>
                </div>
              </div>

              {/* Staggered Animated Metric Cards */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
                  },
                }}
                className="relative grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mt-7"
              >
                {[
                  {
                    label: 'ELO Rating',
                    value: rating,
                    sub: '+25 / -15 per match',
                    accent: 'text-[#15803D]',
                    dot: 'bg-[#15803D]',
                  },
                  {
                    label: 'Victories',
                    value: wins,
                    sub: '1v1 arena wins',
                    accent: 'text-[#16A34A]',
                    dot: 'bg-[#16A34A]',
                  },
                  {
                    label: 'Total Battles',
                    value: totalBattles,
                    sub: 'Completed duels',
                    accent: 'text-[#0F172A]',
                    dot: 'bg-[#64748B]',
                  },
                  {
                    label: 'Win Rate',
                    value: winRate,
                    sub: 'All-time accuracy',
                    accent: 'text-[#0F172A]',
                    dot: 'bg-[#0F172A]',
                  },
                ].map((metric) => (
                  <motion.div
                    key={metric.label}
                    variants={{
                      hidden: { opacity: 0, y: 16 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: 0.5,
                          ease: [0.22, 1, 0.36, 1] as const,
                        },
                      },
                    }}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    className="group rounded-xl bg-white border border-[#E5E7EB] p-5 shadow-sm hover:shadow-md hover:border-[#16A34A]/60 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-medium text-[#64748B]">
                        {metric.label}
                      </p>
                      <span
                        className={`w-2 h-2 rounded-full ${metric.dot} opacity-60 group-hover:opacity-100 transition-opacity`}
                      />
                    </div>
                    <p
                      className={`mt-2 text-2xl sm:text-3xl font-extrabold font-mono tabular-nums ${metric.accent}`}
                    >
                      {metric.value}
                    </p>
                    <p className="mt-1.5 text-[11px] font-mono text-[#64748B]">
                      {metric.sub}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </section>
        )}

        {/* HERO SECTION */}
        <section
          className={`${
            isLoggedIn
              ? 'pt-14 pb-16 lg:pt-20 lg:pb-24'
              : 'pt-20 pb-24 lg:pt-28 lg:pb-32'
          }`}
        >
          <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
            {/* Giant Staggered "CODE CLASH" Display Title */}
            <motion.h1
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              style={{ fontFamily: "'Syne', sans-serif" }}
              className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-7 text-6xl sm:text-8xl lg:text-[132px] font-extrabold leading-[0.9] tracking-[-0.04em] uppercase select-none"
            >
              {HERO_WORDS.map((word) => (
                <span key={word.text} className="inline-flex">
                  {word.text.split('').map((char, index) => (
                    <motion.span
                      key={`${word.text}-${index}`}
                      variants={letterVariants}
                      className={`inline-block ${word.className}`}
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              ))}
            </motion.h1>

            <motion.p
              custom={0.95}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              className="mt-7 text-base sm:text-lg lg:text-xl text-[#475569] max-w-2xl leading-relaxed"
            >
              Head-to-head coding battles in real time, write fast, solve clean,
              climb the ranks.
            </motion.p>

            <motion.div
              custom={1.1}
              initial="hidden"
              animate="visible"
              variants={fadeUpVariants}
              className="flex flex-wrap items-center justify-center gap-4 mt-10"
            >
              {isLoggedIn ? (
                <>
                  <Link to="/battle/create">
                    <button className="group relative inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-base font-semibold text-white rounded-full bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#059669] shadow-[0_10px_28px_-6px_rgba(22,163,74,0.45)] hover:shadow-[0_14px_34px_-6px_rgba(22,163,74,0.6)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer overflow-hidden">
                      <span className="relative z-10">Start Battle</span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      >
                        <path
                          fillRule="evenodd"
                          d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                  </Link>
                  <Link to="/problems">
                    <button className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-[#0F172A] rounded-full bg-white border border-[#CBD5E1] shadow-sm hover:border-[#0F172A] hover:bg-[#F8FAFC] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer">
                      Browse Problems
                    </button>
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/register">
                    <button className="group relative inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-base font-semibold text-white rounded-full bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#059669] shadow-[0_10px_28px_-6px_rgba(22,163,74,0.45)] hover:shadow-[0_14px_34px_-6px_rgba(22,163,74,0.6)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer overflow-hidden">
                      <span className="relative z-10">Get Started</span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="relative z-10 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      >
                        <path
                          fillRule="evenodd"
                          d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                  </Link>
                  <Link to="/login">
                    <button className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold text-[#0F172A] rounded-full bg-white border border-[#CBD5E1] shadow-sm hover:border-[#0F172A] hover:bg-[#F8FAFC] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer">
                      Login
                    </button>
                  </Link>
                </>
              )}
            </motion.div>
          </div>
        </section>

        {/* FEATURES SECTION (Alternating Left / Right Showcase) */}
        <section className="pb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-[#15803D] bg-[#F0FDF4] border border-[#BBF7D0] px-3 py-1 rounded-full">
              FEATURES
            </span>
            <h2
              style={{ fontFamily: "'Syne', sans-serif" }}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] mt-4 tracking-tight"
            >
              Everything you need to{' '}
              <span className="bg-gradient-to-r from-[#15803D] to-[#059669] bg-clip-text text-transparent">
                battle &amp; improve
              </span>
            </h2>
          </div>

          <div className="space-y-16 lg:space-y-24">
            {[
              {
                tag: '1V1 ROOMS',
                title: 'Instant Battle Rooms',
                desc: 'Spin up a private duel in seconds with a custom time limit, or jump straight into a friend’s match using their unique 6-character code.',
                points: [
                  'Customizable match timers (e.g., 30 minutes)',
                  'Seamless Create or Join room workflow',
                  'Real-time lobby sync powered by Socket.io',
                ],
                image: '/battle-room.png',
                alt: 'Battle Room creation and join interface',
              },
              {
                tag: 'LIVE MATCHMAKING',
                title: 'Shareable Room Codes',
                desc: 'No complex setup or waiting queues. Share your generated room code and watch the match kick off the instant your opponent connects.',
                points: [
                  'Auto-generated 6-character invite code',
                  'Live waiting state indicator',
                  'Simultaneous problem reveal for fair duels',
                ],
                image: '/room-code.png',
                alt: 'Room code waiting screen',
              },
              {
                tag: 'MONACO EDITOR',
                title: 'Built-In Pro Code Editor',
                desc: 'Write, test, and submit your solutions inside a distraction-free split-screen workspace featuring constraints, examples, and multi-language support.',
                points: [
                  'Syntax highlighting for C++, Python, Java & JS',
                  'One-click Run and Judge0-powered Submit',
                  'Clear constraints, tags, and sample cases',
                ],
                image: '/editor.png',
                alt: 'Monaco code editor with problem statement',
              },
              {
                tag: 'PRACTICE ARENA',
                title: 'Curated DSA Problem Bank',
                desc: 'Sharpen your speed between battles. Search through 20+ handpicked problems and filter instantly by Easy, Medium, or Hard difficulty.',
                points: [
                  'Fast search across problem titles & topics',
                  'Topic tags like Arrays, Stack, DP & Two-Pointers',
                  'Color-coded difficulty tiers for targeted practice',
                ],
                image: '/problems.png',
                alt: 'Problems list with search and difficulty filters',
              },
              {
                tag: 'ELO RANKINGS',
                title: 'Competitive Global Leaderboard',
                desc: 'Every 1v1 duel updates your ELO rating automatically. Track your climb against the top coders with live win rates and battle counts.',
                points: [
                  'Dynamic ELO system (+25 win / -15 loss)',
                  'Live win rate, total battles & victory tracking',
                  'Highlighted row so you can always spot your rank',
                ],
                image: '/leaderboard.png',
                alt: 'Global leaderboard table showing player rankings',
              },
              {
                tag: 'PLAYER STATS',
                title: 'Personal Profile & History',
                desc: 'Keep tabs on your competitive journey from one clean dashboard—complete with your current rating, win percentage, and recent submissions.',
                points: [
                  'At-a-glance rating, battles, wins & win rate',
                  'Member join date and account overview',
                  'Recent submissions feed to review your progress',
                ],
                image: '/profile.png',
                alt: 'User profile page with rating and stats',
              },
            ].map((feature, idx) => {
              const isReversed = idx % 2 === 1
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 36 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1] as const,
                  }}
                  className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center"
                >
                  {/* Image Side */}
                  <div
                    className={`lg:col-span-7 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <motion.div
                      whileHover={{ y: -6 }}
                      transition={{ duration: 0.25 }}
                      className="group relative max-w-lg mx-auto rounded-2xl p-2 bg-gradient-to-br from-[#F8FAFC] to-[#F0FDF4]/60 border border-[#E5E7EB] shadow-md hover:shadow-xl hover:border-[#16A34A]/50 transition-shadow"
                    >
                      <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white">
                        <img
                          src={feature.image}
                          alt={feature.alt}
                          className="w-full max-h-[380px] object-contain mx-auto transition-transform duration-500 group-hover:scale-[1.02]"
                          loading="lazy"
                        />
                      </div>
                    </motion.div>
                  </div>

                  {/* Text Side */}
                  <div
                    className={`lg:col-span-5 space-y-5 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#15803D] bg-[#F0FDF4] border border-[#BBF7D0] px-3 py-1 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                      {feature.tag}
                    </span>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
                      {feature.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                      {feature.desc}
                    </p>

                    <ul className="space-y-2.5 pt-1">
                      {feature.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-[#334155]"
                        >
                          <span className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0] shrink-0">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                              className="w-3 h-3"
                            >
                              <path
                                fillRule="evenodd"
                                d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* LOGGED-IN QUICK-LAUNCH BANNER */}
        {isLoggedIn && (
          <section className="pb-20">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1] as const,
              }}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] p-8 sm:p-12 text-white shadow-xl"
            >
              {/* Subtle green ambient glows */}
              <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#16A34A]/25 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#059669]/20 blur-3xl" />

              <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="space-y-3 max-w-xl">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#4ADE80] bg-[#16A34A]/15 border border-[#16A34A]/30 px-3 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] animate-pulse" />
                    <span>LIVE ARENA</span>
                  </div>
                  <h3
                    style={{ fontFamily: "'Syne', sans-serif" }}
                    className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight"
                  >
                    Ready for your next match,{' '}
                    <span className="bg-gradient-to-r from-[#4ADE80] to-[#34D399] bg-clip-text text-transparent">
                      {user?.username}
                    </span>
                    ?
                  </h3>
                  <p className="text-sm sm:text-base text-[#CBD5E1]">
                    Current rating:{' '}
                    <span className="font-mono font-bold text-[#4ADE80] tabular-nums">
                      {rating} ELO
                    </span>{' '}
                    - Challenge a friend or climb the leaderboard.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <Link to="/battle/create">
                    <button className="group inline-flex items-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-white rounded-full bg-gradient-to-r from-[#15803D] via-[#16A34A] to-[#059669] shadow-[0_10px_28px_-6px_rgba(22,163,74,0.55)] hover:shadow-[0_14px_34px_-6px_rgba(22,163,74,0.75)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer">
                      <span>Find a Battle</span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      >
                        <path
                          fillRule="evenodd"
                          d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>
                  </Link>
                  <Link to="/problems">
                    <button className="inline-flex items-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white rounded-full bg-white/10 border border-white/20 hover:bg-white/20 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer">
                      Practice
                    </button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </section>
        )}
      </div>

      {/* FOOTER */}
      <footer className="border-t border-[#E5E7EB] bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7] border border-[#BBF7D0] flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                fill="currentColor"
                className="text-[#15803D]"
                viewBox="0 0 16 16"
              >
                <path d="M10.478 1.647a.5.5 0 1 0-.956-.294l-4 13a.5.5 0 0 0 .956.294zM4.854 4.146a.5.5 0 0 1 0 .708L1.707 8l3.147 3.146a.5.5 0 0 1-.708.708l-3.5-3.5a.5.5 0 0 1 0-.708l3.5-3.5a.5.5 0 0 1 .708 0m6.292 0a.5.5 0 0 0 0 .708L14.293 8l-3.147 3.146a.5.5 0 0 0 .708.708l3.5-3.5a.5.5 0 0 0 0-.708l-3.5-3.5a.5.5 0 0 0-.708 0" />
              </svg>
            </div>
            <span
              style={{ fontFamily: "'Syne', sans-serif" }}
              className="text-sm font-extrabold tracking-tight bg-gradient-to-r from-[#0F172A] to-[#15803D] bg-clip-text text-transparent"
            >
              CodeClash
            </span>
          </Link>

          {/* Social Links + Copyright */}
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-[#475569]">
            <a
              href="https://github.com/Samarth-2409X"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#0F172A] transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="15"
                height="15"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
              </svg>
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/samarth-shirahatti/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#15803D] transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="15"
                height="15"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
              </svg>
              <span>LinkedIn</span>
            </a>

            <span className="text-[#94A3B8]">•</span>

            <p className="font-normal text-[#64748B]">
              © {new Date().getFullYear()} CodeClash Arena
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home