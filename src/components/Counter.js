import React from 'react';
import PropTypes from 'prop-types';

const Counter = ({ qty, onInc, onDec, onSetQty }) => {
  const handleChange = (e) => {
    const v = parseInt(e.target.value, 10);
    if (Number.isNaN(v)) return;
    onSetQty(v);
  };

  return (
    <div className="counter">
      <button onClick={onDec} aria-label="decrease">-</button>
      <input type="number" min="0" value={qty} onChange={handleChange} />
      <button onClick={onInc} aria-label="increase">+</button>
    </div>
  );
};

Counter.propTypes = {
  qty: PropTypes.number.isRequired,
  onInc: PropTypes.func.isRequired,
  onDec: PropTypes.func.isRequired,
  onSetQty: PropTypes.func.isRequired
};

export default Counter;
