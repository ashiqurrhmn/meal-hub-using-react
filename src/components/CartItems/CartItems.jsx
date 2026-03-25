import React from "react";

const CartItems = ({food}) => {
  return (
    <div className="cartItems">
      <img src={food.strMealThumb} alt="" />
      <h3>{food.strMeal}</h3>
    </div>
  );
};

export default CartItems;
