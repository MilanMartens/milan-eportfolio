interface LabelProps {
  number: string;
  children: React.ReactNode;
}
export function Label({ number, children }: LabelProps): React.JSX.Element {
  return (
    <div className="section-label">
      <span>{number}</span>
      <i aria-hidden="true" />
      {children}
    </div>
  );
}
