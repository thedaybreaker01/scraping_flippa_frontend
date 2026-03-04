function FiltersBar({ search, onSearchChange, type, onTypeChange, industry, onIndustryChange }) {
  return (
    <div className="mb-3 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-1 items-center gap-2">
        <input
          type="text"
          placeholder="Search listings..."
          className="w-full max-w-xs rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-slate-100 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <select
          value={type}
          onChange={(e) => onTypeChange(e.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-2 text-xs text-slate-100 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        >
          <option value="">All Types</option>
          <option value="SaaS">SaaS</option>
          <option value="Content">Content</option>
          <option value="Marketplace">Marketplace</option>
          <option value="Amazon Store">Amazon Store</option>
          <option value="Ecommerce">Ecommerce</option>
        </select>

        <select
          value={industry}
          onChange={(e) => onIndustryChange(e.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-2 text-xs text-slate-100 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        >
          <option value="">All Industries</option>
          <option value="Business">Business</option>
          <option value="Health and Beauty">Health and Beauty</option>
          <option value="Automotive">Automotive</option>
          <option value="Lifestyle">Lifestyle</option>
        </select>
      </div>
    </div>
  )
}

export default FiltersBar

