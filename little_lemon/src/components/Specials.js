import { Link } from 'react-router-dom';

const specials = [
  { id: 1, name: 'Greek salad', price: '$12.99', img: '/images/greek-salad.svg',
    text: 'The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.' },
  { id: 2, name: 'Bruschetta', price: '$ 5.99', img: '/images/bruschetta.svg',
    text: 'Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.' },
  { id: 3, name: 'Lemon Dessert', price: '$ 5.00', img: '/images/lemon-dessert.svg',
    text: "This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined." },
];

function Specials() {
  return (
    <section className="specials">
      <div className="specials-head">
        <h2>This weeks specials!</h2>
        <Link to="/menu" className="btn">Online Menu</Link>
      </div>
      <div className="cards">
        {specials.map((s) => (
          <article className="card" key={s.id}>
            <img src={s.img} alt={s.name} />
            <div className="card-body">
              <div className="card-title">
                <h4>{s.name}</h4>
                <span>{s.price}</span>
              </div>
              <p>{s.text}</p>
              <Link className="delivery" to="/order-online">Order a delivery 🛵</Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Specials;
