import { Link } from 'react-router-dom';
import './CategoryTiles.css';

const categories = [
  {
    title: 'Phones',
    description: 'Flagship devices, unlocked and ready for 5G.',
    image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5'
  },
  {
    title: 'Laptops',
    description: 'Performance machines tuned for creators and gamers.',
    image: 'https://images.unsplash.com/photo-1484704849700-f032a568e944'
  },
  {
    title: 'Audio',
    description: 'Immersive sound with ANC and hi-res streaming.',
    image: 'https://images.unsplash.com/photo-1517420704952-d9f39e95b43c'
  },
  {
    title: 'Accessories',
    description: 'MagSafe charging, smart home integrations, and more.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e'
  }
];

function CategoryTiles() {
  return (
    <section className="category-tiles container">
      {categories.map((category) => (
        <Link
          key={category.title}
          to={`/products?category=${encodeURIComponent(category.title)}`}
          className="category-tile"
        >
          <img src={category.image} alt={category.title} />
          <div>
            <h3>{category.title}</h3>
            <p>{category.description}</p>
            <span>Browse {category.title}</span>
          </div>
        </Link>
      ))}
    </section>
  );
}

export default CategoryTiles;
