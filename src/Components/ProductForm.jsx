import { useState } from 'react'

const emptyForm = {
  name: '',
  category: 'Genel',
  price: '',
  stock: '',
  description: '',
}

function createFormData(product) {
  if (!product) {
    return emptyForm
  }

  return {
    name: product.name,
    category: product.category,
    price: String(product.price),
    stock: String(product.stock),
    description: product.description,
  }
}

function ProductForm({
  categories = [],
  editingProduct,
  onCancelEdit,
  onSaveProduct,
}) {
  const [formData, setFormData] = useState(() => createFormData(editingProduct))
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((currentData) => ({ ...currentData, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const price = Number(formData.price)
    const stock = formData.stock === '' ? 0 : Number(formData.stock)

    if (formData.name.trim() === '') {
      setError('Urun adi bos birakilamaz.')
      return
    }

    if (formData.price === '' || !Number.isFinite(price) || price <= 0) {
      setError("Fiyat 0'dan buyuk olmalidir.")
      return
    }

    if (!Number.isFinite(stock) || stock < 0) {
      setError('Stok negatif olamaz.')
      return
    }

    onSaveProduct({
      ...formData,
      name: formData.name.trim(),
      category: formData.category.trim() || 'Genel',
      price,
      stock,
      description: formData.description.trim(),
    })

    setFormData(emptyForm)
    setError('')
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {editingProduct ? 'Urun Guncelle' : 'Yeni Urun Ekle'}
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Temel urun bilgilerini girin.
          </p>
        </div>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Urun Adi
            </span>
            <input
              className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:ring-blue-900"
              name="name"
              onChange={handleChange}
              placeholder="Laptop Standi"
              type="text"
              value={formData.name}
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Kategori
            </span>
            <input
              className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:ring-blue-900"
              list="category-suggestions"
              name="category"
              onChange={handleChange}
              placeholder="Genel"
              type="text"
              value={formData.category}
            />
            <datalist id="category-suggestions">
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </datalist>
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Fiyat
            </span>
            <input
              className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:ring-blue-900"
              min="0.01"
              name="price"
              onChange={handleChange}
              placeholder="249.00"
              step="0.01"
              type="number"
              value={formData.price}
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
              Stok
            </span>
            <input
              className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:ring-blue-900"
              min="0"
              name="stock"
              onChange={handleChange}
              placeholder="15"
              step="1"
              type="number"
              value={formData.stock}
            />
          </label>
        </div>

        <label className="block">
          <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
            Aciklama
          </span>
          <textarea
            className="mt-2 min-h-24 w-full resize-y rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:ring-blue-900"
            name="description"
            onChange={handleChange}
            placeholder="Urun hakkinda kisa bilgi"
            value={formData.description}
          />
        </label>

        {error && (
          <p className="rounded-md bg-orange-50 px-3 py-2 text-sm font-medium text-orange-700 dark:bg-orange-950 dark:text-orange-200">
            {error}
          </p>
        )}

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-200"
            type="submit"
          >
            {editingProduct ? 'Guncelle' : 'Urun Ekle'}
          </button>

          {editingProduct && (
            <button
              className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-200 dark:border-slate-600 dark:text-slate-100 dark:hover:bg-slate-800 dark:focus:ring-slate-700"
              onClick={onCancelEdit}
              type="button"
            >
              Iptal Et
            </button>
          )}
        </div>
      </form>
    </section>
  )
}

export default ProductForm
