const reviews = [
  { id: 1, name: 'Sara L.', img: '/images/customer1.svg', rating: 5, text: 'The best greek salad in Chicago. Friendly staff and a lovely atmosphere!' },
  { id: 2, name: 'Michael T.', img: '/images/customer2.svg', rating: 4, text: 'The bruschetta is incredible. We come back every week.' },
  { id: 3, name: 'Ana P.', img: '/images/customer3.svg', rating: 5, text: "The lemon dessert tastes just like grandma's. Highly recommended." },
  { id: 4, name: 'David R.', img: '/images/customer4.svg', rating: 4, text: 'Great service and fast delivery. Everything arrived fresh.' },
];

function Stars({ rating }) {
  return (
    <span className="stars" role="img" aria-label={`${rating} out of 5 stars`}>
      {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
    </span>
  );
}

function CustomersSay() {
  return (
    <section className="customers" aria-labelledby="testimonials-title">
      <h2 id="testimonials-title">Testimonials</h2>
      <div className="reviews">
        {reviews.map((r) => (
          <article className="review" key={r.id}>
            <Stars rating={r.rating} />
            <div className="review-person">
              <img src={r.img} alt={r.name} />
              <h5>{r.name}</h5>
            </div>
            <blockquote>
              <p>“{r.text}”</p>
            </blockquote>
          </article>
        ))}
      </div>
    </section>
  );
}

export default CustomersSay;
