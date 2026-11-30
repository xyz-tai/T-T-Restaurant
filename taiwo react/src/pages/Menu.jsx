import React from "react";
const foods = [
    {
        id: 1,
        name:'Classic Burger',
        price: 4500,
        category: 'Burger',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500',
        description: 'Juicy beef burger with fresh vegetables and cheese.'
    },
    {
        id: 2,
        name: 'Pepperoni Pizza',
        price: 8500,
        category: 'Pizza',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500',
        description: 'Delicious pizza topped with cheese and pepperoni.'

    },
    {
        id: 3,
        name: 'Chicken Sharwama',
        price: 4000,
        category: 'sharwama',
        image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500',
        description: 'Fresh sharwama filled with chicken and vegetables.'

    },
    {
        id: 4,
        name: 'Fried Chicken',
        price: 5500,
        category: 'Chicken',
        image:'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500',
        description: 'Crsipy golden chicken prepared with special spices.'

    },
    {
        id: 5,
        name: 'French Fries',
        price: 2500,
        category:'Sides',
        image:'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500',
        description: 'cripsy and delicious golden potato fries.'

    },
    {
        id: 6,
        name: 'Chocolate Milkshake',
        price: 3000,
        category: 'Drinks',
        image:'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500',
        description: 'Rich and creamy chocolate milkshake.'

    }
];
function Menu({ cart, addToCart, removeFromCart}) {
    return(
        <section className="menu-section">
            <div className="menu-heading">
                <p>Our MENU</p>
                <h1>Explore Our Delicious Meals</h1>
                <span>Fresh food, amazing taste and great prices</span>
            </div>
            <div className="cart-section">
                <h2> Your SHopping Cart ({cart.length})</h2>
                {cart.length === 0 ?(
                    <p>Your cart is empty.</p>
                ): (
                    cart.map((item, index) =>(
                        <div key={index} className="cart-item">
                            <span>{item.name}- N{item.price.toLocaleString()}</span>
                            <button onClick={() => removeFromCart(index)}>
                                Remove
                            </button>
                        </div>
                    ))
                )}
                <h3>
                    Total: N{cart.reduce((total, item) => total+ item.price, 0).toLocaleString()}
                </h3>
            </div>
            <div className="food-container">
                {
                    foods.map((food) => ( 
                        <div className="food-card" key={food.id}>
                            <img src={food.image} alt={food.name} />
                            <div className="food-info">
                                <h3>{food.name}</h3>
                                <p>{food.description}</p>
                                <div className="food-bottom">
                                    <strong>
                                        N{food.price.toLocaleString()}
                                    </strong>
                                    <button onClick={() => addToCart(food)}>Add to Cart

                                    </button>
                                </div>
                            </div>
                        </div>
                ))}
            </div>
        </section>
    );
}
export default Menu;