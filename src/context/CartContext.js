import {createContext, useState} from 'react'

const CartContext = createContext()

export const CartProvider = ({children}) => {
  const [cartList, setCartList] = useState([])

  const addCartItem = newItem => {
    const existingItem = cartList.find(item => item.id === newItem.id)
    if (existingItem) {
      setCartList(prev =>
        prev.map(item =>
          item.id === newItem.id
            ? {...item, quantity: item.quantity + newItem.quantity}
            : item,
        ),
      )
    } else {
      setCartList(prev => [...prev, newItem])
    }
  }

  const removeCartItem = id => {
    setCartList(prev => prev.filter(item => item.id !== id))
  }

  const incrementCartItemQuantity = id => {
    setCartList(prev =>
      prev.map(item =>
        item.id === id ? {...item, quantity: item.quantity + 1} : item,
      ),
    )
  }

  const decrementCartItemQuantity = id => {
    setCartList(prev =>
      prev
        .map(item =>
          item.id === id ? {...item, quantity: item.quantity - 1} : item,
        )
        .filter(item => item.quantity > 0),
    )
  }

  const removeAllCartItems = () => setCartList([])

  return (
    <CartContext.Provider
      value={{
        cartList,
        addCartItem,
        removeCartItem,
        incrementCartItemQuantity,
        decrementCartItemQuantity,
        removeAllCartItems,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export default CartContext
