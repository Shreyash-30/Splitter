export default function GroupList({ trips, setTripList, setTripDetails }) {
  return (
    <aside className="h-full bg-zinc-950 border-r border-zinc-800 p-4">
      <h2 className="text-zinc-100 text-lg font-semibold mb-4">
        Your Groups
      </h2>

      {trips.length === 0 && (
        <p className="text-zinc-400 text-sm">
          No groups yet. Create one to get started.
        </p>
      )}

      <ul className="space-y-2">
        {trips.map(trip => (
          <li key={trip.id}>
            <button
              className="w-full flex justify-between items-center
                         px-3 py-2 rounded-md
                         bg-zinc-900 hover:bg-zinc-800
                         text-zinc-100 text-sm"
              onClick={() => {
                setTripList(false);
                setTripDetails(trip);
              }}
            >
              <span>{trip.title}</span>
              <span className="text-zinc-400 text-xs">
                {trip.members.length}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
