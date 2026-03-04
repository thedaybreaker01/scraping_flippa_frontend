function StatCard({ label, value }) {
  return (
    <div className="flex flex-1 flex-col rounded-2xl bg-slate-900 px-4 py-3 shadow-soft">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-2 text-xl font-semibold text-white">{value ?? '—'}</p>
    </div>
  )
}

function StatsCards({ stats }) {
  return (
    <div className="grid gap-3 md:grid-cols-4">
      <StatCard label="Total Listings" value={stats?.total} />
      <StatCard label="Live" value={stats?.live} />
      <StatCard label="Convert" value={stats?.convert} />
      <StatCard label="Locations" value={stats?.locations} />
    </div>
  )
}

export default StatsCards

