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
        <p className="card-desc">{product.description.length > 150 ? product.description.slice(0, 150).trimEnd() + "..." : product.description}</p>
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

    </motion.div>
  );
};

export default ProductCard;
