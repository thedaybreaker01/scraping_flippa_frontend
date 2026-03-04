import { useEffect, useState } from 'react'
import { apiClient } from '../../lib/apiClient.js'
import FiltersBar from './FiltersBar.jsx'
import Pagination from './Pagination.jsx'

const columns = [
  { key: 'id', label: 'ID', align: 'left', sortable: true },
  { key: 'title', label: 'Title', align: 'left', sortable: true },
  { key: 'type', label: 'Type', align: 'left', sortable: true },
  { key: 'industry', label: 'Industry', align: 'left', sortable: true },
  { key: 'price', label: 'Price', align: 'left', sortable: true },
  { key: 'net_profit', label: 'Net Profit', align: 'left', sortable: true },
  { key: 'monetization', label: 'Monetization', align: 'left', sortable: true },
  { key: 'location', label: 'Location', align: 'left', sortable: true },
  { key: 'site_age', label: 'Age', align: 'left', sortable: true },
  { key: 'image', label: 'Image', align: 'center', sortable: false },
  { key: 'url', label: 'Link', align: 'center', sortable: false },
]

function ListingsTable({ token, onSelectListing }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const [page, setPage] = useState(1)
  const [pageSize] = useState(10)
  const [totalPages, setTotalPages] = useState(1)

  const [search, setSearch] = useState('')
  const [type, setType] = useState('')
  const [industry, setIndustry] = useState('')
  const [sortField, setSortField] = useState('title')
  const [sortDirection, setSortDirection] = useState('asc')

  useEffect(() => {
    let isMounted = true
    async function fetchListings() {
      setLoading(true)
      setError(null)
      try {
        const params = new URLSearchParams({
          page: String(page),
          pageSize: String(pageSize),
          sortField,
          sortDirection,
        })
        if (search) params.append('search', search)
        if (type) params.append('type', type)
        if (industry) params.append('industry', industry)

        const data = await apiClient(`/listings?${params.toString()}`, {}, token)
        if (!isMounted) return
        setItems(data.items || [])
        setTotalPages(data.totalPages || 1)
      } catch (err) {
        if (isMounted) setError(err.message || 'Failed to load listings')
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    fetchListings()
    return () => {
      isMounted = false
    }
  }, [token, page, pageSize, search, type, industry, sortField, sortDirection])

  const handleSort = (key) => {
    if (!columns.find((c) => c.key === key)?.sortable) return
    if (sortField === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(key)
      setSortDirection('asc')
    }
  }

  const handlePageChange = (newPage) => {
    setPage(newPage)
  }

  return (
    <div className="text-xs">
      <div className="mb-2 flex items-center justify-between text-[11px] text-slate-400">
        <span>All Listings</span>
        <span>{items.length} results</span>
      </div>

      <FiltersBar
        search={search}
        onSearchChange={(value) => {
          setSearch(value)
          setPage(1)
        }}
        type={type}
        onTypeChange={(value) => {
          setType(value)
          setPage(1)
        }}
        industry={industry}
        onIndustryChange={(value) => {
          setIndustry(value)
          setPage(1)
        }}
      />

      <div className="overflow-hidden rounded-xl border border-slate-800">
        <table className="min-w-full border-collapse bg-slate-950 text-xs">
          <thead>
            <tr className="bg-slate-900/80 text-[11px] uppercase tracking-wide text-slate-400">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`border-b border-slate-800 px-3 py-2 font-medium ${
                    col.align === 'center' ? 'text-center' : 'text-left'
                  } ${col.sortable ? 'cursor-pointer select-none hover:text-slate-100' : ''}`}
                  onClick={() => handleSort(col.key)}
                >
                  <span className="inline-flex items-center gap-1">
                    {col.label}
                    {col.sortable && sortField === col.key && (
                      <span className="text-[9px]">{sortDirection === 'asc' ? '▲' : '▼'}</span>
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={columns.length} className="px-3 py-6 text-center text-slate-400">
                  Loading listings...
                </td>
              </tr>
            )}
            {error && !loading && (
              <tr>
                <td colSpan={columns.length} className="px-3 py-4 text-center text-red-400">
                  {error}
                </td>
              </tr>
            )}
            {!loading && !error && items.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="px-3 py-4 text-center text-slate-400">
                  No listings found.
                </td>
              </tr>
            )}
            {!loading &&
              !error &&
              items.map((item) => (
                <tr
                  key={item._id || item.id}
                  className="border-t border-slate-900/60 bg-slate-950/80 hover:bg-slate-900/80"
                  onClick={() => onSelectListing(item)}
                >
                  <td className="px-3 py-2 align-middle text-slate-300">{item.id}</td>
                  <td className="px-3 py-2 align-middle">
                    <p className="truncate text-slate-100">{item.title}</p>
                    <p className="mt-0.5 text-[11px] text-slate-500">{item.description?.slice(0, 60)}...</p>
                  </td>
                  <td className="px-3 py-2 align-middle text-slate-300">{item.type}</td>
                  <td className="px-3 py-2 align-middle text-slate-300">{item.industry}</td>
                  <td className="px-3 py-2 align-middle text-slate-100">{item.price}</td>
                  <td className="px-3 py-2 align-middle text-slate-300">{item.net_profit}</td>
                  <td className="px-3 py-2 align-middle text-slate-300">{item.monetization}</td>
                  <td className="px-3 py-2 align-middle text-slate-300">{item.location}</td>
                  <td className="px-3 py-2 align-middle text-slate-300">{item.site_age}</td>
                  <td className="px-3 py-2 align-middle text-center">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="mx-auto h-7 w-7 rounded object-cover"
                      />
                    ) : (
                      <span className="text-slate-500">—</span>
                    )}
                  </td>
                  <td className="px-3 py-2 align-middle text-center">
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-[11px] text-slate-200 hover:bg-slate-800"
                      >
                        ↗
                      </a>
                    ) : (
                      <span className="text-slate-500">—</span>
                    )}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
    </div>
  )
}

export default ListingsTable

