export default function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-card text-foreground rounded-xl shadow-lg border border-border p-6 ${className}`}>
      {children}
    </div>
  );
}
