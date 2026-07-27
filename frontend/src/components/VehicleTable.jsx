import { useState } from 'react'

function VehicleTable({
  vehicles,
  isLoading,
  onEdit,
  onDelete,
  onRestock,
}) {
  const [sortField, setSortField] = useState('make')
  const [sortOrder, setSortOrder] = useState('asc')

  const sortedVehicles = [...vehicles].sort((a, b) => {
    const aVal = a[sortField]
    const bVal = b[sortField]
    const comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0
    return sortOrder === 'asc' ? comparison : -comparison
  })

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortOrder('asc')
    }
  }

  if (isLoading && vehicles.length === 0) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-gray-200 h-16 rounded-lg animate-pulse"></div>
        ))}
      </div>
    )
  }

  if (vehicles.length === 0) {
    return (
      <div
        className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center"
        role="status"
        aria-live="polite"
      >
        <svg
          className="mx-auto h-12 w-12 text-gray-400 mb-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
          />
        </svg>
        <p className="text-gray-600 text-lg font-medium">No vehicles in inventory</p>
        <p className="text-gray-500 text-sm mt-1">Add your first vehicle to get started</p>
      </div>
    )
  }

  return (
    <>
      <div className="hidden md:block overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full text-sm text-left" role="grid" aria-label="Vehicles inventory">
          <thead className="bg-gray-100 border-b border-gray-200">
            <tr role="row">
              {[
                { key: 'make', label: 'Make' },
                { key: 'model', label: 'Model' },
                { key: 'category', label: 'Category' },
                { key: 'price', label: 'Price' },
                { key: 'quantity', label: 'Quantity' },
              ].map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className="px-6 py-3 font-semibold text-gray-700 cursor-pointer hover:bg-gray-200 transition"
                  onClick={() => handleSort(col.key)}
                  role="columnheader"
                  aria-sort={
                    sortField === col.key ? (sortOrder === 'asc' ? 'ascending' : 'descending') : 'none'
                  }
                >
                  <div className="flex items-center gap-2">
                    {col.label}
                    {sortField === col.key && (
                      <span aria-hidden="true">{sortOrder === 'asc' ? '↑' : '↓'}</span>
                    )}
                  </div>
                </th>
              ))}
              <th scope="col" className="px-6 py-3 font-semibold text-gray-700" role="columnheader">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedVehicles.map((vehicle, index) => (
              <tr
                key={vehicle.id}
                role="row"
                className="border-b border-gray-200 hover:bg-gray-50 transition"
                aria-rowindex={index + 2}
              >
                <td className="px-6 py-4 font-medium text-gray-900">{vehicle.make}</td>
                <td className="px-6 py-4 text-gray-600">{vehicle.model}</td>
                <td className="px-6 py-4 text-gray-600">{vehicle.category}</td>
                <td className="px-6 py-4 text-gray-600">${parseFloat(vehicle.price).toFixed(2)}</td>
                <td className="px-6 py-4 text-gray-600">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      vehicle.quantity > 0
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {vehicle.quantity}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2 flex-wrap">
                    <button
                      onClick={() => onEdit(vehicle)}
                      className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                      aria-label={`Edit ${vehicle.make} ${vehicle.model}`}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onRestock(vehicle)}
                      className="bg-yellow-600 text-white px-3 py-1 rounded text-sm hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
                      aria-label={`Restock ${vehicle.make} ${vehicle.model}`}
                    >
                      Restock
                    </button>
                    <button
                      onClick={() => onDelete(vehicle)}
                      className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
                      aria-label={`Delete ${vehicle.make} ${vehicle.model}`}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="md:hidden space-y-4">
        {sortedVehicles.map((vehicle) => (
          <div
            key={vehicle.id}
            className="bg-white border border-gray-200 rounded-lg p-4 space-y-3"
            role="article"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-gray-900">
                  {vehicle.make} {vehicle.model}
                </h3>
                <p className="text-sm text-gray-600">{vehicle.category}</p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  vehicle.quantity > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}
              >
                {vehicle.quantity} in stock
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold text-gray-900">${parseFloat(vehicle.price).toFixed(2)}</span>
            </div>
            <div className="flex gap-2 flex-wrap pt-2 border-t">
              <button
                onClick={() => onEdit(vehicle)}
                className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                aria-label={`Edit ${vehicle.make} ${vehicle.model}`}
              >
                Edit
              </button>
              <button
                onClick={() => onRestock(vehicle)}
                className="flex-1 bg-yellow-600 text-white px-3 py-2 rounded text-sm hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
                aria-label={`Restock ${vehicle.make} ${vehicle.model}`}
              >
                Restock
              </button>
              <button
                onClick={() => onDelete(vehicle)}
                className="flex-1 bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition"
                aria-label={`Delete ${vehicle.make} ${vehicle.model}`}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default VehicleTable
