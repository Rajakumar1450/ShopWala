import React from "react";
import './Navbar.css';
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
export default function Navbar(props) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container-fluid">
        {/* Brand */}
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          {/* Put your logo img here if you have one */}
          <img src="/logo.png" alt="ShopWala" width="36" height="36" className="d-inline-block align-top" />
          <span className="fw-bold">ShopWala</span>
        </Link>

        {/* Mobile toggler */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          {/* Left nav links */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 align-items-lg-center">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>

            {/* Mega categories dropdown */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="/"
                id="categoriesDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Categories
              </a>
              <div className="dropdown-menu mega-dropdown p-3" aria-labelledby="categoriesDropdown">
                <div className="row">
                  <div className="col-6 col-md-4">
                    <h6 className="small fw-semibold">Electronics</h6>
                    <ul className="list-unstyled">
                      <li><a className="dropdown-item" href="/">Smartphones</a></li>
                      <li><a className="dropdown-item" href="/">Laptops</a></li>
                      <li><a className="dropdown-item" href="/">Audio</a></li>
                    </ul>
                  </div>
                  <div className="col-6 col-md-4">
                    <h6 className="small fw-semibold">Fashion</h6>
                    <ul className="list-unstyled">
                      <li><a className="dropdown-item" href="/">Men's Fashion</a></li>
                      <li><a className="dropdown-item" href="/">Women's Fashion</a></li>
                      <li><a className="dropdown-item" href="/">Footwear</a></li>
                    </ul>
                  </div>
                  <div className="col-12 col-md-4">
                    <h6 className="small fw-semibold">Home & Daily</h6>
                    <ul className="list-unstyled">
                      <li><a className="dropdown-item" href="/">Groceries</a></li>
                      <li><a className="dropdown-item" href="/">Beauty & Health</a></li>
                      <li><a className="dropdown-item" href="/">Kitchen</a></li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>

            <li className="nav-item d-none d-lg-block">
              <a className="nav-link" href="/about">About</a>
            </li>
          </ul>

          {/* Center search */}
          <form className="d-flex mx-lg-3 flex-grow-1" role="search" onSubmit={(e)=>e.preventDefault()}>
            <div className="input-group w-100">
              <select className="form-select" style={{maxWidth: '150px'}}>
                <option value="">All</option>
                <option>Electronics</option>
                <option>Fashion</option>
                <option>Groceries</option>
              </select>
              <input
                type="search"
                className="form-control"
                placeholder="Search for products, brands and more"
                aria-label="Search"
              />
              <button className="btn btn-primary" type="submit">Search</button>
            </div>
          </form>

          {/* Right side icons */}
          <ul className="navbar-nav ms-3 align-items-center">
            {/* Wishlist (optional) */}
            <li className="nav-item me-2">
              <a className="nav-link position-relative" href="/wishlist" title="Wishlist">
                <i className="bi bi-heart fs-5" />
              </a>
            </li>

            {/* Account dropdown */}
            <li className="nav-item dropdown me-2">
              <a
                className="nav-link dropdown-toggle d-flex align-items-center"
                href="/"
                id="accountDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <i className="bi bi-person-circle fs-5 me-1" />
                <span className="d-none d-lg-inline">Account</span>
              </a>
              <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="accountDropdown">
                <li><Link className="dropdown-item" to="/login">Sign in</Link></li>
                <li><Link className="dropdown-item" to="/register">Create account</Link></li>
                <li><hr className="dropdown-divider" /></li>
                <li><a className="dropdown-item" href="/orders">Orders</a></li>
                <li><a className="dropdown-item" href="/profile">Profile</a></li>
              </ul>
            </li>

            {/* Cart */}
            {/* <li className="nav-item">
              <a className="nav-link position-relative" href="/cart" title="Cart">
                <i className="bi bi-cart-fill fs-5" />
                Cart
                {props.cartCount > 0 && (
                  <span className="badge bg-danger rounded-pill position-absolute top-0 start-100 translate-middle">
                    {props.cartCount}
                  </span>
                )}
              </a>
            </li> */}
                  <button
          className="btn btn-success my-1"
        >
         cart{props.cartCount}       
        </button>
          </ul>
        </div>
      </div>
    </nav>
  );
}
Navbar.propTypes={
  cartCount:PropTypes.string.isRequired,
  cartText:PropTypes.string.isRequired
};
Navbar.defaultProps={
  cartCount: "0",
  cartText: "cart"
};