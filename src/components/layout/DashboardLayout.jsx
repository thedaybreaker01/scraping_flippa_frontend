import { useEffect, useState } from 'react'
import { apiClient } from '../../lib/apiClient.js'
import Sidebar from './Sidebar.jsx'
import Topbar from './Topbar.jsx'
import StatsCards from './StatsCards.jsx'
import ListingsTable from '../listings/ListingsTable.jsx'
import ListingModal from '../listings/ListingModal.jsx'

function DashboardLayout({ token, onLogout }) {
  const [stats, setStats] = useState(null)
  const [selectedListing, setSelectedListing] = useState(null)

  useEffect(() => {
    let isMounted = true
    apiClient('/listings/meta', {}, token)
      .then((data) => {
        if (isMounted) setStats(data)
      })
      .catch(() => {
        if (isMounted) setStats(null)
      })
    return () => {
      isMounted = false
    }
  }, [token])

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <Sidebar onLogout={onLogout} />
      <div className="flex min-h-screen flex-1 flex-col">
        <Topbar />
        <main className="flex-1 bg-slate-950 px-6 pb-8 pt-4">
          <h1 className="mb-4 text-xl font-semibold text-white">Listings Overview</h1>
          <StatsCards stats={stats} />
          <div className="mt-6 rounded-2xl bg-slate-900 p-4 shadow-soft">
            <ListingsTable token={token} onSelectListing={setSelectedListing} />
          </div>
        </main>
      </div>
      {selectedListing && (
        <ListingModal listing={selectedListing} onClose={() => setSelectedListing(null)} />
      )}
    </div>
  )
}

export default DashboardLayout

