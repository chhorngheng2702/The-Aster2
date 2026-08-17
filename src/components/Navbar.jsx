import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { currentUser, isAdmin, logout } = useAuth();

  const closeMenu = () => setMobileMenuOpen(false);

  const navLinkClass = ({ isActive }) =>
    `cursor-pointer transition-colors ${
      isActive ? 'text-gold font-bold border-b border-gold pb-0.5' : 'text-brandBlack hover:text-gold'
    }`;

  const mobileNavLinkClass = ({ isActive }) =>
    `py-2 text-left border-b border-gray-50 cursor-pointer ${
      isActive ? 'text-gold font-bold' : 'hover:text-gold text-brandBlack'
    }`;

  const handleLogout = async () => {
    await logout();
    closeMenu();
  };

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-6 border-b border-gray-200 bg-white md:px-12 lg:px-20">
      <Link
        to="/"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="font-serif text-2xl tracking-widest uppercase cursor-pointer text-left font-semibold text-brandBlack hover:text-gold transition-colors"
      >
        The Aster
      </Link>

      {/* Desktop Navigation Links */}
      <div className="hidden md:flex items-center space-x-8 text-xs font-semibold tracking-wider uppercase">
        <NavLink to="/fleet" className={navLinkClass}>
          The Fleet
        </NavLink>
        <NavLink to="/vision" className={navLinkClass}>
          The Vision
        </NavLink>
        <NavLink to="/contact" className={navLinkClass}>
          Contact
        </NavLink>

        {currentUser && (
          <NavLink to="/my-inquiries" className={navLinkClass}>
            My Inquiries
          </NavLink>
        )}

        {isAdmin && (
          <NavLink to="/admin" className={navLinkClass}>
            Dashboard
          </NavLink>
        )}

        {currentUser ? (
          <button
            type="button"
            onClick={handleLogout}
            className="text-brandBlack hover:text-gold transition-colors cursor-pointer"
          >
            Sign Out
          </button>
        ) : (
          <NavLink to="/login" className={navLinkClass}>
            Sign In
          </NavLink>
        )}
      </div>

      {/* Mobile Menu Trigger */}
      <button
        type="button"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="md:hidden flex flex-col justify-between w-6 h-4 cursor-pointer z-50 relative focus:outline-none"
        aria-label="Toggle Navigation Menu"
      >
        <span className="w-full h-0.5 bg-brandBlack block rounded"></span>
        <span className="w-full h-0.5 bg-brandBlack block rounded"></span>
        <span className="w-full h-0.5 bg-brandBlack block rounded"></span>
      </button>

      {/* Responsive Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-gray-200 flex flex-col px-6 py-8 space-y-4 text-xs font-semibold tracking-wider uppercase shadow-lg md:hidden z-50">
          <NavLink to="/fleet" onClick={closeMenu} className={mobileNavLinkClass}>
            The Fleet
          </NavLink>
          <NavLink to="/vision" onClick={closeMenu} className={mobileNavLinkClass}>
            The Vision
          </NavLink>
          <NavLink to="/contact" onClick={closeMenu} className={mobileNavLinkClass}>
            Contact
          </NavLink>
          {currentUser && (
            <NavLink to="/my-inquiries" onClick={closeMenu} className={mobileNavLinkClass}>
              My Inquiries
            </NavLink>
          )}
          {isAdmin && (
            <NavLink to="/admin" onClick={closeMenu} className={mobileNavLinkClass}>
              Dashboard
            </NavLink>
          )}
          {currentUser ? (
            <button
              type="button"
              onClick={handleLogout}
              className="py-2 text-left cursor-pointer hover:text-gold text-brandBlack"
            >
              Sign Out
            </button>
          ) : (
            <NavLink to="/login" onClick={closeMenu} className={mobileNavLinkClass}>
              Sign In
            </NavLink>
          )}
        </div>
      )}
    </nav>
  );
}
