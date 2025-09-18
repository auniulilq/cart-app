import React from 'react';
import PropTypes from 'prop-types';
import CartItem from './CartItem';

const CartList = ({ products, onInc, onDec, onSetQty }) => {
  return (
    <div className="cart-list">
      {products.map(p => (
        <CartItem
          key={p.id}
          product={p}
          onInc={() => onInc(p.id)}
          onDec={() => onDec(p.id)}
          onSetQty={(q) => onSetQty(p.id, q)}
        />
      ))}
    </div>
  );
};

CartList.propTypes = {
  products: PropTypes.array.isRequired,
  onInc: PropTypes.func.isRequired,
  onDec: PropTypes.func.isRequired,
  onSetQty: PropTypes.func.isRequired
};

export default CartList;
