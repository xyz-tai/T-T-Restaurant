import React from "react";
function Home() {
    return(
        <div className="home">
            <section className="hero">
                <div className="hero-content">
                    <p className="welcome"> WELCOME TO T&T RESTAURANT</p>
                <h1>
                    Delicious Food,
                    <br />
                    Delivered With Love.
                </h1>
                <p className="hero-text">
                    Enjoy delicious burgers, pizza, sharwama,
                    crispy chicken and more. Freshly prepared
                    to make every bite special.
                </p>
                <button className="hero-btn">
                    Explore Our Menu
                </button>
                </div>
                <div className="hero-image">
                    <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800" 
                    alt="Delicious burger"
                     />
                </div>
            </section>
            <section className="featured">
                <h2>Why Choose T&T</h2>
                <div className="features">
                    <div className="feature-card">
                        <h3>Fresh Food</h3>
                        <p>Fresh ingredients in every meal</p>
                    </div>
                    <div className="feature-card">
                        <h3>Fast Delivery</h3>
                        <p>Your favourite meals delivered quickly</p>
                    </div>
                    <div className="feature-card">
                        <h3>Great Taste</h3>
                        <p>Delicious meals you'll always love</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
export default Home;