import {useContext} from 'react'
import {useHistory} from 'react-router-dom'
import CartContext from '../../context/CartContext'
import Header from '../Header'
import './index.css'

const Cart = () => {
  const {
    cartList,
    removeCartItem,
    removeAllCartItems,
    incrementCartItemQuantity,
    decrementCartItemQuantity,
  } = useContext(CartContext)
  const history = useHistory()

  if (cartList.length === 0) {
    return (
      <div className="cart-empty">
        <Header onCartClick={() => history.push('/cart')} />
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-empty-cart-img.png"
          alt="empty cart"
          className="empty-cart-img"
        />
        <h2 className="empty-text">Your Cart is Empty</h2>
      </div>
    )
  }

  const total = cartList.reduce(
    (sum, item) => sum + item.cost * item.quantity,
    0,
  )

  return (
    <div className="cart-page">
      <Header onCartClick={() => history.push('/cart')} />
      <div className="cart-content">
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button
            type="button"
            className="remove-all"
            onClick={removeAllCartItems}
          >
            Remove All
          </button>
        </div>

        <div className="cart-list">
          {cartList.map(item => (
            <div key={item.id} className="cart-item">
              <img src={item.imageUrl} alt={item.name} className="cart-img" />
              <div className="cart-info">
                <h3>{item.name}</h3>
                <p className="cart-price">₹{item.cost}</p>

                <div className="qty-controls">
                  <button
                    type="button"
                    onClick={() => decrementCartItemQuantity(item.id)}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => incrementCartItemQuantity(item.id)}
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => removeCartItem(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <h3 className="cart-total">Total: ₹{total.toFixed(2)}</h3>
      </div>
    </div>
  )
}

export default Cart
