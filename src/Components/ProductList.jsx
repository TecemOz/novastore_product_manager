import ProductTableRow from './ProductTableRow'

function ProductList({ products, onDeleteProduct, onEditProduct }) {
  return (
    <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-700">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Urun Listesi
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Kayitli urunler ve stok bilgileri.
        </p>
      </div>

      {products.length === 0 ? (
        <div className="px-5 py-10 text-center text-sm text-slate-500 dark:text-slate-400">
          Eslesen urun bulunamadi.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3 font-semibold">Urun</th>
                <th className="px-4 py-3 font-semibold">Kategori</th>
                <th className="px-4 py-3 font-semibold">Fiyat</th>
                <th className="px-4 py-3 font-semibold">Stok</th>
                <th className="px-4 py-3 font-semibold">Islemler</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <ProductTableRow
                  key={product.id}
                  onDeleteProduct={onDeleteProduct}
                  onEditProduct={onEditProduct}
                  product={product}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default ProductList
