import { useState } from 'react'

function VehicleForm({ initialData, onSubmit, isLoading, isEditing }) {
  const [formData, setFormData] = useState(
    initialData || {
      make: '',
      model: '',
      category: '',
      price: '',
      quantity: '',
    }
  )
  const [validationErrors, setValidationErrors] = useState({})

  const validateForm = () => {
    const errors = {}

    if (!formData.make.trim()) {
      errors.make = 'Make is required'
    }
    if (!formData.model.trim()) {
      errors.model = 'Model is required'
    }
    if (!formData.category.trim()) {
      errors.category = 'Category is required'
    }
    if (!formData.price || parseFloat(formData.price) <= 0) {
      errors.price = 'Price must be greater than 0'
    }
    if (!formData.quantity || parseInt(formData.quantity) < 0) {
      errors.quantity = 'Quantity cannot be negative'
    }

    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (validationErrors[name]) {
      setValidationErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      onSubmit(formData)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="make" className="block text-sm font-medium text-gray-700 mb-1">
            Make <span className="text-red-500">*</span>
          </label>
          <input
            id="make"
            type="text"
            name="make"
            value={formData.make}
            onChange={handleChange}
            placeholder="e.g., Toyota"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
              validationErrors.make ? 'border-red-500 bg-red-50' : 'border-gray-300'
            }`}
            aria-invalid={!!validationErrors.make}
            aria-describedby={validationErrors.make ? 'make-error' : undefined}
            disabled={isLoading}
          />
          {validationErrors.make && (
            <p id="make-error" className="mt-1 text-sm text-red-600">
              {validationErrors.make}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="model" className="block text-sm font-medium text-gray-700 mb-1">
            Model <span className="text-red-500">*</span>
          </label>
          <input
            id="model"
            type="text"
            name="model"
            value={formData.model}
            onChange={handleChange}
            placeholder="e.g., Camry"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
              validationErrors.model ? 'border-red-500 bg-red-50' : 'border-gray-300'
            }`}
            aria-invalid={!!validationErrors.model}
            aria-describedby={validationErrors.model ? 'model-error' : undefined}
            disabled={isLoading}
          />
          {validationErrors.model && (
            <p id="model-error" className="mt-1 text-sm text-red-600">
              {validationErrors.model}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
            Category <span className="text-red-500">*</span>
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
              validationErrors.category ? 'border-red-500 bg-red-50' : 'border-gray-300'
            }`}
            aria-invalid={!!validationErrors.category}
            aria-describedby={validationErrors.category ? 'category-error' : undefined}
            disabled={isLoading}
          >
            <option value="">Select a category</option>
            <option value="Sedan">Sedan</option>
            <option value="SUV">SUV</option>
            <option value="Truck">Truck</option>
            <option value="Coupe">Coupe</option>
            <option value="Van">Van</option>
          </select>
          {validationErrors.category && (
            <p id="category-error" className="mt-1 text-sm text-red-600">
              {validationErrors.category}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
            Price <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-2 text-gray-500">$</span>
            <input
              id="price"
              type="number"
              name="price"
              step="0.01"
              min="0"
              value={formData.price}
              onChange={handleChange}
              placeholder="0.00"
              className={`w-full pl-8 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                validationErrors.price ? 'border-red-500 bg-red-50' : 'border-gray-300'
              }`}
              aria-invalid={!!validationErrors.price}
              aria-describedby={validationErrors.price ? 'price-error' : undefined}
              disabled={isLoading}
            />
          </div>
          {validationErrors.price && (
            <p id="price-error" className="mt-1 text-sm text-red-600">
              {validationErrors.price}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
            Quantity <span className="text-red-500">*</span>
          </label>
          <input
            id="quantity"
            type="number"
            name="quantity"
            min="0"
            value={formData.quantity}
            onChange={handleChange}
            placeholder="0"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
              validationErrors.quantity ? 'border-red-500 bg-red-50' : 'border-gray-300'
            }`}
            aria-invalid={!!validationErrors.quantity}
            aria-describedby={validationErrors.quantity ? 'quantity-error' : undefined}
            disabled={isLoading}
          />
          {validationErrors.quantity && (
            <p id="quantity-error" className="mt-1 text-sm text-red-600">
              {validationErrors.quantity}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition font-medium"
        aria-label={isEditing ? 'Update vehicle' : 'Create new vehicle'}
      >
        {isLoading ? 'Processing...' : isEditing ? 'Update Vehicle' : 'Create Vehicle'}
      </button>
    </form>
  )
}

export default VehicleForm
