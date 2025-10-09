import {useContext} from 'react'
import CartContext from '../../context/CartContext'
import './index.css'

const DishCard = ({dish}) => {
  const {
    cartList,
    addCartItem,
    incrementCartItemQuantity,
    decrementCartItemQuantity,
  } = useContext(CartContext)

  // Find if dish is already in cart
  const cartItem = cartList.find(item => item.id === dish.dish_id)
  const quantityInCart = cartItem ? cartItem.quantity : 0

  const handleIncrement = () => {
    if (cartItem) {
      incrementCartItemQuantity(dish.dish_id)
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

  const handleDecrement = () => {
    if (cartItem && cartItem.quantity > 1) {
      decrementCartItemQuantity(dish.dish_id)
    } else if (cartItem && cartItem.quantity === 1) {
      decrementCartItemQuantity(dish.dish_id)
    }
  }

  return (
    <div className="dish-card">
      <img src={dish.dish_image} alt={dish.dish_name} className="dish-img" />
      <div className="dish-info">
        <h3>{dish.dish_name}</h3>
        <p className="dish-price">₹{dish.dish_price}</p>
        {dish.addonCat?.length > 0 && (
          <p className="addons">Customizations available</p>
        )}
        <p className="dish-desc">{dish.dish_description}</p>

        {dish.dish_Availability ? (
          <div className="cart-actions">
            <div className="qty-controls">
              <button type="button" onClick={handleDecrement}>
                -
              </button>
              <span>{quantityInCart}</span>
              <button type="button" onClick={handleIncrement}>
                +
              </button>
            </div>
            {!cartItem && quantityInCart === 0 && (
              <button
                type="button"
                className="add-btn"
                onClick={handleIncrement}
              >
                ADD TO CART
              </button>
            )}
          </div>
        ) : (
          <p className="not-available">Not available</p>
        )}
      </div>
    </div>
  )
}

export default DishCard
