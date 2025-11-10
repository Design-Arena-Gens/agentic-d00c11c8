import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import ThemeToggle from '../shared/ThemeToggle';
import SearchBar from '../shared/SearchBar';
import './NavBar.css';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Products', to: '/products' },
  { label: 'Accessories', to: '/products?category=Audio' },
  { label: 'Deals', to: '/products?promo=true' }
];

function NavBar() {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const cartCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="navbar">
      <div className="navbar__inner container">
        <div className="navbar__left">
          <button
            className="navbar__menu-btn"
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            <span />
            <span />
            <span />
          </button>
          <Link to="/" className="navbar__brand">
            Elite <span>Electronics</span>
          </Link>
        </div>

        <nav className={`navbar__links ${mobileOpen ? 'is-open' : ''}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `navbar__link ${isActive ? 'is-active' : ''}`
              }
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <SearchBar
            onSubmit={(value) => {
              navigate(`/products?search=${encodeURIComponent(value)}`);
            }}
          />
          <ThemeToggle />
          {user ? (
            <div className="navbar__user">
              <button
                className="navbar__chip"
                type="button"
                onClick={() => navigate('/account')}
              >
                {user.name}
              </button>
              <button
                className="navbar__logout"
                type="button"
                onClick={logout}
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              className="navbar__chip"
              type="button"
              onClick={() => navigate('/account')}
            >
              Sign in
            </button>
          )}
          <button
            className="navbar__cart"
            type="button"
            onClick={() => navigate('/cart')}
          >
            Cart
            {cartCount > 0 && <span className="navbar__cart-count">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}

export default NavBar;
