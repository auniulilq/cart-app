import React from 'react';
import PropTypes from 'prop-types';
import Counter from './Counter';

const CartItem = ({ product, onInc, onDec, onSetQty }) => {
  const total = (product.price || 0) * (product.qty || 0);

  return (
    <div className="cart-item">
      <img className="thumb" src={product.image} alt={product.title} />
      <div className="info">
        <h3 className="title">{product.title}</h3>
        <div className="price">{formatCurrency(product.price)}</div>
      </div>

      <Counter qty={product.qty} onInc={onInc} onDec={onDec} onSetQty={onSetQty} />

      <div className="item-total">{formatCurrency(total)}</div>
    </div>
  );
};

function formatCurrency(n) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n);
}

CartItem.propTypes = {
  product: PropTypes.object.isRequired,
  onInc: PropTypes.func.isRequired,
  onDec: PropTypes.func.isRequired,
  onSetQty: PropTypes.func.isRequired
};

export default CartItem;
