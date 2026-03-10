import React from 'react';
import './Blogs.css';
import IMAGES from './images';

const Blogs = () => {
  const blogPosts = [
    {
      id: 1,
      title: "The Magic of Tiered Floral Cakes",
      desc: "Step into the world of luxury cake design. From intricate lotus petals to gold veined textures, discover how we create show-stopping birthday masterpieces.",
      img: IMAGES.Birthday16,
      link: "https://www.facebook.com/share/p/1JKUqBAH4w/?mibextid=wwXIfr"
    },
    {
      id: 2,
      title: "The Art of Baking the Perfect Cake",
      desc: "Baking is an art and a science. Learn the tips and tricks we use at Vichithra to ensure every bite is moisture-perfect and every floral detail is flawless.",
      img: IMAGES.Blog2,
      link: "https://www.facebook.com/share/p/186X8CYCLz/?mibextid=wwXIfr"
    }
  ];

  return (
    <section className="blogs py-5" id="blogs" data-aos="fade-up">
      <div className="container">
        <div className="heading text-center mb-5">
          <h2 className="fw-bold display-5">Our Latest Blogs</h2>
          <div className="title-underline"></div>
        </div>

        <div className="row g-4 justify-content-center">
          {blogPosts.map((post) => (
            <div className="col-12 col-lg-6" key={post.id}>
              <div className="blog-card d-md-flex shadow-sm overflow-hidden">
                <div className="blog-img-container">
                  <img src={post.img} alt={post.title} />
                </div>
                <div className="blog-content p-4 d-flex flex-column justify-content-center">
                  <h3 className="h4 fw-bold mb-3">{post.title}</h3>
                  <p className="text-muted small mb-3">{post.desc}</p>
                  <a 
                    href={post.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-learn-more align-self-start"
                  >
                    Learn More
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blogs;