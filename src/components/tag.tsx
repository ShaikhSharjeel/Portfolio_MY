export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-fg/[0.04] px-2.5 py-1 font-mono text-[11px] text-muted sm:text-xs">
      {children}
    </span>
  );
}
