import {useEffect, useState, useContext} from 'react'
import {useHistory} from 'react-router-dom'

import Header from '../Header'
import CategoryTabs from '../CategoryTabs'
import DishCard from '../DishCard'
import CartContext from '../../context/CartContext'
import './index.css'

const Home = () => {
  const [categories, setCategories] = useState([])
  const [activeCategory, setActiveCategory] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const {cartList, addCartItem} = useContext(CartContext)
  const history = useHistory()

  // Fetch menu on component mount
  useEffect(() => {
    const fetchMenu = async () => {
      setLoading(true)
      try {
        const response = await fetch(
          'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
        )
        if (!response.ok) throw new Error('Failed to fetch menu')
        const data = await response.json()
        const catList = data[0]?.table_menu_list || []
        if (catList.length === 0) throw new Error('No categories found')
        setCategories(catList)
        setActiveCategory(catList[0]?.menu_category)
      } catch (err) {
        setError('Unable to load menu.')
      }
      setLoading(false)
    }
    fetchMenu()
  }, [])

  // Add dish to cart
  const handleAddToCart = (dish, quantity = 1) => {
    if (!dish.dish_availability || quantity <= 0) return

    // Check if item already in cart
    const existingItem = cartList.find(item => item.id === dish.dish_id)
    if (existingItem) {
      addCartItem({...existingItem, quantity: existingItem.quantity + 1})
    } else {
      addCartItem({
        id: dish.dish_id,
        name: dish.dish_name,
        cost: dish.dish_price,
        imageUrl: dish.dish_image,
        quantity: 1,
      })
    }
  }

  if (loading) return <p className="loader">Loading menu...</p>
  if (error) return <p className="error">{error}</p>

  const selectedCategory = categories.find(
    c => c.menu_category === activeCategory,
  )
  const dishes = selectedCategory?.category_dishes || []

  return (
    <div className="home-page">
      <Header onCartClick={() => history.push('/cart')} />
      <div className="home-content">
        <CategoryTabs
          categories={categories}
          active={activeCategory}
          setActive={setActiveCategory}
        />
        {dishes.length === 0 ? (
          <p className="no-dishes">No dishes available for this category.</p>
        ) : (
          <div className="dish-list">
            {dishes.map(dish => (
              <DishCard
                key={dish.dish_id}
                dish={dish}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Home
