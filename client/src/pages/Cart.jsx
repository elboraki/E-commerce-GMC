import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  if (cart.length === 0) {
    return (
      <div className="container py-5 text-center">
        <h2 className="mb-3">Your cart is empty</h2>
        <Link to="/" className="btn btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h1 className="mb-4 fw-bold">Shopping Cart</h1>
      <div className="row">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0">
            <ul className="list-group list-group-flush">
              {cart.map(item => (
                <li key={item.id} className="list-group-item p-3">
                  <div className="d-flex align-items-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                      className="rounded me-3"
                      onError={(e) => { e.target.src = 'https://via.placeholder.com/80'; }}
                    />
                    <div className="flex-grow-1">
                      <h6 className="mb-1">{item.name}</h6>
                      <p className="text-primary mb-0">${item.price}</p>
                    </div>
                    <div className="d-flex align-items-center">
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >-</button>
                      <span className="mx-3 fw-bold">{item.quantity}</span>
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >+</button>
                    </div>
                    <div className="ms-3 text-end" style={{ minWidth: '90px' }}>
                      <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                    </div>
                    <button
                      className="btn btn-link text-danger ms-2"
                      onClick={() => removeFromCart(item.id)}
                    >Remove</button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="col-lg-4 mt-4 mt-lg-0">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="card-title mb-3">Order Summary</h5>
              <div className="d-flex justify-content-between mb-2">
                <span>Items</span>
                <span>{cart.reduce((s, i) => s + i.quantity, 0)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Shipping</span>
                <span className="text-success">Free</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-3">
                <strong>Total</strong>
                <strong className="text-primary h5">${cartTotal.toFixed(2)}</strong>
              </div>
              <Link to="/checkout" className="btn btn-warning w-100 fw-bold">
                Proceed to Checkout
              </Link>
              <Link to="/" className="btn btn-link w-100 mt-2">Continue Shopping</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
