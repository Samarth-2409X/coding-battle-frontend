import { Link } from 'react-router-dom'
import { IProblem } from '../../types'
import { DifficultyBadge } from '../ui/Badge'

interface ProblemCardProps {
  problem: IProblem
}

const ProblemCard = ({ problem }: ProblemCardProps) => {
  return (
    <Link
      to={`/problems/${problem._id}`}
      className="group block card hover:border-[#16A34A] transition-colors"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-[#0F172A] group-hover:text-[#15803D] truncate mb-1 transition-colors">
            {problem.title}
          </h3>
          <p className="text-sm text-[#475569] line-clamp-2">
            {problem.description}
          </p>
        </div>
        <DifficultyBadge difficulty={problem.difficulty} />
      </div>

      
      {problem.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {problem.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="text-xs bg-gray-100 text-gray-700 px-2.5 py-0.5 rounded-md font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </Link>
  )
}

export default ProblemCard
