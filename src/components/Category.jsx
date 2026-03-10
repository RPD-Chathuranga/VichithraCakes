import React, { useState } from 'react';
import IMAGES from './images';
import './Category.css';

const Category = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const products = [
    // --- SPECIAL OCCASION CAKES (12 Images) ---
    { id: 1, title: 'Midnight Gold Masterpiece', img: IMAGES.Birthday11, price: 'Rs. 4,500', desc: 'Deep-blue layers with gold leaf.', category: 'Special Occasion Cakes' },
    { id: 2, title: 'Skyline Traveler', img: IMAGES.Birthday17, price: 'Rs. 4,200', desc: 'Sky-blue cake with airplane and clouds.', category: 'Special Occasion Cakes' },
    { id: 3, title: 'Anniversary Noir & Gold', img: IMAGES.Birthday12, price: 'Rs. 4,500', desc: 'Dark-themed design with gold marbling.', category: 'Special Occasion Cakes' },
    { id: 4, title: 'The Minnie Bow-tique', img: IMAGES.Birthday4, price: 'Rs. 4,500', desc: 'Classic polka-dot Minnie Mouse cake.', category: 'Special Occasion Cakes' },
    { id: 5, title: 'White Rose Elegance', img: IMAGES.wedding1, price: 'Rs. 4,300', desc: 'Textured white frosting with fresh roses.', category: 'Special Occasion Cakes' },
    { id: 6, title: 'Golden Butterfly Dream', img: IMAGES.wedding2, price: 'Rs. 4,200', desc: 'Sunny yellow with whimsical butterflies.', category: 'Special Occasion Cakes' },
    { id: 7, title: 'The Miraculous Duo', img: IMAGES.Love1, price: 'Rs. 4,700', desc: 'Ladybug and Cat Noir themed delight.', category: 'Special Occasion Cakes' },
    { id: 8, title: 'Blushing Pink Slice', img: IMAGES.Love4, price: 'Rs. 4,500', desc: 'Trendy minimalist pink half-cake.', category: 'Special Occasion Cakes' },
    { id: 9, title: 'Medical Milestone', img: IMAGES.GoodLuck4, price: 'Rs. 4,500', desc: 'Pink medical-themed cake for doctors.', category: 'Special Occasion Cakes' },
    { id: 10, title: 'Oxford Corporate', img: IMAGES.GoodLuck2, price: 'Rs. 4,200', desc: 'Sleek square cake with custom logo.', category: 'Special Occasion Cakes' },
    { id: 11, title: 'Bumblebee Prosperity', img: IMAGES.GoodLuck3, price: 'Rs. 4,500', desc: 'Two-tier yellow bee cake.', category: 'Special Occasion Cakes' },
    { id: 12, title: 'Alphabet Surprise', img: IMAGES.GoodLuck1, price: 'Rs. 7,500', desc: 'Cute round cake with colorful 3D letters.', category: 'Special Occasion Cakes' },

    // --- BENTO CAKES (4 Images) ---
    { id: 13, title: 'Bento', img: IMAGES.Bentocake1, price: 'Rs. 1,600', desc: 'Signature lunchbox cake.', category: 'Bento Cakes' },
    { id: 14, title: 'Bento', img: IMAGES.Bentocake2, price: 'Rs. 2,000', desc: 'Cute minimalist design.', category: 'Bento Cakes' },
    { id: 15, title: 'Bento', img: IMAGES.Bentocake3, price: 'Rs. 1,600', desc: 'Perfect for small surprises.', category: 'Bento Cakes' },
    { id: 16, title: 'Bento', img: IMAGES.Bentocake4, price: 'Rs. 1,600', desc: 'Customizable lunchbox treat.', category: 'Bento Cakes' },

    // --- MINI CAKES (5 Images) ---
    { id: 17, title: 'Petite Bloom', img: IMAGES.Minicake1, price: 'Rs. 2,100', desc: 'Small size, big flavor.', category: 'Mini Cakes' },
    { id: 18, title: 'Golden Mini', img: IMAGES.Minicake2, price: 'Rs. 2,200', desc: 'Elegant individual serving.', category: 'Mini Cakes' },
    { id: 19, title: 'Rosebud Mini', img: IMAGES.Minicake3, price: 'Rs. 2,100', desc: 'Delicate floral decoration.', category: 'Mini Cakes' },
    { id: 20, title: 'Classic Mini', img: IMAGES.Minicake4, price: 'Rs. 2,200', desc: 'Simple and sophisticated.', category: 'Mini Cakes' },
    { id: 21, title: 'Velvet Mini', img: IMAGES.Minicake5, price: 'Rs. 3,000', desc: 'Rich and creamy textures.', category: 'Mini Cakes' },

    // --- CUPCAKES (5 Images) ---
   { id: 22, title: 'Swirl Cupcake (24 Pack)', img: IMAGES.Cupcake1, price: 'Rs. 4,200', desc: 'Fluffy sponge with swirl frosting.', category: 'Cupcakes' },
   { id: 23, title: 'Swirl Cupcake (12 Pack)', img: IMAGES.Cupcake2, price: 'Rs. 2,800', desc: 'Decadent chocolate topping.', category: 'Cupcakes' },
   { id: 24, title: 'Swirl Cupcake (12 Pack)', img: IMAGES.Cupcake3, price: 'Rs. 2,600', desc: 'Berry-infused buttercream.', category: 'Cupcakes' },
   { id: 25, title: 'Swirl Cupcake (12 Pack)', img: IMAGES.Cupcake4, price: 'Rs. 2,600', desc: 'Classic vanilla bean.', category: 'Cupcakes' },
   { id: 26, title: 'Swirl Cupcake (6 Pack)', img: IMAGES.Cupcake5, price: 'Rs. 1,500', desc: 'Celebration sprinkles.', category: 'Cupcakes' },
  ];

  const categories = ['All', 'Special Occasion Cakes', 'Bento Cakes', 'Mini Cakes', 'Cupcakes'];

  const filteredItems = activeFilter === 'All' 
    ? products 
    : products.filter(item => item.category === activeFilter);

  return (
    <section className="product py-5" id="category" data-aos="fade-up">
      <div className="container">
        <div className="heading text-center mb-5">
          <h2 className="fw-bold">OUR EXCLUSIVE PRODUCTS</h2>
          <div className="title-underline"></div>
        </div>

        {/* Filter Bar */}
        <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`btn ${activeFilter === cat ? 'btn-order-category' : 'btn-outline-dark'}`}
              style={{ borderRadius: '25px', padding: '8px 20px' }}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="row g-4">
          {filteredItems.map((item) => (
            <div className="col-12 col-md-6 col-lg-3 d-flex" key={item.id} data-aos="zoom-in">
              <div className="product-card shadow-sm w-100">
                <div className="product-img-container">
                  <img src={item.img} alt={item.title} className="img-fluid" />
                </div>
                <div className="product-content p-4 text-start">
                  <h3 className="h5 fw-bold mb-1">{item.title}</h3>
                  <p className="price-tag fw-bold mb-2">{item.price}</p>
                  <p className="text-muted small mb-4">{item.desc}</p>
                  <div className="orderNow">
                    <a 
                      href={`https://wa.me/94781274795?text=Hi! I want to order the ${item.title}`} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-decoration-none"
                    >
                      <button className="btn btn-order-category w-100">Order Now</button>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Category;