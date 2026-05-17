import { formatPrice } from '../Utils/formatPrice'

function StatsCards({ products }) {
  const totalProducts = products.length
  const totalStock = products.reduce((total, product) => total + product.stock, 0)
  const averagePrice =
    totalProducts === 0
      ? 0
      : products.reduce((total, product) => total + product.price, 0) /
        totalProducts

  const stats = [
    { title: 'Toplam Urun', value: totalProducts },
    { title: 'Toplam Stok', value: totalStock },
    { title: 'Ortalama Fiyat', value: formatPrice(averagePrice) },
  ]

  return (
    <section className="grid gap-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <div
          className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900"
          key={stat.title}
        >
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {stat.title}
          </p>
          <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
            {stat.value}
          </p>
        </div>
      ))}
    </section>
  )
}

export default StatsCards
