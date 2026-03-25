import React from "react";
import "./FoodCard.css";

const FoodCard = ({addToCart, food }) => {
  return (
    
      <div className="food-card">
        <img src={food.strMealThumb} alt="" />
        <h3>{food.strMeal}</h3>
        <button onClick={()=>addToCart(food)}>Add to Cart</button>
      </div>
    
  );
};

export default FoodCard;
