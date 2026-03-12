import React from "react";
import { Link } from "react-router-dom";
import "./Home.css"; // External CSS

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Fresh & Organic Groceries Delivered to Your Doorstep</h1>
          <p>Get the best quality fruits, vegetables, dairy, and more at unbeatable prices.</p>
          <Link to="/order" className="btn-primary">Shop Now</Link>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="categories">
        <h2>Shop by Category</h2>
        <div className="category-grid">
          <div className="category-item">
            <img src="https://static.vecteezy.com/system/resources/previews/023/329/198/large_2x/fruits-on-black-background-with-water-splash-generative-ai-photo.jpg" alt="Fruits" />
            <h3>Fruits</h3>
          </div>
          <div className="category-item">
            <img src="https://th.bing.com/th/id/R.c655f6ad4bf1a12f920298b6e087200b?rik=KNLe3mk2jiJUjA&riu=http%3a%2f%2fcontent.kens5.com%2fphoto%2f2017%2f10%2f22%2fvegetables_1508727313637_11456014_ver1.0.jpg&ehk=Fq8Eoa9aKzsUPDZ8DtBhyVemrHDc8oqvw4qs3PvJii8%3d&risl=&pid=ImgRaw&r=0" alt="Vegetables" />
            <h3>Vegetables</h3>
          </div>
          <div className="category-item">
            <img src="https://www.shutterstock.com/image-photo/various-dairy-products-260nw-627224804.jpg" alt="Dairy Products" />
            <h3>Dairy</h3>
          </div>
          <div className="category-item">
            <img src="https://th.bing.com/th/id/OIP.cuhmED-INYe39Zr1bql8GAHaEK?rs=1&pid=ImgDetMain" alt="Snacks" />
            <h3>Snacks</h3>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose">
        <h2>Why Choose Us?</h2>
        <div className="features">
          <div className="feature-item">
            <img src="https://static.vecteezy.com/system/resources/previews/000/335/725/original/organic-product-icon-vector.jpg" alt="Fresh & Organic" />
            <h3>100% Fresh & Organic</h3>
            <p>We provide farm-fresh, organic groceries straight to your home.</p>
          </div>
          <div className="feature-item">
            <img src="https://static.vecteezy.com/system/resources/previews/014/631/796/original/fast-and-free-delivery-with-truck-on-road-vector.jpg" alt="Fast Delivery" />
            <h3>Fast & Free Delivery</h3>
            <p>Enjoy free delivery on orders above $50, delivered within 24 hours.</p>
          </div>
          <div className="feature-item">
            <img src="https://img.freepik.com/premium-vector/best-quality-premium-elegant-symbol-emblem-icon-badge-gold-metallic-logo_567423-465.jpg?w=2000" alt="Best Quality" />
            <h3>Best Quality Guaranteed</h3>
            <p>We ensure top-notch quality with strict quality control measures.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;






