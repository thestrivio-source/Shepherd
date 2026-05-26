interface LogoProps {
  className?: string
  showText?: boolean
}

export function Logo({ className = '', showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 40 48"
        className="h-9 w-8 shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="shield-top" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="50%" stopColor="#1E40AF" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>
        <path
          d="M20 2L36 10v14c0 12-8 20-16 22C12 44 4 36 4 24V10L20 2z"
          fill="url(#shield-top)"
        />
        <path
          d="M20 8v28M14 14h12M14 20h8"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M12 12v16M12 12h6"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      {showText && (
        <span className="text-xl font-bold tracking-tight text-[#0047AB] dark:text-indigo-300">
          Shepherd
        </span>
      )}
    </div>
  )
}
