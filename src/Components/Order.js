import React, { useState } from "react";
import "../css/styles-order.css";

// This component manages a user's favorite order selection using React state.
// It initializes the order to "pancakes" and dynamically generates buttons for different food items.
// When a button  is clicked, the state updates with the selected order,
// and the button receives a "selected" class for styling. The selected order is displayed dynamically.

function Order() {
    const [order, setOrder] = useState("pancakes");
    const foodItems = ["pancakes", "waffles", "omelette", "french toast"];

    return (
        <div className="order-container">
            <h2>Your Favorite Breakfast Order</h2>
            <div className="buttons-container">
                {foodItems.map((item) => (
                    <button
                        key={item}
                        className={order === item ? "selected" : ""}
                        onClick={() => setOrder(item)}
                    >
                        {item.charAt(0).toUpperCase() + item.slice(1)}
                    </button>
                ))}
            </div>
            <h3>Your order: {order.charAt(0).toUpperCase() + order.slice(1)}</h3>
        </div>
    );
}
export default Order;
