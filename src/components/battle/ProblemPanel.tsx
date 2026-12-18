import { IProblem } from '../../types'
import { DifficultyBadge } from '../ui/Badge'

interface ProblemPanelProps {
  problem: IProblem
}

const ProblemPanel = ({ problem }: ProblemPanelProps) => {
  return (
    <div className="h-full overflow-y-auto p-5 space-y-5 bg-white">

     
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-lg font-bold text-[#0F172A]">{problem.title}</h2>
        <DifficultyBadge difficulty={problem.difficulty} />
      </div>

      
      {problem.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {problem.tags.map((tag) => (
            <span key={tag} className="text-xs bg-gray-100 text-gray-700 px-2.5 py-0.5 rounded-md font-medium">
              {tag}
            </span>
          ))}
        </div>
      )}

      
      <div>
        <p className="text-[#334155] text-sm leading-relaxed whitespace-pre-line">
          {problem.description}
        </p>
      </div>

    
      {problem.constraints && (
        <div>
          <h3 className="text-sm font-semibold text-[#0F172A] mb-2">Constraints</h3>
          <p className="text-sm text-[#334155] font-mono bg-[#F8FAFC] border border-[#E5E7EB] rounded-lg p-3">
            {problem.constraints}
          </p>
        </div>
      )}

      
      {problem.examples.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-[#0F172A] mb-3">Examples</h3>
          <div className="space-y-3">
            {problem.examples.map((ex, i) => (
              <div key={i} className="bg-[#F8FAFC] border border-[#E5E7EB] rounded-lg p-3.5 space-y-2 text-sm font-mono">
                <div>
                  <span className="text-[#64748B]">Input: </span>
                  <span className="text-[#0F172A]">{ex.input}</span>
                </div>
                <div>
                  <span className="text-[#64748B]">Output: </span>
                  <span className="text-[#15803D] font-semibold">{ex.output}</span>
                </div>
                {ex.explanation && (
                  <div>
                    <span className="text-[#64748B]">Explanation: </span>
                    <span className="text-[#475569] font-sans">{ex.explanation}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ProblemPanel
