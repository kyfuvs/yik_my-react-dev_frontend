import { useYik } from "../context/YikContext"

export default function YikTable_List() {
  const { yik, loading, error } = useYik()

  if (loading) return <p className="text-gray-400">Loading…</p>
  if (error) return <p className="text-red-500">Error loading data</p>

  return (
    <div className="p-6 bg-black text-white rounded-xl shadow">
      <h1 className="text-xl font-semibold mb-4">YikTable</h1>

      {yik.map(item => (
        <div key={item.id} className="border-b py-2">
          {item.id} — {item.name}
        </div>
      ))}
    </div>
  )
}
