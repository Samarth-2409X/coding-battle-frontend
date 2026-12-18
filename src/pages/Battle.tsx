import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { connectSocket } from '../socket/socket'
import useAuthStore from '../store/authStore'
import useBattleStore from '../store/battleStore'
import api from '../api/axios'
import { Language, IBattleRoom, IRunResult } from '../types'
import CodeEditor from '../components/battle/CodeEditor'
import ProblemPanel from '../components/battle/ProblemPanel'
import PlayerCard from '../components/battle/PlayerCard'
import Timer from '../components/battle/Timer'
import Button from '../components/ui/Button'
import Loader from '../components/ui/Loader'

const LANGUAGE_IDS: Record<Language, number> = {
  javascript: 63,
  python: 71,
  cpp: 54,
  java: 62,
}

const LANGUAGES: Language[] = ['javascript', 'python', 'cpp', 'java']

const Battle = () => {
  const { roomCode } = useParams<{ roomCode: string }>()
  const navigate = useNavigate()
  const { user, token } = useAuthStore()
  const {
    room, problem, countdown, submissionResult, winner,
    myCode, myLanguage,
    setRoom, setProblem, setCountdown, setSubmissionResult, setWinner,
    setMyCode, setMyLanguage, resetBattle,
  } = useBattleStore()

  const [loading, setLoading] = useState(true)
  const [running, setRunning] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [runResult, setRunResult] = useState<IRunResult | null>(null)
  const [activeCase, setActiveCase] = useState<number>(0)
  const [isReady, setIsReady] = useState(false)
  const [roomError, setRoomError] = useState('')
  const [showWinnerScreen, setShowWinnerScreen] = useState(false)

  useEffect(() => {
    if (!token || !roomCode) return

    const socket = connectSocket(token)

    const fetchRoom = async () => {
      try {
        const res = await api.get(`/api/battles/${roomCode}`)
        const fetchedRoom: IBattleRoom = res.data.data.room
        setRoom(fetchedRoom)
        if (fetchedRoom.problem) {
          setProblem(fetchedRoom.problem)
          setMyCode((fetchedRoom.problem as any).starterCode?.javascript || '')
        }
      } catch (err: any) {
        setRoomError(err.response?.data?.message || 'Room not found')
      } finally {
        setLoading(false)
      }
    }

    fetchRoom()

    const joinRoom = () => {
      socket.emit('JOIN_ROOM', { roomCode })
    }

    if (socket.connected) {
      joinRoom()
    } else {
      socket.once('connect', joinRoom)
    }

    socket.on('ROOM_UPDATED', ({ room }) => {
      setRoom(room)
    })

    socket.on('PLAYER_JOINED', () => {
      api.get(`/api/battles/${roomCode}`)
        .then((res) => setRoom(res.data.data.room))
        .catch(console.error)
    })

    socket.on('PLAYER_LEFT', () => {
      api.get(`/api/battles/${roomCode}`)
        .then((res) => setRoom(res.data.data.room))
        .catch(console.error)
    })

    socket.on('COUNTDOWN', ({ seconds }: { seconds: number }) => {
      setCountdown(seconds)
    })

    socket.on('BATTLE_STARTED', ({ problem }: any) => {
      setProblem(problem)
      setMyCode(problem.starterCode?.javascript || '')
      setCountdown(null)
      api.get(`/api/battles/${roomCode}`)
        .then((res) => setRoom(res.data.data.room))
        .catch(console.error)
    })

    socket.on('SUBMISSION_RESULT', (result) => {
      // Ignore intermediate 'pending' status while Judge0 is still running
      if (result.status === 'pending') return
      setSubmissionResult(result)
      setSubmitting(false)
    })

    socket.on('BATTLE_FINISHED', ({ winnerId, winnerUsername }) => {
      setWinner({ winnerId, winnerUsername })
      setSubmitting(false)

      // Let the winner see the "Accepted" banner for 2.5s before showing the Victory screen
      if (winnerId === user?._id) {
        setTimeout(() => {
          setShowWinnerScreen(true)
        }, 2500)
      } else {
        setShowWinnerScreen(true)
      }
    })

    socket.on('ERROR', ({ message }: { message: string }) => {
      console.error('Socket error:', message)
      setSubmitting(false)
    })

    return () => {
      socket.off('connect', joinRoom)
      socket.emit('LEAVE_ROOM', { roomCode })
      socket.off('ROOM_UPDATED')
      socket.off('PLAYER_JOINED')
      socket.off('PLAYER_LEFT')
      socket.off('COUNTDOWN')
      socket.off('BATTLE_STARTED')
      socket.off('SUBMISSION_RESULT')
      socket.off('BATTLE_FINISHED')
      socket.off('ERROR')
      resetBattle()
    }
  }, [token, roomCode])

  const handleReady = () => {
    const socket = connectSocket(token!)
    socket.emit('PLAYER_READY', { roomCode })
    setIsReady(true)
  }

  const handleCodeChange = (code: string) => {
    setMyCode(code)
    const socket = connectSocket(token!)
    socket.emit('CODE_CHANGE', { roomCode, code, language: myLanguage })
  }

  const handleLanguageChange = (lang: Language) => {
    setMyLanguage(lang)
    if (problem) {
      setMyCode((problem.starterCode as any)[lang] || '')
    }
  }

  const handleRun = async () => {
    if (!problem) return
    setRunning(true)
    setRunResult(null)
    setActiveCase(0)

    try {
      const res = await api.post('/api/submissions/run', {
        problemId: problem._id,
        code: myCode,
        language: myLanguage,
      })
      const data: IRunResult = res.data.data.runResult
      setRunResult(data)

      const firstFailIdx = data.testResults?.findIndex((t) => !t.passed)
      if (firstFailIdx !== undefined && firstFailIdx !== -1) {
        setActiveCase(firstFailIdx)
      }
    } catch (err) {
      console.error('Battle run error:', err)
    } finally {
      setRunning(false)
    }
  }

  const handleSubmit = () => {
    if (!room || !problem) return
    setSubmitting(true)
    setRunResult(null)
    const socket = connectSocket(token!)
    socket.emit('SUBMIT_CODE', {
      roomCode,
      code: myCode,
      language: myLanguage,
      languageId: LANGUAGE_IDS[myLanguage as Language],
    })
  }

  if (loading) return <Loader text="Joining battle room..." />

  if (roomError || !room) {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-[#F8FAFC] flex items-center justify-center px-4">
        <div className="card text-center max-w-sm w-full space-y-4">
          <p className="text-4xl">😕</p>
          <h2 className="text-lg font-semibold text-[#0F172A]">
            {roomError || 'Room not found'}
          </h2>
          <p className="text-[#475569] text-sm">
            This room may have expired or the code is incorrect.
          </p>
          <Button fullWidth onClick={() => navigate('/battle/create')}>
            Go Back
          </Button>
        </div>
      </div>
    )
  }

  if (winner && showWinnerScreen) {
    const iWon = winner.winnerId === user?._id
    return (
      <div className="min-h-[calc(100vh-64px)] bg-[#F8FAFC] flex items-center justify-center px-4">
        <div className="card text-center max-w-md w-full space-y-5">
          <div className="text-6xl">{iWon ? '🏆' : '😔'}</div>
          <h1 className={`text-3xl font-bold ${iWon ? 'text-[#15803D]' : 'text-[#475569]'}`}>
            {iWon ? 'You Won!' : 'You Lost'}
          </h1>
          <p className="text-[#475569]">
            {iWon
              ? 'All test cases accepted! +25 rating points.'
              : `${winner.winnerUsername} solved it first.`}
          </p>
          <div className="flex gap-3 justify-center pt-2">
            <Button onClick={() => navigate('/battle/create')}>Play Again</Button>
            <Button variant="secondary" onClick={() => navigate('/leaderboard')}>
              Leaderboard
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (room.status === 'waiting' || room.status === 'countdown') {
    return (
      <div className="min-h-[calc(100vh-64px)] bg-[#F8FAFC] flex items-center justify-center px-4">
        <div className="card max-w-md w-full space-y-6">
          <div className="text-center">
            <p className="text-sm text-[#475569] mb-1">Room Code</p>
            <p className="text-4xl font-black font-mono text-[#15803D] tracking-widest">
              {room.roomCode}
            </p>
            <p className="text-xs text-[#64748B] mt-1">Share this with your opponent</p>
          </div>

          <div className="space-y-2">
            {room.players.map((player) => (
              <PlayerCard
                key={player.userId}
                player={player}
                isMe={player.userId === user?._id}
              />
            ))}
            {room.players.length < 2 && (
              <div className="flex items-center gap-3 px-4 py-3 rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] text-[#64748B] text-sm">
                <div className="w-8 h-8 rounded-full border-2 border-dashed border-[#CBD5E1] flex items-center justify-center text-[#94A3B8]">
                  ?
                </div>
                Waiting for opponent...
              </div>
            )}
          </div>

          {countdown !== null && (
            <div className="text-center">
              <p className="text-[#475569] text-sm mb-1">Battle starting in</p>
              <p className="text-6xl font-black text-[#15803D]">{countdown}</p>
            </div>
          )}

          {room.status === 'waiting' && room.players.length >= 2 && !isReady && (
            <Button fullWidth onClick={handleReady}>
              I'm Ready!
            </Button>
          )}

          {isReady && room.status === 'waiting' && (
            <div className="text-center text-[#15803D] text-sm font-medium">
              ✓ You're ready! Waiting for opponent...
            </div>
          )}
        </div>
      </div>
    )
  }

  const activeRunCase = runResult?.testResults?.[activeCase]

  return (
    <div className="h-[calc(100vh-64px)] flex flex-col bg-[#F8FAFC]">
      <div className="flex items-center justify-between px-4 py-2 bg-white border-b border-[#E5E7EB] shrink-0">
        <div className="flex items-center gap-3">
          {room.players.map((player) => (
            <PlayerCard
              key={player.userId}
              player={player}
              isMe={player.userId === user?._id}
            />
          ))}
        </div>

        {room.startedAt && (
          <Timer startedAt={room.startedAt} timeLimit={room.timeLimit} />
        )}

        <div className="flex items-center gap-2">
          <select
            value={myLanguage}
            onChange={(e) => handleLanguageChange(e.target.value as Language)}
            disabled={running || submitting}
            className="bg-white border border-[#E5E7EB] text-[#0F172A] text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#16A34A]"
          >
            {LANGUAGES.map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>

          <Button
            onClick={handleRun}
            loading={running}
            disabled={submitting || !problem}
            variant="secondary"
          >
            ▶ Run
          </Button>

          <Button
            onClick={handleSubmit}
            loading={submitting}
            disabled={running || !problem}
            variant="primary"
          >
            Submit
          </Button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden min-h-0">
        <div className="w-2/5 border-r border-[#E5E7EB] bg-white overflow-y-auto">
          {problem
            ? <ProblemPanel problem={problem} />
            : <div className="flex items-center justify-center h-full text-[#64748B] text-sm">Loading problem...</div>
          }
        </div>

        <div className="flex-1 flex flex-col min-w-0 min-h-0 bg-[#F8FAFC]">
          <div className="flex-1 min-h-0 p-3">
            {problem
              ? <CodeEditor code={myCode} language={myLanguage as Language} onChange={handleCodeChange} />
              : <div className="h-full flex items-center justify-center text-[#64748B] text-sm">Waiting for problem...</div>
            }
          </div>

          {/* Sample Test Run Console (Private to current player) */}
          {runResult && (
            <div className="border-t border-[#E5E7EB] bg-white p-4 shrink-0 max-h-64 overflow-y-auto">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`text-sm font-bold capitalize ${
                      runResult.status === 'accepted'
                        ? 'text-[#15803D]'
                        : 'text-red-600'
                    }`}
                  >
                    {runResult.status === 'accepted'
                      ? '✓ Sample Cases Passed'
                      : `✗ ${runResult.status.replace(/_/g, ' ')}`}
                  </span>
                  <span className="text-xs text-[#475569] bg-[#F8FAFC] border border-[#E5E7EB] px-2 py-0.5 rounded">
                    {runResult.passedTestCases}/{runResult.totalTestCases} sample cases
                  </span>
                  {runResult.executionTime !== undefined && (
                    <span className="text-xs text-[#475569]">
                      {Math.round(runResult.executionTime)} ms
                    </span>
                  )}
                </div>

                <button
                  onClick={() => setRunResult(null)}
                  className="text-xs text-[#64748B] hover:text-[#0F172A]"
                >
                  Close ✕
                </button>
              </div>

              <div className="flex gap-2 flex-wrap mb-3">
                {runResult.testResults.map((t, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveCase(i)}
                    className={`flex items-center gap-1.5 text-xs px-2.5 py-1 rounded font-medium transition ${
                      activeCase === i
                        ? 'bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0]'
                        : 'bg-[#F8FAFC] text-[#475569] hover:bg-gray-100 border border-[#E5E7EB]'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        t.passed ? 'bg-[#16A34A]' : 'bg-red-500'
                      }`}
                    />
                    Case {i + 1}
                  </button>
                ))}
              </div>

              {activeRunCase && (
                <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                  <div>
                    <div className="text-[#475569] font-sans mb-1">Input</div>
                    <pre className="bg-[#F8FAFC] border border-[#E5E7EB] rounded p-2 text-[#0F172A] overflow-x-auto">
                      {activeRunCase.input}
                    </pre>
                  </div>
                  <div>
                    <div className="text-[#475569] font-sans mb-1">
                      {activeRunCase.passed ? 'Output' : 'Output / Error'}
                    </div>
                    <pre
                      className={`rounded p-2 border overflow-x-auto whitespace-pre-wrap ${
                        activeRunCase.passed
                          ? 'bg-[#F8FAFC] border-[#E5E7EB] text-[#0F172A]'
                          : 'bg-red-50 border-red-200 text-red-700'
                      }`}
                    >
                      {activeRunCase.actualOutput}
                    </pre>
                  </div>
                  <div>
                    <div className="text-[#475569] font-sans mb-1">Expected</div>
                    <pre className="bg-[#F0FDF4] border border-[#BBF7D0] rounded p-2 text-[#15803D] overflow-x-auto whitespace-pre-wrap">
                      {activeRunCase.expectedOutput}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Official Battle Submission Banner */}
          {submissionResult &&
            submissionResult.userId === user?._id &&
            submissionResult.status !== 'pending' && (
              <div
                className={`border-t px-4 py-3 flex items-center justify-between shrink-0 ${
                  submissionResult.status === 'accepted'
                    ? 'bg-[#F0FDF4] border-[#BBF7D0]'
                    : 'bg-red-50 border-red-200'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`font-bold text-base ${
                      submissionResult.status === 'accepted'
                        ? 'text-[#15803D]'
                        : 'text-red-600'
                    }`}
                  >
                    {submissionResult.status === 'accepted'
                      ? '✓ Accepted'
                      : `✗ ${submissionResult.status.replace(/_/g, ' ')}`}
                  </span>
                  <span className="text-[#334155] text-sm">
                    {submissionResult.passedCases}/{submissionResult.total} test cases passed
                  </span>
                </div>

                {winner && !showWinnerScreen && (
                  <button
                    onClick={() => setShowWinnerScreen(true)}
                    className="text-xs bg-[#15803D] hover:bg-[#166534] text-white px-3 py-1.5 rounded-lg font-medium"
                  >
                    View Match Result →
                  </button>
                )}
              </div>
            )}
        </div>
      </div>
    </div>
  )
}

export default Battle