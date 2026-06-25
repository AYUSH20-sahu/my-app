import {useNavigate} from 'react-router-dom'
import Header from '../Header'
import CartListView from '../CartListView'
import EmptyCartView from '../EmptyCartView'
import CartContext from '../../context/CartContext'
import './index.css'

const Cart = () => {
  const navigate = useNavigate()

  return (
    <CartContext.Consumer>
      {value => {
        const {cartList, clearCart} = value
        const showEmptyView = cartList.length === 0
        const totalAmount = cartList.reduce(
          (acc, eachCartItem) =>
            acc + eachCartItem.price * eachCartItem.quantity,
          0,
        )

        const onCheckout = () => {
          navigate('/payment')
        }

        const onClearCart = () => {
          clearCart()
        }

        return (
          <>
            <Header />
            {showEmptyView ? (
              <EmptyCartView />
            ) : (
              <div className="cart-container">
                <div className="cart-content-container">
                  <h1 className="cart-heading">My Cart</h1>
                  <CartListView />
                  <div className="cart-actions">
                    <button
                      type="button"
                      className="cart-clear-btn"
                      onClick={onClearCart}
                    >
                      Clear Cart
                    </button>
                    <button
                      type="button"
                      className="cart-checkout-btn"
                      onClick={onCheckout}
                    >
                      Checkout
                    </button>
                  </div>
                  <div className="cart-total-container">
                    <p className="cart-total-label">Total Amount</p>
                    <p className="cart-total-value">Rs {totalAmount}/-</p>
                  </div>
                </div>
              </div>
            )}
          </>
        )
      }}
    </CartContext.Consumer>
  )
}
export default Cart
