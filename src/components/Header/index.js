import {useContext} from 'react'
import {useHistory} from 'react-router-dom'
import Cookies from 'js-cookie'
import CartContext from '../../context/CartContext'
import './index.css'

const Header = () => {
  const {cartList} = useContext(CartContext)
  const history = useHistory()

  const totalCount =
    cartList?.reduce((acc, item) => acc + item.quantity, 0) || 0

  const onClickLogo = () => {
    history.push('/')
  }

  const onClickCart = () => {
    history.push('/cart')
  }

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <header className="header">
      <div className="header-content">
        <button type="button" className="logo-btn" onClick={onClickLogo}>
          🍴 NxtMart Restaurant
        </button>
        <div className="header-right">
          <button
            type="button"
            className="cart-icon"
            data-testid="cart"
            onClick={onClickCart}
          >
            <span className="cart-svg">🛒</span>
            <span className="cart-count">{totalCount}</span>
          </button>
          <button type="button" className="logout-btn" onClick={onClickLogout}>
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
