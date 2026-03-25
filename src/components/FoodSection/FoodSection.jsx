import React, { use, useState } from 'react';
import FoodCard from '../FoodCard/FoodCard';
import Cart from '../Cart/Cart';
 import { ToastContainer, toast } from 'react-toastify';

const FoodSection = ({ foodDataRes }) => {
    
    const data = use(foodDataRes);
    const foods = data.meals;
    const [cart, setCart] = useState([]);

    const addToCart = (foodData) =>{
        setCart([...cart, foodData]);
    }
    
    const placeOrder = () =>{
        toast.success("Order Placed Successfully!");
        setCart([]);
    }
    return (
        <div className='food-section-container'>
            <div style={{width: "75%"}} className='food-section'>
            {
                foods.map(food => <FoodCard addToCart={addToCart} food={food}></FoodCard>)
            }
        </div>
        <div style={{width: "25%", backgroundColor: "#f0f0f0", padding: "20px", marginTop: "20px", marginRight: "20px", borderRadius: "20px"}}>
            <h2>Carts</h2>
            <Cart cart={cart}></Cart>
            <button className='orderBtn' onClick={placeOrder}>Order</button>
        </div>
          <ToastContainer />
        </div>
        
    );
};

export default FoodSection;