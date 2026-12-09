import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api/axios'
import { IProblem, Language, ISubmission } from '../types'
import CodeEditor from '../components/battle/CodeEditor'
import ProblemPanel from '../components/battle/ProblemPanel'
import Button from '../components/ui/Button'
import Loader from '../components/ui/Loader'
import { DifficultyBadge } from '../components/ui/Badge'

const LANGUAGES: Language[] = ['javascript', 'python', 'cpp', 'java']
const LANGUAGE_IDS: Record<Language, number> = {
  javascript: 63,
  python: 71,
  cpp: 54,
  java: 62,
}

const ProblemDetail = () => {
  const { id } = useParams<{ id: string }>()
  const [problem, setProblem] = useState<IProblem | null>(null)
  const [loading, setLoading] = useState(true)
  const [language, setLanguage] = useState<Language>('javascript')
  const [code, setCode] = useState('')
  const [running, setRunning] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState<ISubmission | null>(null)
  const [executionMode, setExecutionMode] = useState<'run' | 'submit' | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [activeCase, setActiveCase] = useState<number>(0)

  useEffect(() => {
    fetchProblem()
  }, [id])

  useEffect(() => {
    if (problem) {
      setCode(problem.starterCode[language] || '')
    }
  }, [language, problem])

  const fetchProblem = async () => {
    try {
      const res = await api.get(`/api/problems/${id}`)
      setProblem(res.data.data.problem)
      setCode(res.data.data.problem.starterCode.javascript || '')
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleRun = async () => {
    if (!problem) return
    setRunning(true)
    setResult(null)
    setSubmitError(null)
    setActiveCase(0)
    setExecutionMode('run')

    try {
      const res = await api.post('/api/submissions/run', {
        problemId: problem._id,
        code,
        language,
      })
      const runData = res.data.data.runResult
      setResult(runData)

      const firstFailIdx = runData.testResults?.findIndex((t: any) => !t.passed)
      if (firstFailIdx !== undefined && firstFailIdx !== -1) {
        setActiveCase(firstFailIdx)
      }
    } catch (err: any) {
      console.error('Run error:', err)
      setSubmitError(
        err.response?.data?.message || 'Failed to run sample test cases.'
      )
    } finally {
      setRunning(false)
    }
  }

  const handleSubmit = async () => {
    if (!problem) return
    setSubmitting(true)
    setResult(null)
    setSubmitError(null)
    setActiveCase(0)
    setExecutionMode('submit')

    try {
      const res = await api.post('/api/submissions', {
        problemId: problem._id,
        code,
        language,
        languageId: LANGUAGE_IDS[language],
      })
      const submissionData: ISubmission = res.data.data.submission
      setResult(submissionData)

      const firstFailIdx = submissionData.testResults?.findIndex((t) => !t.passed)
      if (firstFailIdx !== undefined && firstFailIdx !== -1) {
        setActiveCase(firstFailIdx)
      }
    } catch (err: any) {
      console.error('Submission error:', err)
      setSubmitError(
        err.response?.data?.message || 'Submission failed. Please try again.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <Loader text="Loading problem..." />
  if (!problem) {
    return <div className="text-center py-20 text-gray-500">Problem not found.</div>
  }

  const activeResult: any = result?.testResults?.[activeCase]
  const isBusy = running || submitting

  return (
    <div className="h-[calc(100vh-64px)] flex flex-col">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800 bg-gray-900 shrink-0">
        <div className="flex items-center gap-3">
          <h1 className="font-semibold text-gray-100 text-sm">{problem.title}</h1>
          <DifficultyBadge difficulty={problem.difficulty} />
        </div>

        <div className="flex items-center gap-3">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
            disabled={isBusy}
            className="bg-gray-800 border border-gray-700 text-gray-200 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-indigo-500"
          >
            {LANGUAGES.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>

          <Button
            onClick={handleRun}
            loading={running}
            disabled={submitting}
            variant="secondary"
          >
            Run
          </Button>

          <Button
            onClick={handleSubmit}
            loading={submitting}
            disabled={running}
            variant="primary"
          >
            Submit
          </Button>
        </div>
      </div>

      {/* Main Split View */}
      <div className="flex-1 flex overflow-hidden min-h-0">
        {/* Left Panel: Problem Statement */}
        <div className="w-2/5 border-r border-gray-800 overflow-y-auto">
          <ProblemPanel problem={problem} />
        </div>

        {/* Right Panel: Monaco Editor + LeetCode Result Console */}
        <div className="flex-1 flex flex-col min-w-0 min-h-0">
          <div className="flex-1 min-h-0 p-3">
            <CodeEditor code={code} language={language} onChange={setCode} />
          </div>

          {submitError && (
            <div className="border-t border-red-800 bg-red-950/60 p-4 text-sm text-red-300 shrink-0">
              {submitError}
            </div>
          )}

          {result && (
            <div className="border-t border-gray-800 bg-gray-900 p-4 shrink-0 max-h-72 overflow-y-auto">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`text-lg font-bold capitalize ${
                      result.status === 'accepted'
                        ? executionMode === 'run'
                          ? 'text-emerald-400'
                          : 'text-green-400'
                        : 'text-red-400'
                    }`}
                  >
                    {result.status === 'accepted'
                      ? executionMode === 'run'
                        ? 'Sample Cases Passed'
                        : 'Accepted'
                      : result.status.replace(/_/g, ' ')}
                  </span>

                  <span className="text-xs text-gray-400 bg-gray-800 px-2.5 py-1 rounded-md">
                    {result.passedTestCases}/{result.totalTestCases}{' '}
                    {executionMode === 'run' ? 'sample' : ''} testcases passed
                  </span>

                  {result.executionTime !== undefined && (
                    <span className="text-xs text-gray-400">
                      Runtime:{' '}
                      <strong className="text-gray-200">
                        {Math.round(result.executionTime)} ms
                      </strong>
                    </span>
                  )}
                </div>

                <button
                  onClick={() => setResult(null)}
                  className="text-xs text-gray-400 hover:text-gray-200"
                >
                  Close ✕
                </button>
              </div>

              {result.testResults && result.testResults.length > 0 && (
                <>
                  <div className="flex gap-2 flex-wrap mb-4">
                    {result.testResults.map((t: any, i: number) => {
                      const isSelected = activeCase === i
                      return (
                        <button
                          key={i}
                          onClick={() => setActiveCase(i)}
                          className={`flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg font-medium transition ${
                            isSelected
                              ? 'bg-gray-800 text-white border border-gray-600'
                              : 'bg-gray-800/40 text-gray-400 hover:bg-gray-800/70 border border-transparent'
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${
                              t.passed ? 'bg-green-400' : 'bg-red-400'
                            }`}
                          />
                          Case {(t.testCaseIndex ?? i) + 1}
                        </button>
                      )
                    })}
                  </div>

                  {activeResult && (
                    <div className="space-y-3 text-xs font-mono">
                      <div>
                        <div className="text-gray-400 font-sans font-medium mb-1">
                          Input
                        </div>
                        <pre className="bg-gray-800/80 border border-gray-700/70 rounded-lg p-2.5 text-gray-200 overflow-x-auto">
                          {activeResult.input}
                        </pre>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <div className="text-gray-400 font-sans font-medium mb-1">
                            {activeResult.passed
                              ? 'Output'
                              : 'Your Output / Error'}
                          </div>
                          <pre
                            className={`rounded-lg p-2.5 border overflow-x-auto whitespace-pre-wrap ${
                              activeResult.passed
                                ? 'bg-gray-800/80 border-gray-700/70 text-gray-200'
                                : 'bg-red-950/40 border-red-800/60 text-red-300'
                            }`}
                          >
                            {activeResult.actualOutput}
                          </pre>
                        </div>

                        <div>
                          <div className="text-gray-400 font-sans font-medium mb-1">
                            Expected
                          </div>
                          <pre className="bg-gray-800/80 border border-gray-700/70 rounded-lg p-2.5 text-green-300 overflow-x-auto whitespace-pre-wrap">
                            {activeResult.expectedOutput}
                          </pre>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProblemDetail