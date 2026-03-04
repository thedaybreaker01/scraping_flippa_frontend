function Sidebar({ onLogout }) {
  return (
    <aside className="flex w-60 flex-col bg-sidebar text-slate-100">
      <div className="flex items-center gap-3 border-b border-slate-800 px-5 py-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500 text-sm font-semibold">
          LP
        </div>
        <div>
          <p className="text-sm font-semibold">Listings Panel</p>
          <p className="text-xs text-slate-400">Dashboard</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 text-sm">
        <button className="mb-1 flex w-full items-center gap-2 rounded-lg bg-slate-900 px-3 py-2 text-left font-medium text-slate-100">
          <span>Dashboard</span>
        </button>
        <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-slate-300 hover:bg-slate-900 hover:text-slate-100">
          <span>Listings</span>
        </button>
      </nav>

      <div className="border-t border-slate-800 p-3">
        <button
          onClick={onLogout}
          className="flex w-full items-center justify-center rounded-lg bg-slate-800 px-3 py-2 text-xs font-medium text-slate-200 hover:bg-slate-700"
        >
          Sign Out
        </button>
      </div>
    </aside>
  )
}

export default Sidebar

