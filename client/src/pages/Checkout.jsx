import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext.jsx';
import { Form, Button, Alert, Spinner } from 'react-bootstrap';

function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '', email: '', address: '', city: '', zip: '',
    cardName: '', cardNumber: '', expiry: '', cvv: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="container py-5 text-center">
        <h2>Your cart is empty</h2>
        <Button onClick={() => navigate('/')} variant="primary">Browse Products</Button>
      </div>
    );
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await axios.post('/api/orders', {
        customer: {
          name: form.name,
          email: form.email,
          address: form.address,
          city: form.city,
          zip: form.zip,
        },
        items: cart,
        payment: {
          cardName: form.cardName,
          cardNumber: form.cardNumber,
          expiry: form.expiry,
          cvv: form.cvv,
        },
      });
      clearCart();
      navigate(`/confirmation/${res.data.id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <h1 className="mb-4 fw-bold">Checkout</h1>
      {error && <Alert variant="danger">{error}</Alert>}
      <Form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-lg-7">
            <div className="card shadow-sm border-0 mb-4">
              <div className="card-body">
                <h5 className="mb-3">Customer Information</h5>
                <div className="row g-3">
                  <div className="col-md-6">
                    <Form.Label>Full Name</Form.Label>
                    <Form.Control name="name" value={form.name} onChange={handleChange} required />
                  </div>
                  <div className="col-md-6">
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" name="email" value={form.email} onChange={handleChange} required />
                  </div>
                  <div className="col-12">
                    <Form.Label>Address</Form.Label>
                    <Form.Control name="address" value={form.address} onChange={handleChange} required />
                  </div>
                  <div className="col-md-8">
                    <Form.Label>City</Form.Label>
                    <Form.Control name="city" value={form.city} onChange={handleChange} required />
                  </div>
                  <div className="col-md-4">
                    <Form.Label>ZIP Code</Form.Label>
                    <Form.Control name="zip" value={form.zip} onChange={handleChange} required />
                  </div>
                </div>
              </div>
            </div>

            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h5 className="mb-3">Payment Information</h5>
                <div className="row g-3">
                  <div className="col-12">
                    <Form.Label>Name on Card</Form.Label>
                    <Form.Control name="cardName" value={form.cardName} onChange={handleChange} required />
                  </div>
                  <div className="col-12">
                    <Form.Label>Card Number</Form.Label>
                    <Form.Control
                      name="cardNumber"
                      value={form.cardNumber}
                      onChange={handleChange}
                      maxLength="16"
                      placeholder="1234567812345678"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <Form.Label>Expiry (MM/YY)</Form.Label>
                    <Form.Control
                      name="expiry"
                      value={form.expiry}
                      onChange={handleChange}
                      placeholder="12/27"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <Form.Label>CVV</Form.Label>
                    <Form.Control
                      name="cvv"
                      value={form.cvv}
                      onChange={handleChange}
                      maxLength="4"
                      placeholder="123"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-5 mt-4 mt-lg-0">
            <div className="card shadow-sm border-0">
              <div className="card-body">
                <h5 className="mb-3">Order Summary</h5>
                {cart.map(item => (
                  <div key={item.id} className="d-flex justify-content-between mb-2">
                    <span className="text-muted small">
                      {item.name} x {item.quantity}
                    </span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <hr />
                <div className="d-flex justify-content-between">
                  <strong>Total</strong>
                  <strong className="text-primary h5">${cartTotal.toFixed(2)}</strong>
                </div>
                <Button
                  type="submit"
                  variant="warning"
                  className="w-100 mt-3 fw-bold"
                  disabled={loading}
                >
                  {loading ? <Spinner size="sm" /> : `Pay $${cartTotal.toFixed(2)}`}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Form>
    </div>
  );
}

export default Checkout;
