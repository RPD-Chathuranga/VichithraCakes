import React from 'react';
import './Review.css';
import IMAGES from './images';

const Review = () => {
  const reviews = [
    {
      id: 1,
      name: "Dunesha kaluarchchi",
      role: "Happy Customer",
      text: "You did a fantastic job 👍🏼 I gave the design and you did exactly the same 🤗 Really happy with the outcome 🎂 Highly recommended 🥰💐",
      img: IMAGES.Birthday16 // Make sure client1 is in your images.js
    },
    {
      id: 2,
      name: "Purnima perera",
      role: "Happy Customer",
      text: "I always order from Vichithra for my clients' events. Their professionalism and cake quality are unmatched. Highly recommended!",
      img: IMAGES.Birthday17
    },
    {
      id: 3,
      name: "Sanduni ramawickrama",
      role: "Food Blogger",
      text: "It was absolutely beautiful.hank you so much for the wonderful work everything was done perfectly,I really loved it. Highly recommended! 😍🥰❤️",
      img: IMAGES.Birthday13
    }
  ];

  return (
    <section className="review py-5" id="review" data-aos="fade-up">
      <div className="container">
        <div className="heading text-center mb-5">
          <h2 className="fw-bold">Client Reviews</h2>
          <div className="title-underline"></div>
        </div>

        <div className="row g-4">
          {reviews.map((review) => (
            <div className="col-12 col-md-6 col-lg-4" key={review.id}>
              <div className="review-box p-4 shadow-sm">
                <div className="client-review mb-4">
                  <p className="text-muted italic">"{review.text}"</p>
                  <div className="stars mt-2">
                    <i className="fas fa-star text-warning"></i>
                    <i className="fas fa-star text-warning"></i>
                    <i className="fas fa-star text-warning"></i>
                    <i className="fas fa-star text-warning"></i>
                    <i className="fas fa-star text-warning"></i>
                  </div>
                </div>
                
                <div className="client-info d-flex align-items-center">
                  <div className="client-img me-3">
                    <img src={review.img} alt={review.name} className="rounded-circle" />
                  </div>
                  <div className="clientDetailed">
                    <h3 className="h6 fw-bold mb-0">{review.name}</h3>
                    <p className="small text-pink mb-0">{review.role}</p>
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

export default Review;