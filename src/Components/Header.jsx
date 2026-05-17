function Header({ isDarkMode, onToggleTheme }) {
  return (
    <header className="border-b border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-600 text-lg font-bold text-white">
              N
            </div>
            <div>
              <p className="text-sm font-semibold text-orange-500">
                NovaStore
              </p>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                Product Manager
              </h1>
            </div>
          </div>

          <button
            className="w-full rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-200 dark:border-slate-600 dark:text-slate-100 dark:hover:bg-slate-800 dark:focus:ring-blue-900 sm:w-auto"
            onClick={onToggleTheme}
            type="button"
          >
            {isDarkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>

        <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-300">
          Urunleri ekleyin, guncelleyin, arayin ve stok durumunu kolayca takip
          edin.
        </p>
      </div>
    </header>
  )
}

export default Header
