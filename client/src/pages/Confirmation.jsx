import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Spinner, Alert, Card } from 'react-bootstrap';

function Confirmation() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`/api/orders/${orderId}`)
      .then(res => setOrder(res.data))
      .catch(() => setError('Order not found'))
      .finally(() => setLoading(false));
  }, [orderId]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '60vh' }}>
        <Spinner animation="border" variant="success" />
      </div>
    );
  }

  if (error) return <Alert variant="danger" className="m-4">{error}</Alert>;

  return (
    <div className="container py-5">
      <div className="text-center mb-4">
        <div className="display-1 text-success">&#10003;</div>
        <h1 className="fw-bold text-success">Payment Successful!</h1>
        <p className="text-muted">Thank you for your order. Your payment has been processed.</p>
      </div>
      <Card className="mx-auto shadow-sm border-0" style={{ maxWidth: '600px' }}>
        <Card.Body>
          <h5 className="mb-3">Order #{order.id}</h5>
          <p className="text-muted mb-1"><strong>Customer:</strong> {order.customer.name}</p>
          <p className="text-muted mb-1"><strong>Email:</strong> {order.customer.email}</p>
          <p className="text-muted mb-1"><strong>Address:</strong> {order.customer.address}, {order.customer.city} {order.customer.zip}</p>
          <p className="text-muted mb-3"><strong>Payment:</strong> Card ending in {order.payment.last4}</p>
          <hr />
          <h6 className="mb-2">Items</h6>
          {order.items.map(item => (
            <div key={item.id} className="d-flex justify-content-between mb-1">
              <span className="small">{item.name} x {item.quantity}</span>
              <span className="small">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <hr />
          <div className="d-flex justify-content-between">
            <strong>Total Paid</strong>
            <strong className="text-primary h5">${order.total.toFixed(2)}</strong>
          </div>
        </Card.Body>
      </Card>
      <div className="text-center mt-4">
        <Link to="/" className="btn btn-primary">Continue Shopping</Link>
      </div>
    </div>
  );
}

export default Confirmation;
