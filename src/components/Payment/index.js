import {useContext} from 'react'
import {Link, useNavigate} from 'react-router-dom'

import Header from '../Header'
import CartContext from '../../context/CartContext'

import './index.css'

const Payment = () => {
  const navigate = useNavigate()
  const {cartList, clearCart} = useContext(CartContext)

  const totalAmount = cartList.reduce(
    (acc, eachCartItem) => acc + eachCartItem.price * eachCartItem.quantity,
    0,
  )

  const onPayNow = () => {
    clearCart()
    navigate('/order-placed', {replace: true})
  }

  if (cartList.length === 0) {
    return (
      <>
        <Header />
        <div className="payment-empty-container">
          <h1 className="payment-empty-heading">Your cart is empty</h1>
          <Link to="/products">
            <button type="button" className="payment-empty-button">
              Shop Products
            </button>
          </Link>
        </div>
      </>
    )
  }

  return (
    <>
      <Header />
      <div className="payment-container">
        <h1 className="payment-heading">Payment</h1>
        <p className="payment-text">
          Review your order and click <strong>Pay Now</strong> to complete the
          purchase.
        </p>
        <div className="payment-summary">
          <div className="payment-summary-row">
            <span className="payment-summary-label">Items</span>
            <span className="payment-summary-value">{cartList.length}</span>
          </div>
          <div className="payment-summary-row">
            <span className="payment-summary-label">Total</span>
            <span className="payment-summary-value">Rs {totalAmount}/-</span>
          </div>
        </div>
        <button type="button" className="payment-button" onClick={onPayNow}>
          Pay Now
        </button>
      </div>
    </>
  )
}

export default Payment
