import { useAppSelector, useAppDispatch } from '../store/hooks'
import { toggleCategory, setLanguage } from '../store/slices/preferencesSlice'
import { toggleDarkMode } from '../store/slices/uiSlice'
import { Category } from '../store/slices/preferencesSlice'
import Sidebar from '../components/layout/Sidebar'
import Header from '../components/layout/Header'
import { Settings as SettingsIcon, Moon, Sun, Globe } from 'lucide-react'

const Settings = () => {
  const dispatch = useAppDispatch()
  const { categories, language } = useAppSelector((state) => state.preferences)
  const { darkMode } = useAppSelector((state) => state.ui)

  const allCategories: Category[] = ['technology', 'sports', 'finance', 'entertainment', 'science', 'health']

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 bg-[#121212]">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <SettingsIcon className="w-8 h-8 text-primary-600 dark:text-primary-400" />
              <h1 className="text-3xl font-bold text-white">Settings</h1>
            </div>

            {/* Preferences Section */}
            <div className="bg-[#181818] rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-semibold mb-4 text-white">
                Content Preferences
              </h2>
              <p className="text-[#b3b3b3] mb-4">
                Select the categories you want to see in your feed:
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {allCategories.map((category) => (
                  <button
                    key={category}
                    onClick={() => dispatch(toggleCategory(category))}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      categories.includes(category)
                        ? 'bg-[#1DB954] text-white shadow-md'
                        : 'bg-[#181818] text-[#b3b3b3] hover:bg-[#282828] hover:text-white'
                    }`}
                  >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Appearance Section */}
            <div className="bg-[#181818] rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-semibold mb-4 text-white">
                Appearance
              </h2>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {darkMode ? (
                    <Moon className="w-5 h-5 text-[#b3b3b3]" />
                  ) : (
                    <Sun className="w-5 h-5 text-[#b3b3b3]" />
                  )}
                  <span className="text-white">Dark Mode</span>
                </div>
                <button
                  onClick={() => dispatch(toggleDarkMode())}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    darkMode ? 'bg-[#1DB954]' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      darkMode ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Language Section */}
            <div className="bg-[#181818] rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4 text-white">
                Language
              </h2>
              <div className="flex items-center gap-3 mb-4">
                <Globe className="w-5 h-5 text-[#b3b3b3]" />
                <span className="text-white">Select Language</span>
              </div>
              <select
                value={language}
                onChange={(e) => dispatch(setLanguage(e.target.value))}
                className="w-full md:w-64 px-4 py-2 border border-[#282828] rounded-lg bg-[#121212] text-white focus:outline-none focus:ring-2 focus:ring-[#1DB954]"
              >
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="de">German</option>
                <option value="zh">Chinese</option>
              </select>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Settings
