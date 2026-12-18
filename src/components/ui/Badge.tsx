import { Difficulty } from '../../types'

interface BadgeProps {
  label: string
  variant?: 'default' | 'success' | 'danger' | 'warning' | 'info'
}


interface DifficultyBadgeProps {
  difficulty: Difficulty
}

export const Badge = ({ label, variant = 'default' }: BadgeProps) => {
  const variants = {
    default: 'bg-gray-100 text-gray-700 border border-gray-200',
    success: 'bg-green-50 text-green-700 border border-green-200',
    danger: 'bg-red-50 text-red-700 border border-red-200',
    warning: 'bg-amber-50 text-amber-800 border border-amber-200',
    info: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  }

  return (
    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${variants[variant]}`}>
      {label}
    </span>
  )
}

export const DifficultyBadge = ({ difficulty }: DifficultyBadgeProps) => {
  const map = {
    easy: 'bg-green-50 text-green-700 border border-green-200',
    medium: 'bg-amber-50 text-amber-700 border border-amber-200',
    hard: 'bg-red-50 text-red-700 border border-red-200',
  }

  return (
    <span className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${map[difficulty]}`}>
      {difficulty}
    </span>
  )
}
