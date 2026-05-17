import { useEffect, useMemo, useState } from 'react'
import Header from '../Components/Header'
import ProductForm from '../Components/ProductForm'
import ProductList from '../Components/ProductList'
import SearchBar from '../Components/SearchBar'
import StatsCards from '../Components/StatsCards'

const storageKey = 'novastore-products'
const themeStorageKey = 'novastore-theme'

const categoryOptions = [
  'Genel',
  'Telefon',
  'Laptop',
  'Kulaklık',
  'Saat',
  'Tablet',
  'Aksesuar',
  'Ev',
]

const defaultProducts = [
  {
    id: 1,
    name: 'Smartphone 15',
    category: 'Telefon',
    price: 1299,
    stock: 18,
    description: 'Genis ekranli ve uzun pil omurlu akilli telefon.',
  },
  {
    id: 2,
    name: 'Wireless Headphones',
    category: 'Kulaklık',
    price: 249,
    stock: 32,
    description: 'Gurultu azaltma destekli kablosuz kulaklik.',
  },
  {
    id: 3,
    name: 'Laptop Pro 14',
    category: 'Laptop',
    price: 1499,
    stock: 14,
    description: 'Hafif govdeli, guclu islemcili 14 inc laptop.',
  },
  {
    id: 4,
    name: 'Smart Watch',
    category: 'Saat',
    price: 329,
    stock: 21,
    description: 'Spor ve bildirim takibi icin akilli saat.',
  },
  {
    id: 5,
    name: 'Tablet Air',
    category: 'Tablet',
    price: 699,
    stock: 11,
    description: 'Ders, not ve medya kullanimi icin ince tablet.',
  },
  {
    id: 6,
    name: 'Bluetooth Speaker',
    category: 'Ev',
    price: 179,
    stock: 27,
    description: 'Tasinabilir ve yuksek sesli bluetooth hoparlor.',
  },
  {
    id: 7,
    name: 'USB-C Charger',
    category: 'Aksesuar',
    price: 39,
    stock: 48,
    description: 'Hizli sarj destekli kompakt USB-C adaptor.',
  },
  {
    id: 8,
    name: 'Phone Case',
    category: 'Telefon',
    price: 24,
    stock: 75,
    description: 'Darbeye dayanikli sade telefon kilifi.',
  },
  {
    id: 9,
    name: 'Gaming Mouse',
    category: 'Aksesuar',
    price: 89,
    stock: 36,
    description: 'Hassas sensorlu ve programlanabilir oyuncu mouse.',
  },
  {
    id: 10,
    name: 'Desk Lamp',
    category: 'Ev',
    price: 59,
    stock: 19,
    description: 'Ayarlanabilir parlaklik seviyeli masa lambasi.',
  },
  {
    id: 11,
    name: 'Mechanical Keyboard',
    category: 'Aksesuar',
    price: 129,
    stock: 24,
    description: 'Yazim ve oyun icin mekanik klavye.',
  },
  {
    id: 12,
    name: 'Portable SSD',
    category: 'Aksesuar',
    price: 159,
    stock: 16,
    description: 'Yuksek hizli ve tasinabilir harici depolama.',
  },
]

function getInitialProducts() {
  const savedProducts = localStorage.getItem(storageKey)

  if (savedProducts) {
    return JSON.parse(savedProducts)
  }

  return defaultProducts
}

function getInitialTheme() {
  return localStorage.getItem(themeStorageKey) || 'light'
}

function HomePage() {
  const [products, setProducts] = useState(getInitialProducts)
  const [editingProduct, setEditingProduct] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(products))
  }, [products])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem(themeStorageKey, theme)
  }, [theme])

  const categories = useMemo(() => {
    const customCategories = products
      .map((product) => product.category)
      .filter((category) => category && !categoryOptions.includes(category))

    return [...categoryOptions, ...new Set(customCategories).values()].sort(
      (firstCategory, secondCategory) => {
        const firstIndex = categoryOptions.indexOf(firstCategory)
        const secondIndex = categoryOptions.indexOf(secondCategory)

        if (firstIndex !== -1 && secondIndex !== -1) {
          return firstIndex - secondIndex
        }

        if (firstIndex !== -1) {
          return -1
        }

        if (secondIndex !== -1) {
          return 1
        }

        return firstCategory.localeCompare(secondCategory)
      },
    )
  }, [products])

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.toLowerCase().trim()

    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.category.toLowerCase().includes(normalizedSearch)
      const matchesCategory =
        categoryFilter === 'all' || product.category === categoryFilter

      return matchesSearch && matchesCategory
    })
  }, [categoryFilter, products, searchTerm])

  function handleSaveProduct(productData) {
    if (editingProduct) {
      setProducts((currentProducts) =>
        currentProducts.map((product) =>
          product.id === editingProduct.id
            ? { ...productData, id: editingProduct.id }
            : product,
        ),
      )
      setEditingProduct(null)
      return
    }

    const newProduct = {
      ...productData,
      id: Date.now(),
    }

    setProducts((currentProducts) => [newProduct, ...currentProducts])
  }

  function handleDeleteProduct(productId) {
    const shouldDelete = confirm('Bu urunu silmek istediginize emin misiniz?')

    if (shouldDelete) {
      setProducts((currentProducts) =>
        currentProducts.filter((product) => product.id !== productId),
      )

      if (editingProduct?.id === productId) {
        setEditingProduct(null)
      }
    }
  }

  function handleToggleTheme() {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="min-h-screen bg-slate-100 transition-colors dark:bg-slate-950">
      <Header
        isDarkMode={theme === 'dark'}
        onToggleTheme={handleToggleTheme}
      />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <StatsCards products={products} />
        <SearchBar
          categories={categories}
          categoryFilter={categoryFilter}
          searchTerm={searchTerm}
          setCategoryFilter={setCategoryFilter}
          setSearchTerm={setSearchTerm}
        />

        <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
          <ProductForm
            categories={categories}
            editingProduct={editingProduct}
            key={editingProduct ? editingProduct.id : 'new-product'}
            onCancelEdit={() => setEditingProduct(null)}
            onSaveProduct={handleSaveProduct}
          />
          <ProductList
            onDeleteProduct={handleDeleteProduct}
            onEditProduct={setEditingProduct}
            products={filteredProducts}
          />
        </div>
      </main>
    </div>
  )
}

export default HomePage
