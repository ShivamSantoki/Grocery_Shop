import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/nav/Navbar";
import About from "./components/about/About";
//import Home from "./components/home/Home";
import Features from "./components/features/Features";
import Blogs from "./components/blogs/Blogs";
import Contact from "./components/contact/Contact";
import Profile from "./components/profile/Profile";
import Order from "./components/order/Order";
import Home from "./components/home/Home";

// Sample pages for navigation
//const Home = () => <h1>Home Page</h1>;
//const About = () => <h1>About Page</h1>;
//const Features = () => <h1>Features Page</h1>;
//const Blogs = () => <h1>Blogs Page</h1>;
//const Contact = () => <h1>Contact Page</h1>;
//const Profile = () => <h1>Profile Page</h1>;
//const Order = () => <h1>Order Page</h1>;

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
        <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Features />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/order" element={<Order />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
