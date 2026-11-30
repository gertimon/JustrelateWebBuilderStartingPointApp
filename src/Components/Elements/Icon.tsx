export function Icon({
  path,
  fillRule,
  size = 16,
  className,
}: {
  path: string | string[]
  fillRule?: 'evenodd' | 'nonzero'
  size?: number
  className?: string
}) {
  const paths = Array.isArray(path) ? path : [path]

  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      {paths.map((d) => (
        <path key={d} d={d} fillRule={fillRule} />
      ))}
    </svg>
  )
}
