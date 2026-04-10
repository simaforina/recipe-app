type AuthCardProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
};

export function AuthCard({ title, description, children, footer }: AuthCardProps) {
  return (
    <div className="w-full max-w-md rounded-2xl border border-[var(--recipehub-border)] bg-[var(--recipehub-card)] p-6 shadow-sm sm:p-8">
      <h1 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">{title}</h1>
      {description ? (
        <p className="mt-2 text-sm text-[var(--recipehub-muted)]">{description}</p>
      ) : null}
      <div className="mt-6">{children}</div>
      {footer ? <div className="mt-6 border-t border-[var(--recipehub-border)] pt-6">{footer}</div> : null}
    </div>
  );
}
