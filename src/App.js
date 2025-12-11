import {useEffect, useState} from 'react'
import CategoryTabs from './components/CategoryTabs'
import Header from './components/Header'

const API_URL =
  'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'

export default function App() {
  const [data, setData] = useState(null)
  const [activeTab, setActiveTab] = useState(null)
  const [cartCount, setCartCount] = useState(0)

  useEffect(() => {
    const fetchMenu = async () => {
      const res = await fetch(API_URL)
      const json = await res.json()
      setData(json[0])
      setActiveTab(json[0].table_menu_list[0].menu_category_id) // first category active
    }
    fetchMenu()
  }, [])

  if (!data) return <p className="text-center mt-10">Loading...</p>

  return (
    <div className="app">
      <Header restaurantName={data.restaurant_name} cartCount={cartCount} />
      <CategoryTabs
        menuList={data.table_menu_list}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartCount}
        setCartCount={setCartCount}
      />
    </div>
  )
}
