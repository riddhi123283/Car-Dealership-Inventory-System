import { useEffect, useState } from 'react'
import api from '../services/api'
import VehicleForm from '../components/VehicleForm'
import VehicleTable from '../components/VehicleTable'
import ErrorAlert from '../components/ErrorAlert'
import SuccessAlert from '../components/SuccessAlert'
import Modal from '../components/Modal'

function AdminPage() {
  const [vehicles, setVehicles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [successMessage, setSuccessMessage] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingVehicle, setEditingVehicle] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [restockVehicle, setRestockVehicle] = useState(null)
  const [restockQuantity, setRestockQuantity] = useState('')
  const [isRestocking, setIsRestocking] = useState(false)

  const [deleteVehicle, setDeleteVehicle] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    loadVehicles()
  }, [])

  const loadVehicles = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await api.listVehicles(0, 100)
      setVehicles(data.items || [])
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to load vehicles')
    } finally {
      setLoading(false)
    }
  }

  const handleFormSubmit = async (formData) => {
    try {
      setIsSubmitting(true)
      setError(null)
      if (editingVehicle) {
        await api.updateVehicle(editingVehicle.id, formData)
        setSuccessMessage('Vehicle updated successfully')
      } else {
        await api.createVehicle(formData)
        setSuccessMessage('Vehicle created successfully')
      }
      setShowForm(false)
      setEditingVehicle(null)
      loadVehicles()
      setTimeout(() => setSuccessMessage(null), 5000)
    } catch (err) {
      setError(err.response?.data?.detail || 'Operation failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleEdit = (vehicle) => {
    setEditingVehicle(vehicle)
    setShowForm(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleRestock = (vehicle) => {
    setRestockVehicle(vehicle)
    setRestockQuantity('')
  }

  const submitRestock = async () => {
    if (!restockQuantity || parseInt(restockQuantity) <= 0) {
      setError('Please enter a valid quantity')
      return
    }

    try {
      setIsRestocking(true)
      setError(null)
      const response = await api.restockVehicle(
        restockVehicle.id,
        parseInt(restockQuantity)
      )
      setSuccessMessage(response.message || 'Vehicle restocked successfully')
      setRestockVehicle(null)
      setRestockQuantity('')
      loadVehicles()
      setTimeout(() => setSuccessMessage(null), 5000)
    } catch (err) {
      setError(err.response?.data?.detail || 'Restock failed')
    } finally {
      setIsRestocking(false)
    }
  }

  const handleDeleteConfirm = (vehicle) => {
    setDeleteVehicle(vehicle)
  }

  const submitDelete = async () => {
    try {
      setIsDeleting(true)
      setError(null)
      await api.deleteVehicle(deleteVehicle.id)
      setSuccessMessage('Vehicle deleted successfully')
      setDeleteVehicle(null)
      loadVehicles()
      setTimeout(() => setSuccessMessage(null), 5000)
    } catch (err) {
      setError(err.response?.data?.detail || 'Delete failed')
    } finally {
      setIsDeleting(false)
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingVehicle(null)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">Admin Panel</h1>
          <p className="text-gray-600 mt-1">Manage your vehicle inventory</p>
        </div>
        <button
          onClick={() => {
            if (showForm) {
              handleCancel()
            } else {
              setShowForm(true)
              setEditingVehicle(null)
            }
          }}
          disabled={isSubmitting}
          className="w-full sm:w-auto bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-blue-500 transition font-medium"
          aria-label={showForm ? 'Cancel adding vehicle' : 'Add new vehicle'}
        >
          {showForm ? 'Cancel' : '+ Add Vehicle'}
        </button>
      </div>

      <ErrorAlert message={error} onDismiss={() => setError(null)} />
      <SuccessAlert message={successMessage} onDismiss={() => setSuccessMessage(null)} />

      {showForm && (
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            {editingVehicle ? 'Edit Vehicle' : 'Add New Vehicle'}
          </h2>
          <VehicleForm
            initialData={
              editingVehicle
                ? {
                    make: editingVehicle.make,
                    model: editingVehicle.model,
                    category: editingVehicle.category,
                    price: editingVehicle.price,
                    quantity: editingVehicle.quantity.toString(),
                  }
                : undefined
            }
            onSubmit={handleFormSubmit}
            isLoading={isSubmitting}
            isEditing={!!editingVehicle}
          />
        </div>
      )}

      <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            Vehicles ({vehicles.length})
          </h2>
        </div>
        <div className="p-6">
          <VehicleTable
            vehicles={vehicles}
            isLoading={loading}
            onEdit={handleEdit}
            onDelete={handleDeleteConfirm}
            onRestock={handleRestock}
          />
        </div>
      </div>

      <Modal
        isOpen={!!restockVehicle}
        title="Restock Vehicle"
        onClose={() => {
          setRestockVehicle(null)
          setRestockQuantity('')
        }}
        isLoading={isRestocking}
      >
        {restockVehicle && (
          <div className="space-y-6">
            <div>
              <p className="text-sm text-gray-600 mb-2">Vehicle</p>
              <p className="font-semibold text-gray-900">
                {restockVehicle.make} {restockVehicle.model}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Current quantity: <span className="font-semibold">{restockVehicle.quantity}</span>
              </p>
            </div>
            <div>
              <label htmlFor="restock-quantity" className="block text-sm font-medium text-gray-700 mb-2">
                Quantity to Add <span className="text-red-500">*</span>
              </label>
              <input
                id="restock-quantity"
                type="number"
                min="1"
                value={restockQuantity}
                onChange={(e) => setRestockQuantity(e.target.value)}
                placeholder="Enter quantity"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition"
                disabled={isRestocking}
              />
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setRestockVehicle(null)
                  setRestockQuantity('')
                }}
                disabled={isRestocking}
                className="flex-1 bg-gray-300 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition"
                aria-label="Cancel restock"
              >
                Cancel
              </button>
              <button
                onClick={submitRestock}
                disabled={isRestocking || !restockQuantity}
                className="flex-1 bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 disabled:bg-gray-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-yellow-500 transition font-medium"
                aria-label="Confirm restock"
              >
                {isRestocking ? 'Processing...' : 'Restock'}
              </button>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={!!deleteVehicle}
        title="Delete Vehicle"
        onClose={() => setDeleteVehicle(null)}
        isLoading={isDeleting}
      >
        {deleteVehicle && (
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mx-auto">
                <svg
                  className="h-6 w-6 text-red-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4v2m0 0v2m0-0H9m3 0h3"
                  />
                </svg>
              </div>
              <p className="text-sm text-gray-600 mt-4 text-center">
                Are you sure you want to delete{' '}
                <strong>
                  {deleteVehicle.make} {deleteVehicle.model}
                </strong>
                ? This action cannot be undone.
              </p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => setDeleteVehicle(null)}
                disabled={isDeleting}
                className="flex-1 bg-gray-300 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition"
                aria-label="Cancel delete"
              >
                Cancel
              </button>
              <button
                onClick={submitDelete}
                disabled={isDeleting}
                className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-red-500 transition font-medium"
                aria-label="Confirm delete"
              >
                {isDeleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default AdminPage
