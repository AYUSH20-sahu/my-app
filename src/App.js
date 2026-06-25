import { Component } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

import LoginForm from './components/LoginForm'
import Home from './components/Home'
import Products from './components/Products'
import ProductItemDetails from './components/ProductItemDetails'
import Cart from './components/Cart'
import Payment from './components/Payment'
import OrderPlaced from './components/OrderPlaced'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import CartContext from './context/CartContext'

import './App.css'

class App extends Component {
  state = {
    cartList: [],
  }

  componentDidMount() {
    const savedCart = localStorage.getItem('cartList')
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart)
        if (Array.isArray(parsedCart)) {
          this.setState({ cartList: parsedCart })
        }
      } catch (e) {
        // ignore invalid stored cart
      }
    }
  }

  componentDidUpdate(prevProps, prevState) {
    const { cartList } = this.state

    if (prevState.cartList !== cartList) {
      localStorage.setItem('cartList', JSON.stringify(cartList))
    }
  }

  addCartItem = product => {
    this.setState(prevState => {
      const productExists = prevState.cartList.find(
        eachCartItem => eachCartItem.id === product.id,
      )

      if (productExists) {
        return {
          cartList: prevState.cartList.map(eachCartItem => {
            if (eachCartItem.id === product.id) {
              const updatedQuantity =
                eachCartItem.quantity + (product.quantity || 1)
              return { ...eachCartItem, quantity: updatedQuantity }
            }
            return eachCartItem
          }),
        }
      }

      return {
        cartList: [
          ...prevState.cartList,
          { ...product, quantity: product.quantity || 1 },
        ],
      }
    })
  }

  clearCart = () => {
    this.setState({ cartList: [] })
  }

  deleteCartItem = id => {
    this.setState(prevState => ({
      cartList: prevState.cartList.filter(
        eachCartItem => eachCartItem.id !== id,
      ),
    }))
  }

  incrementCartItemQuantity = id => {
    this.setState(prevState => ({
      cartList: prevState.cartList.map(eachCartItem => {
        if (eachCartItem.id === id) {
          return { ...eachCartItem, quantity: eachCartItem.quantity + 1 }
        }
        return eachCartItem
      }),
    }))
  }

  decrementCartItemQuantity = id => {
    this.setState(prevState => {
      const updatedCartList = prevState.cartList
        .map(eachCartItem => {
          if (eachCartItem.id !== id) {
            return eachCartItem
          }

          return { ...eachCartItem, quantity: eachCartItem.quantity - 1 }
        })
        .filter(eachCartItem => eachCartItem.quantity > 0)

      return { cartList: updatedCartList }
    })
  }

  render() {
    const { cartList } = this.state

    return (
      <BrowserRouter>
        <CartContext.Provider
          value={{
            cartList,
            addCartItem: this.addCartItem,
            deleteCartItem: this.deleteCartItem,
            clearCart: this.clearCart,
            incrementCartItemQuantity: this.incrementCartItemQuantity,
            decrementCartItemQuantity: this.decrementCartItemQuantity,
          }}
        >
          <Routes>
            <Route path="/login" element={<LoginForm />} />
            <Route path="/" element={<ProtectedRoute component={Home} />} />
            <Route
              path="/products"
              element={<ProtectedRoute component={Products} />}
            />
            <Route
              path="/products/:id"
              element={<ProtectedRoute component={ProductItemDetails} />}
            />
            <Route path="/cart" element={<ProtectedRoute component={Cart} />} />
            <Route
              path="/payment"
              element={<ProtectedRoute component={Payment} />}
            />
            <Route
              path="/order-placed"
              element={<ProtectedRoute component={OrderPlaced} />}
            />
            <Route path="/not-found" element={<NotFound />} />
            <Route path="*" element={<Navigate to="/not-found" replace />} />
          </Routes>
        </CartContext.Provider>
      </BrowserRouter>
    )
  }
}

export default App
