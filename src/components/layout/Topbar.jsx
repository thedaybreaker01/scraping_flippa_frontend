function Topbar() {
  return (
    <header className="flex items-center justify-between border-b border-slate-800 bg-slate-950/60 px-6 py-3 backdrop-blur">
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <span className="text-slate-500">Dashboard</span>
        <span className="text-slate-600">/</span>
        <span className="font-medium text-slate-300">Listings Overview</span>
      </div>

      <div className="flex items-center gap-3 text-xs text-slate-300">
        <span className="rounded-full bg-slate-800 px-3 py-1 text-[11px] text-slate-200">
          Live Environment
        </span>
      </div>
    </header>
  )
}

export default Topbar

