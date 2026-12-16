export function StatusBar() {
  return (
    <div
      role="contentinfo"
      className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-between gap-4 border-t border-line2 bg-panel px-4 py-1.5 font-mono text-xs text-body sm:px-5"
    >
      <span className="flex min-w-0 items-center gap-3">
        <span className="rounded bg-green px-2 py-0.5 font-bold text-void">
          NORMAL
        </span>
        <span className="truncate">~/portafolio · hilario-nava</span>
      </span>
      <span className="hidden whitespace-nowrap sm:inline">
        tema <b className="font-normal text-cyan">solaris-osaka</b> · utf-8
      </span>
    </div>
  );
}
