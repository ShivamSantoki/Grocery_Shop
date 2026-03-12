import React from "react";
import "./Blogs.css"; // Importing the external CSS

const blogsData = [
  {
    id: 1,
    title: "5 Tips for Healthy Eating",
    author: "John Doe",
    date: "March 15, 2025",
    content: "Discover simple and effective tips for maintaining a healthy diet.",
    image: "https://img.icons8.com/ios-filled/100/apple.png"
  },
  {
    id: 2,
    title: "Why Organic Products Matter",
    author: "Jane Smith",
    date: "March 20, 2025",
    content: "Learn the benefits of consuming organic produce for a healthier lifestyle.",
    image: "https://img.icons8.com/ios-filled/100/leaf.png"
  },
  {
    id: 3,
    title: "The Future of Grocery Shopping",
    author: "Alice Brown",
    date: "March 25, 2025",
    content: "How technology is revolutionizing the way we shop for groceries.",
    image: "https://img.icons8.com/ios-filled/100/trend.png"
  },
];

const Blogs = () => {
  return (
    <div className="blogs-container">
      <h1 className="blogs-title">Latest Blogs</h1>
      
      <div className="blogs-grid">
        {blogsData.map(blog => (
          <div className="blog-card" key={blog.id}>
            <img src={blog.image} alt="Blog Thumbnail" className="blog-image" />
            <div className="blog-info">
              <h2>{blog.title}</h2>
              <p className="author-date">
                By {blog.author} on {blog.date}
              </p>
              <p className="blog-content">{blog.content}</p>
              <a href="#" className="read-more">Read More...</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blogs;
