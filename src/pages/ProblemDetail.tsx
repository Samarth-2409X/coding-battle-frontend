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
    return <div className="text-center py-20 text-[#64748B]">Problem not found.</div>
  }

  const activeResult: any = result?.testResults?.[activeCase]
  const isBusy = running || submitting

  return (
    <div className="h-[calc(100vh-64px)] flex flex-col bg-[#F8FAFC]">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#E5E7EB] bg-white shrink-0">
        <div className="flex items-center gap-3">
          <h1 className="font-semibold text-[#0F172A] text-sm">{problem.title}</h1>
          <DifficultyBadge difficulty={problem.difficulty} />
        </div>

        <div className="flex items-center gap-3">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
            disabled={isBusy}
            className="bg-white border border-[#E5E7EB] text-[#0F172A] text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#16A34A]"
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
        <div className="w-2/5 border-r border-[#E5E7EB] bg-white overflow-y-auto">
          <ProblemPanel problem={problem} />
        </div>

        {/* Right Panel: Monaco Editor + LeetCode Result Console */}
        <div className="flex-1 flex flex-col min-w-0 min-h-0 bg-[#F8FAFC]">
          <div className="flex-1 min-h-0 p-3">
            <CodeEditor code={code} language={language} onChange={setCode} />
          </div>

          {submitError && (
            <div className="border-t border-red-200 bg-red-50 p-4 text-sm text-red-700 shrink-0">
              {submitError}
            </div>
          )}

          {result && (
            <div className="border-t border-[#E5E7EB] bg-white p-4 shrink-0 max-h-72 overflow-y-auto">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`text-lg font-bold capitalize ${
                      result.status === 'accepted'
                        ? executionMode === 'run'
                          ? 'text-[#16A34A]'
                          : 'text-[#15803D]'
                        : 'text-red-600'
                    }`}
                  >
                    {result.status === 'accepted'
                      ? executionMode === 'run'
                        ? 'Sample Cases Passed'
                        : 'Accepted'
                      : result.status.replace(/_/g, ' ')}
                  </span>

                  <span className="text-xs text-[#475569] bg-[#F8FAFC] border border-[#E5E7EB] px-2.5 py-1 rounded-md">
                    {result.passedTestCases}/{result.totalTestCases}{' '}
                    {executionMode === 'run' ? 'sample' : ''} testcases passed
                  </span>

                  {result.executionTime !== undefined && (
                    <span className="text-xs text-[#475569]">
                      Runtime:{' '}
                      <strong className="text-[#0F172A]">
                        {Math.round(result.executionTime)} ms
                      </strong>
                    </span>
                  )}
                </div>

                <button
                  onClick={() => setResult(null)}
                  className="text-xs text-[#64748B] hover:text-[#0F172A]"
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
                              ? 'bg-[#F0FDF4] text-[#15803D] border border-[#BBF7D0]'
                              : 'bg-[#F8FAFC] text-[#475569] hover:bg-gray-100 border border-[#E5E7EB]'
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${
                              t.passed ? 'bg-[#16A34A]' : 'bg-red-500'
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
                        <div className="text-[#475569] font-sans font-medium mb-1">
                          Input
                        </div>
                        <pre className="bg-[#F8FAFC] border border-[#E5E7EB] rounded-lg p-2.5 text-[#0F172A] overflow-x-auto">
                          {activeResult.input}
                        </pre>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <div className="text-[#475569] font-sans font-medium mb-1">
                            {activeResult.passed
                              ? 'Output'
                              : 'Your Output / Error'}
                          </div>
                          <pre
                            className={`rounded-lg p-2.5 border overflow-x-auto whitespace-pre-wrap ${
                              activeResult.passed
                                ? 'bg-[#F8FAFC] border-[#E5E7EB] text-[#0F172A]'
                                : 'bg-red-50 border-red-200 text-red-700'
                            }`}
                          >
                            {activeResult.actualOutput}
                          </pre>
                        </div>

                        <div>
                          <div className="text-[#475569] font-sans font-medium mb-1">
                            Expected
                          </div>
                          <pre className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-lg p-2.5 text-[#15803D] overflow-x-auto whitespace-pre-wrap">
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