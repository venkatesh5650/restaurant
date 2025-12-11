import DishCard from '../DishCard'

export default function CategoryTabs({
  menuList,
  activeTab,
  setActiveTab,
  cartCount,
  setCartCount,
}) {
  const activeCategory = menuList.find(
    category => category.menu_category_id === activeTab
  )

  return (
    <div className="category-tabs">
      <div className="tab-list overflow-x-auto flex gap-4 p-3 border-b">
        {menuList.map(category => (
          <button
            type="button"
            key={category.menu_category_id}
            className={`px-4 py-2 rounded-full ${
              activeTab === category.menu_category_id
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200'
            }`}
            onClick={() => setActiveTab(category.menu_category_id)}
          >
            {category.menu_category}
          </button>
        ))}
      </div>

      <div className="dish-list p-4">
        {activeCategory?.category_dishes.map(dish => (
          <DishCard
            key={dish.dish_id}
            dish={dish}
            cartCount={cartCount}
            setCartCount={setCartCount}
          />
        ))}
      </div>
    </div>
  )
}
