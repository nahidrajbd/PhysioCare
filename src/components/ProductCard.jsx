import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product, hideAction, link }) => {
  return (
    <motion.div
      className="card product-card"
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="card-image">
        {product.image ? (
          link ? (
            <Link to={link} aria-label={product.name}>
              <img src={product.image} alt={product.name} loading="lazy" width="800" height="800" />
            </Link>
          ) : (
            <img src={product.image} alt={product.name} loading="lazy" width="800" height="800" />
          )
        ) : (
          <div className="placeholder-image">
            <span>Image Coming Soon</span>
          </div>
        )}
      </div>
      <div className="card-body">
        <h3 className="card-title">
          {link ? (
            <Link to={link} className="card-title-link">{product.name}</Link>
          ) : (
            product.name
          )}
        </h3>
        <p className="card-desc">{product.description}</p>
        {product.price && (
          <p className="card-price">{product.priceFrom ? "From " : ""}৳{product.price.toLocaleString("en-US")}</p>
        )}
        <div className="card-actions">
          {!hideAction && (
            <a href={`https://wa.me/8801818758882?text=${encodeURIComponent(product.price ? `Hello Physiocare BD, I am interested in the ${product.name} listed at ৳${product.price.toLocaleString("en-US")}. Please confirm availability.` : `Hello Physiocare BD, I am interested in the ${product.name}. Please share the price and details.`)}`} target="_blank" rel="noopener noreferrer" className="card-link">
              Inquire Now <ArrowRight size={16} />
            </a>
          )}
          {link && (
            <Link to={link} className="card-link">
              View Details <ArrowRight size={16} />
            </Link>
          )}
        </div>
      </div>

      <style jsx>{`
        .product-card {
          padding: 0;
          overflow: hidden;
          border: 1px solid #e2e8f0;
          height: 100%;
          display: flex;
          flex-direction: column;
        }
        .card-image {
          aspect-ratio: 1 / 1;
          width: 100%;
          background: #f1f5f9;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .card-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .card-image a {
          display: block;
          width: 100%;
          height: 100%;
        }
        .card-title-link {
          color: inherit;
          text-decoration: none;
        }
        .card-title-link:hover {
          color: var(--primary-text);
        }
        .card-actions {
          display: flex;
          gap: 1.25rem;
          flex-wrap: wrap;
        }
        .product-card:hover .card-image img {
          transform: scale(1.05);
        }
        .placeholder-image {
          color: #5c6c7f;
          font-weight: 500;
        }
        .card-body {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .card-title {
          font-size: 1.25rem;
          margin-bottom: 0.75rem;
          color: var(--text-dark);
        }
        .card-desc {
          color: var(--text-light);
          margin-bottom: 1.5rem;
          font-size: 0.95rem;
          flex: 1;
        }
        .card-price {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-dark);
          margin-bottom: 1rem;
        }
        .card-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--primary-text);
          font-weight: 600;
          font-size: 0.95rem;
          transition: gap 0.3s;
        }
        .card-link:hover {
          gap: 0.75rem;
        }
      `}</style>
    </motion.div>
  );
};

export default ProductCard;
