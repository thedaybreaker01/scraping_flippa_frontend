function ListingModal({ listing, onClose }) {
  if (!listing) return null

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl rounded-2xl bg-slate-900 p-5 shadow-soft">
        <button
          onClick={onClose}
          className="absolute right-3 top-3 rounded-full bg-slate-800 px-2 py-1 text-xs text-slate-200 hover:bg-slate-700"
        >
          ✕
        </button>

        <div className="flex flex-col gap-4 md:flex-row">
          {listing.image && (
            <div className="flex-shrink-0">
              <img
                src={listing.image}
                alt={listing.title}
                className="h-32 w-32 rounded-xl object-cover shadow-soft"
              />
            </div>
          )}

          <div className="flex-1 text-sm">
            <h2 className="mb-1 text-lg font-semibold text-white">{listing.title}</h2>
            <p className="mb-2 text-xs text-slate-400">
              {listing.type} · {listing.industry} · {listing.location}
            </p>
            <p className="mb-3 text-sm text-slate-200">{listing.description}</p>

            <div className="grid gap-3 text-xs md:grid-cols-2">
              <div className="space-y-1">
                <p className="text-slate-400">
                  <span className="font-medium text-slate-300">Price: </span>
                  {listing.price}
                </p>
                <p className="text-slate-400">
                  <span className="font-medium text-slate-300">Net profit: </span>
                  {listing.net_profit}
                </p>
                <p className="text-slate-400">
                  <span className="font-medium text-slate-300">Monetization: </span>
                  {listing.monetization}
                </p>
              </div>
              <div className="space-y-2">
                {listing.url && (
                  <a
                    href={listing.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-lg bg-indigo-500 px-3 py-2 text-xs font-medium text-white hover:bg-indigo-600"
                  >
                    View Listing
                  </a>
                )}
                {listing.sign_up_url && (
                  <a
                    href={listing.sign_up_url}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-2 inline-flex items-center justify-center rounded-lg bg-slate-800 px-3 py-2 text-xs font-medium text-slate-100 hover:bg-slate-700"
                  >
                    Sign Up
                  </a>
                )}
                {listing.sign_in_url && (
                  <a
                    href={listing.sign_in_url}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-2 inline-flex items-center justify-center rounded-lg bg-slate-800 px-3 py-2 text-xs font-medium text-slate-100 hover:bg-slate-700"
                  >
                    Sign In
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ListingModal

