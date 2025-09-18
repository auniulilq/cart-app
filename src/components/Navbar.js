import React from "react";
import PropTypes from "prop-types";

const Navbar = ({ totalItems }) => {
  return (
    <nav className="navbar">
      <div className="col"></div>
      <div className="col">MyStore</div>
      <div className="col">    🛒 <span className="badge">{totalItems}</span></div>
      <div className="col">
      </div>
    </nav>
  );
};

Navbar.propTypes = {
  totalItems: PropTypes.number.isRequired,
};

export default Navbar;
