import React from 'react';
import CartItems from '../CartItems/CartItems';

const Cart = ({ cart }) => {
    console.log(cart);
    return (
        <div>
            {cart.map(c => <CartItems food={c}></CartItems>)}
        </div>
    );
};

export default Cart;