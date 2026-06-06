import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { Badge } from 'react-bootstrap';

function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          <span className="text-warning">Mini</span>Shop
        </Link>
        <div className="d-flex align-items-center">
          <Link to="/cart" className="btn btn-outline-light position-relative">
            <span>Cart</span>
            {cartCount > 0 && (
              <Badge
                bg="warning"
                text="dark"
                className="position-absolute top-0 start-100 translate-middle rounded-pill"
              >
                {cartCount}
              </Badge>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
