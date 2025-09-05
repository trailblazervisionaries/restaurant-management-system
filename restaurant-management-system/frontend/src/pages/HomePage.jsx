import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import axios from "axios";
import "./Home.css";
//import AppRoutes from "../routes/AppRoutes";

function Home({ setUser }) {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const checkUser = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/auth/me", {
          withCredentials: true,
        });

        const user = res.data.user;
        setUser(user);

        if (location.pathname === "/login") {
          if (user.role === "admin") navigate("/admin");
          else if (user.role === "waiter") navigate("/waiter");
          else if (user.role === "cook") navigate("/cook");
          else if (user.role === "manager") navigate("/manager");
        }
      } catch (err) {
        if (location.pathname === "/login") {
          navigate("/login");
        }
      }
    };

    checkUser();
  }, [navigate, setUser, location.pathname]);

  const [menuItems] = useState([
    { id: 1, title: "🍕 Pizza", desc: "Cheesy delight with toppings", price: 250 },
    { id: 2, title: "🍔 Burger", desc: "Juicy and tasty", price: 180 },
    { id: 3, title: "🥗 Salad", desc: "Fresh and healthy", price: 120 },
    { id: 4, title: "🌮 Taco", desc: "Spicy and flavorful", price: 200 },
    { id: 5, title: "🍝 Pasta", desc: "Classic Italian delight", price: 220 },
    { id: 6, title: "🍩 Donut", desc: "Sweet treat for dessert", price: 80 },
  ]);

  const handleAddToCart = (item) => {
    alert(`${item.title} added to cart!`);
  };

  return (
    <div>
      <Navbar />
      {/* ✅ Hero Banner with Image from public folder */}
      <section
        className="hero"
        style={{ backgroundImage: `url("/Northern_Banner.png")` }}
      >

      </section>


      {/* Popular Menu Section */}
      <section className="menu-section">
        <h2>Our Popular Dishes</h2>
        <div className="menu-grid">
          {menuItems.map((item) => (
            <MenuCard key={item.id} item={item} onAdd={handleAddToCart} />
          ))}
        </div>
      </section>

      {/* About Us Section */}
      <section className="about">
        <div className="about-content">
          <h2>About Us</h2>
          <p>
            At <strong>Foodies Hub</strong>, we believe in more than just serving food —
            we serve happiness. From crispy pizzas to fresh salads, every bite is
            prepared with quality ingredients & a lot of care.
          </p>
          <p>Our mission is to bring the best flavors of the world right to your plate. 🍽️</p>
        </div>
        <div className="about-image">
          <img src="img.png" alt="Restaurant Interior" />
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <h2>What Our Customers Say</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <p>“The best pizza I’ve ever had! Absolutely loved it.”</p>
            <span>- Rahul</span>
          </div>
          <div className="testimonial-card">
            <p>“Amazing ambiance and the food tastes heavenly.”</p>
            <span>- Priya</span>
          </div>
          <div className="testimonial-card">
            <p>“Fast service, delicious meals, and worth every penny.”</p>
            <span>- Aman</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Foodies Hub | All Rights Reserved</p>
      </footer>
    </div >
  );
}

function MenuCard({ item, onAdd }) {
  return (
    <div className="menu-card">
      <div>
        <h3>{item.title}</h3>
        <p>{item.desc}</p>
      </div>
      <div className="menu-footer">
        <p>₹{item.price}</p>
        <button onClick={() => onAdd(item)}>Add to Cart</button>
      </div>
    </div>
  );
}

export default Home;
