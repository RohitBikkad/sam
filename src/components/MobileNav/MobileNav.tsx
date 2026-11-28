import { NavLink } from 'react-router-dom';
import { Home, ShoppingBag, Calendar, ShoppingCart, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './MobileNav.css';

export default function MobileNav() {
  const { totalItems } = useCart();

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile quick navigation">
      <NavLink to="/" end className={({ isActive }) => `mbn-item${isActive ? ' active' : ''}`}>
        <Home size={20} strokeWidth={2} />
        <span>Home</span>
      </NavLink>
      <NavLink to="/shop" className={({ isActive }) => `mbn-item${isActive ? ' active' : ''}`}>
        <ShoppingBag size={20} strokeWidth={2} />
        <span>Shop</span>
      </NavLink>
      <NavLink to="/services" className={({ isActive }) => `mbn-item${isActive ? ' active' : ''}`}>
        <Calendar size={20} strokeWidth={2} />
        <span>Services</span>
      </NavLink>
      <NavLink to="/cart" className={({ isActive }) => `mbn-item${isActive ? ' active' : ''}`}>
        <span className="mbn-icon-wrap">
          <ShoppingCart size={20} strokeWidth={2} />
          {totalItems > 0 && <span className="mbn-badge">{totalItems}</span>}
        </span>
        <span>Cart</span>
      </NavLink>
      <NavLink to="/account" className={({ isActive }) => `mbn-item${isActive ? ' active' : ''}`}>
        <User size={20} strokeWidth={2} />
        <span>Account</span>
      </NavLink>
    </nav>
  );
}

