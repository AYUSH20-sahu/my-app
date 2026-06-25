import {Link} from 'react-router-dom'

import Header from '../Header'

import './index.css'

const OrderPlaced = () => (
  <>
    <Header />
    <div className="order-placed-container">
      <div className="order-placed-card">
        <h1 className="order-placed-heading">Order Placed Successfully!</h1>
        <p className="order-placed-text">
          Thank you for your purchase. We are processing your order and will
          update you shortly.
        </p>
        <Link to="/products">
          <button type="button" className="order-placed-button">
            Continue Shopping
          </button>
        </Link>
      </div>
    </div>
  </>
)

export default OrderPlaced
