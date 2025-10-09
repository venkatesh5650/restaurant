import {BrowserRouter, Route, Switch, Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'

import Home from './components/Home'
import Login from './components/Login'
import Cart from './components/Cart'
import ProtectedRoute from './components/ProtectedRoute'
import {CartProvider} from './context/CartContext'

import './App.css'

const App = () => {
  const jwtToken = Cookies.get('jwt_token')

  return (
    <CartProvider>
      <BrowserRouter>
        <Switch>
          {/* Login Route */}
          <Route
            exact
            path="/login"
            render={() => (jwtToken ? <Redirect to="/" /> : <Login />)}
          />

          {/* Protected Routes */}
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/cart" component={Cart} />

          {/* Redirect unmatched routes to login or home based on auth */}
          <Route render={() => <Redirect to={jwtToken ? '/' : '/login'} />} />
        </Switch>
      </BrowserRouter>
    </CartProvider>
  )
}

export default App
