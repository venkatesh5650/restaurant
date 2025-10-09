import './index.css'

const CategoryTabs = ({categories, active, setActive}) => (
  <div className="category-tabs">
    <div className="tab-scroll">
      {categories.map(category => (
        <button
          type="button"
          key={category.menu_category}
          className={`tab-btn ${
            active === category.menu_category ? 'active' : ''
          }`}
          onClick={() => setActive(category.menu_category)}
          aria-pressed={active === category.menu_category}
        >
          {category.menu_category}
        </button>
      ))}
    </div>
  </div>
)

export default CategoryTabs
