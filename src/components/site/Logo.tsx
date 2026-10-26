export function Logo({ className = "h-9" }: { className?: string }) {
  return <span role="img" aria-label="ECHO" className={`logo-mark ${className}`} />;
}
