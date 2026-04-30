import { Link } from 'react-router-dom';
import heroImage from '../assets/hero-restaurant.svg';
import saladImage from '../assets/greek-salad.svg';
import bruchettaImage from '../assets/bruchetta.svg';
import dessertImage from '../assets/lemon-dessert.svg';

const specials = [
  {
    title: 'Greek Salad',
    price: '$12.99',
    description: 'Fresh lettuce, peppers, olives, feta cheese, and a light lemon dressing.',
    image: saladImage,
  },
  {
    title: 'Bruchetta',
    price: '$7.99',
    description: 'Grilled bread with garlic, tomatoes, basil, and extra virgin olive oil.',
    image: bruchettaImage,
  },
  {
    title: 'Lemon Dessert',
    price: '$6.99',
    description: 'A bright house-made dessert with a soft lemon cream finish.',
    image: dessertImage,
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Mediterranean restaurant</p>
            <h1>Little Lemon</h1>
            <h2>Chicago</h2>
            <p>
              Enjoy fresh Mediterranean dishes made for family dinners, friendly gatherings, and special occasions.
            </p>
            <Link className="primary-button" to="/booking">Reserve a Table</Link>
          </div>
          <img className="hero-image" src={heroImage} alt="Illustration of a Little Lemon restaurant table with fresh Mediterranean dishes" />
        </div>
      </section>

      <section id="menu" className="container section-block" aria-labelledby="specials-heading">
        <div className="section-heading-row">
          <h2 id="specials-heading">This week specials</h2>
          <Link className="secondary-button" to="/booking">Book now</Link>
        </div>
        <div className="cards-grid">
          {specials.map((item) => (
            <article className="menu-card" key={item.title}>
              <img src={item.image} alt={`${item.title} dish`} />
              <div className="menu-card-body">
                <div className="menu-card-title">
                  <h3>{item.title}</h3>
                  <strong>{item.price}</strong>
                </div>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="container about-card">
          <h2>About Little Lemon</h2>
          <p>
            Little Lemon is a family-owned restaurant focused on warm hospitality, seasonal dishes, and a smooth booking experience for every guest.
          </p>
        </div>
      </section>
    </>
  );
}
