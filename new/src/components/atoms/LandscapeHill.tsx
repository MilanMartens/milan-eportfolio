export function LandscapeHill({
  className,
}: {
  className: string;
}): React.JSX.Element {
  return (
    <svg
      className={className}
      viewBox="0 0 1200 64"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 0h1200v38c-144 38-285-20-441-15S471 66 302 46 110 20 0 50Z" />
    </svg>
  );
}
