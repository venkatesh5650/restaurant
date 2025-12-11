import {useState} from 'react'

export default function DishCard({dish, cartCount, setCartCount}) {
  const [count, setCount] = useState(0)

  const handleIncrement = () => {
    if (dish.dish_Availability) {
      setCount(prev => prev + 1)
      setCartCount(prev => prev + 1)
    }
  }

  const handleDecrement = () => {
    if (count > 0 && dish.dish_Availability) {
      setCount(prev => prev - 1)
      setCartCount(prev => prev - 1)
    }
  }

  return (
    <div className="dish-card border p-4 mb-3 rounded-lg shadow flex justify-between items-center">
      <div>
        <h3>{dish.dish_name}</h3>
        <p>{dish.dish_description}</p>
        <p>{dish.dish_currency} {dish.dish_price}</p>
        <p>{dish.dish_calories} calories</p>
        {dish.addonCat?.length > 0 && <p>Customizations available</p>}
        {!dish.dish_Availability && <p>Not available</p>}
      </div>

      {dish.dish_Availability && (
        <div className="text-center">
          <img src={dish.dish_image} alt={dish.dish_name} width="100" />
          <div className="flex items-center justify-center mt-2 gap-2">
            <button role="button" onClick={handleDecrement}>-</button>
            <p>{count}</p>
            <button role="button" onClick={handleIncrement}>+</button>
          </div>
        </div>
      )}
    </div>
  )
}
