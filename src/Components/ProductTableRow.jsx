import { formatPrice } from '../Utils/formatPrice'

function ProductTableRow({ product, onDeleteProduct, onEditProduct }) {
  return (
    <tr className="border-b border-slate-100 last:border-b-0 dark:border-slate-800">
      <td className="px-4 py-4">
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">
            {product.name}
          </p>
          <p className="mt-1 line-clamp-2 text-sm text-slate-500 dark:text-slate-400">
            {product.description || 'Aciklama girilmedi'}
          </p>
        </div>
      </td>
      <td className="px-4 py-4 text-sm text-slate-700 dark:text-slate-300">
        {product.category}
      </td>
      <td className="px-4 py-4 text-sm font-semibold text-slate-900 dark:text-white">
        {formatPrice(product.price)}
      </td>
      <td className="px-4 py-4 text-sm text-slate-700 dark:text-slate-300">
        {product.stock}
      </td>
      <td className="px-4 py-4">
        <div className="flex flex-wrap gap-2">
          <button
            className="rounded-md border border-blue-200 px-3 py-1.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 dark:border-blue-800 dark:text-blue-300 dark:hover:bg-blue-950"
            onClick={() => onEditProduct(product)}
            type="button"
          >
            Guncelle
          </button>
          <button
            className="rounded-md border border-orange-200 px-3 py-1.5 text-sm font-semibold text-orange-700 transition hover:bg-orange-50 dark:border-orange-800 dark:text-orange-300 dark:hover:bg-orange-950"
            onClick={() => onDeleteProduct(product.id)}
            type="button"
          >
            Sil
          </button>
        </div>
      </td>
    </tr>
  )
}

export default ProductTableRow
