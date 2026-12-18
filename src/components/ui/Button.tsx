import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  loading?: boolean
  fullWidth?: boolean
  children: React.ReactNode
}

const Button = ({
  variant = 'primary',
  loading = false,
  fullWidth = false,
  children,
  className = '',
  disabled,
  ...rest
}: ButtonProps) => {
  const base = 'inline-flex items-center justify-center gap-2 font-medium rounded-lg px-4 py-2.5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary: 'bg-[#15803D] hover:bg-[#166534] text-white',
    secondary: 'bg-white hover:bg-[#F8FAFC] text-[#0F172A] border border-[#E5E7EB]',
    danger: 'bg-red-600 hover:bg-red-700 text-white',
    ghost: 'hover:bg-[#F1F5F9] text-[#475569] hover:text-[#0F172A]',
  }

  return (
    <button
      className={`${base} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={disabled || loading}
      {...rest}
    >
      {loading && (
        <span className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
      )}
      {children}
    </button>
  )
}

export default Button
