import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/actions/authActions';
import 'bootstrap/dist/css/bootstrap.min.css';

const Navbar = () => {
  const { isAuthenticated, user } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <>
      {/* ✅ Internal CSS */}
      <style>
        {`
        .custom-navbar {
          background: rgba(30, 30, 60, 0.6);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255,255,255,0.1);
          padding: 12px 0;
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .brand-logo {
          font-size: 22px;
          font-weight: bold;
          color: #fff !important;
        }

        .custom-link {
          color: #ddd !important;
          position: relative;
          transition: 0.3s;
        }

        .custom-link::after {
          content: "";
          position: absolute;
          width: 0%;
          height: 2px;
          background: #00f2fe;
          left: 0;
          bottom: -3px;
          transition: 0.3s;
        }

        .custom-link:hover::after {
          width: 100%;
        }

        .custom-link:hover {
          color: #fff !important;
        }

        .user-badge {
          background: rgba(255,255,255,0.15);
          padding: 5px 12px;
          border-radius: 20px;
          color: #fff;
          font-size: 14px;
        }

        .logout-btn {
          background: linear-gradient(45deg, #ff416c, #ff4b2b);
          border: none;
          color: white;
          padding: 6px 14px;
          border-radius: 20px;
          transition: 0.3s;
        }

        .logout-btn:hover {
          transform: scale(1.05);
        }

        .login-btn {
          background: linear-gradient(45deg, #00f2fe, #4facfe);
          color: white !important;
          padding: 6px 14px;
          border-radius: 20px;
          text-decoration: none;
          transition: 0.3s;
        }

        .login-btn:hover {
          transform: scale(1.05);
        }

        .custom-toggler {
          border: none;
          color: white;
          font-size: 20px;
        }
        `}
      </style>

      <nav className="navbar navbar-expand-lg custom-navbar">
        <div className="container">
          
          <Link className="navbar-brand brand-logo" to="/">
            🚀 Product Manager
          </Link>
          
          <button
            className="navbar-toggler custom-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            ☰
          </button>
          
          <div className="collapse navbar-collapse" id="navbarNav">
            
            <ul className="navbar-nav me-auto">
              {isAuthenticated && (
                <li className="nav-item">
                  <Link className="nav-link custom-link" to="/add-product">
                    ➕ Add Product
                  </Link>
                </li>
              )}
            </ul>
            
            <ul className="navbar-nav align-items-center">
              {isAuthenticated ? (
                <>
                  <li className="nav-item">
                    <span className="user-badge">
                      👤 {user?.username}
                    </span>
                  </li>
                  <li className="nav-item ms-2">
                    <button className="logout-btn" onClick={handleLogout}>
                      Logout
                    </button>
                  </li>
                </>
              ) : (
                <li className="nav-item">
                  <Link className="login-btn" to="/login">
                    Login
                  </Link>
                </li>
              )}
            </ul>

          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;