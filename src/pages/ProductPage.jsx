import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from './Products';
import { categories } from '../data/categories';
import { buildProductLinks } from '../data/productLinks';
import { galleries } from '../data/galleries';
import { specs } from '../data/specs';

const links = buildProductLinks(products, categories);
const productBySlug = new Map();
for (const [id, link] of links) productBySlug.set(link.slug, id);

const ProductPage = () => {
    const { slug } = useParams();
    const productId = productBySlug.get(slug);
    const product = productId ? products.find((p) => p.id === productId) : undefined;
    const category = product
        ? categories.find((c) => c.productIds.includes(product.id))
        : undefined;
    const [selected, setSelected] = useState(0);

    if (!category || !product) {
        return (
            <div className="product-page">
                <div className="page-header">
                    <div className="container">
                        <h1>Product Not Found</h1>
                        <p><Link to="/products">Browse all physiotherapy equipment</Link></p>
                    </div>
                </div>
            </div>
        );
    }

    const views = galleries[product.id] || [];
    const images = [
        ...(product.image ? [{ src: product.image, label: product.name }] : []),
        ...views.map((src, index) => ({ src, label: `${product.name} view ${index + 1}` })),
    ];
    const related = products
        .filter((p) => category.productIds.includes(p.id) && p.id !== product.id)
        .slice(0, 4);
    const whatsappText = product.price
        ? `Hello Physiocare BD, I am interested in the ${product.name} listed at ৳${product.price.toLocaleString("en-US")}. Please confirm availability.`
        : `Hello Physiocare BD, I am interested in the ${product.name}. Please share the price and details.`;

    return (
        <div className="product-page">
            <section className="section">
                <div className="container">
                    <nav className="breadcrumb-nav">
                        <Link to="/">Home</Link> / <Link to="/products">Products</Link> /{" "}
                        <Link to={`/products/${category.slug}`}>{category.name}</Link> / {product.name}
                    </nav>

                    <div className="product-detail">
                        <div className="product-media">
                            {images.length > 0 ? (
                                <>
                                    <div className="main-image">
                                        <img
                                            src={images[selected].src}
                                            alt={images[selected].label}
                                            width="800"
                                            height="800"
                                        />
                                    </div>
                                    {images.length > 1 && (
                                        <div className="thumb-row">
                                            {images.map((image, index) => (
                                                <button
                                                    key={image.src}
                                                    type="button"
                                                    className={index === selected ? "thumb active" : "thumb"}
                                                    onClick={() => setSelected(index)}
                                                    aria-label={`Show photo ${index + 1} of ${product.name}`}
                                                >
                                                    <img src={image.src} alt="" loading="lazy" width="150" height="150" />
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="main-image placeholder-image">
                                    <span>Image Coming Soon</span>
                                </div>
                            )}
                        </div>

                        <div className="product-info">
                            <p className="product-category">
                                <Link to={`/products/${category.slug}`}>{category.name}</Link>
                            </p>
                            <h1>{product.name}</h1>
                            {product.price ? (
                                <p className="product-price">
                                    {product.priceFrom ? "From " : ""}৳{product.price.toLocaleString("en-US")}
                                </p>
                            ) : (
                                <p className="product-price">Price on request</p>
                            )}
                            <p className="product-desc">{product.description}</p>
                            <div className="product-actions">
                                <a
                                    href={`https://wa.me/8801818758882?text=${encodeURIComponent(whatsappText)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-whatsapp"
                                >
                                    Inquire Now <ArrowRight size={16} />
                                </a>
                                <a href="tel:+8801818758882" className="btn-call">
                                    <Phone size={16} /> +8801818758882
                                </a>
                            </div>
                            <div className="order-note">
                                <h2>Ordering and delivery</h2>
                                <p>
                                    This website does not take online orders. To order, contact us by
                                    phone, WhatsApp or email, and shipping details will be shared with
                                    you after order confirmation. We deliver to all 64 districts of
                                    Bangladesh, with installation and training support and a 24-month warranty on
                                    machines. Delivery time and shipping cost vary
                                    by location and product type. See our{" "}
                                    <Link to="/shipping-info">shipping information</Link> and{" "}
                                    <Link to="/return-policy">return policy</Link> pages for details.
                                </p>
                                <p>
                                    Physiotherapy equipment should be selected and used under the
                                    guidance of a qualified physiotherapist or medical professional.
                                    Please read our <Link to="/disclaimer">disclaimer</Link> before
                                    ordering.
                                </p>
                            </div>
                        </div>
                    </div>

                    {specs[product.id] && (
                        <div className="specs">
                            <h2>Specifications</h2>
                            <table className="spec-table">
                                <tbody>
                                    {specs[product.id].map(([label, value]) => (
                                        <tr key={label}>
                                            <th scope="row">{label}</th>
                                            <td>{value}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {related.length > 0 && (
                        <div className="related">
                            <h2>Related Products</h2>
                            <div className="products-grid">
                                {related.map((item) => (
                                    <ProductCard
                                        key={item.id}
                                        product={item}
                                        link={links.get(item.id)?.path}
                                    />
                                ))}
                            </div>
                            <p className="all-category">
                                <Link to={`/products/${category.slug}`}>
                                    View all {category.name}
                                </Link>
                            </p>
                        </div>
                    )}
                </div>
            </section>

            <style jsx>{`
        .page-header {
          background-color: var(--bg-light);
          padding: 4rem 0;
          text-align: center;
          border-bottom: 1px solid #e2e8f0;
        }
        .page-header h1 { font-size: 3rem; color: var(--text-dark); margin-bottom: 0.5rem; }
        .page-header a { color: var(--primary-text); font-weight: 600; }
        .breadcrumb-nav {
          margin-bottom: 2rem;
          color: var(--text-light);
          font-size: 0.95rem;
        }
        .breadcrumb-nav a { color: var(--primary-text); font-weight: 600; }
        .product-detail {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: start;
          margin-bottom: 4rem;
        }
        @media (max-width: 820px) {
          .product-detail { grid-template-columns: 1fr; }
        }
        .main-image {
          aspect-ratio: 1 / 1;
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          border-radius: var(--radius);
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .main-image img { width: 100%; height: 100%; object-fit: cover; }
        .placeholder-image { color: #5c6c7f; font-weight: 500; }
        .thumb-row {
          display: flex;
          gap: 0.75rem;
          margin-top: 0.75rem;
          flex-wrap: wrap;
        }
        .thumb {
          width: 76px;
          height: 76px;
          padding: 0;
          border: 2px solid #e2e8f0;
          border-radius: var(--radius);
          overflow: hidden;
          background: #f1f5f9;
          cursor: pointer;
        }
        .thumb.active { border-color: var(--primary-text); }
        .thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .product-category { margin-bottom: 0.5rem; }
        .product-category a { color: var(--primary-text); font-weight: 600; }
        .product-info h1 {
          font-size: 2.25rem;
          color: var(--text-dark);
          margin-bottom: 1rem;
          line-height: 1.25;
        }
        .product-price {
          font-size: 1.6rem;
          font-weight: 700;
          color: var(--text-dark);
          margin-bottom: 1.25rem;
        }
        .product-desc {
          color: var(--text-light);
          line-height: 1.7;
          margin-bottom: 2rem;
        }
        .product-actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 2.5rem;
        }
        .btn-whatsapp {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--primary-text);
          color: #fff;
          font-weight: 600;
          padding: 0.8rem 1.6rem;
          border-radius: 9999px;
          text-decoration: none;
        }
        .btn-call {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          border: 2px solid var(--primary-text);
          color: var(--primary-text);
          font-weight: 600;
          padding: 0.8rem 1.6rem;
          border-radius: 9999px;
          text-decoration: none;
        }
        .order-note {
          background: var(--bg-light);
          border: 1px solid #e2e8f0;
          border-radius: var(--radius);
          padding: 1.5rem;
        }
        .order-note h2 { font-size: 1.15rem; color: var(--text-dark); margin-bottom: 0.75rem; }
        .order-note p { color: var(--text-light); line-height: 1.7; margin-bottom: 0.75rem; }
        .order-note p:last-child { margin-bottom: 0; }
        .order-note a { color: var(--primary-text); font-weight: 600; }
        .specs { margin-bottom: 4rem; }
        .specs h2 { color: var(--text-dark); margin-bottom: 1.5rem; }
        .spec-table {
          width: 100%;
          max-width: 820px;
          border-collapse: collapse;
          border: 1px solid #e2e8f0;
          border-radius: var(--radius);
          overflow: hidden;
        }
        .spec-table th, .spec-table td {
          text-align: left;
          padding: 0.8rem 1.1rem;
          border-bottom: 1px solid #e2e8f0;
          font-size: 0.98rem;
        }
        .spec-table tr:last-child th, .spec-table tr:last-child td { border-bottom: none; }
        .spec-table th {
          width: 38%;
          background: var(--bg-light);
          color: var(--text-dark);
          font-weight: 600;
        }
        .spec-table td { color: var(--text-light); }
        .related h2 { color: var(--text-dark); margin-bottom: 1.5rem; }
        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 2rem;
          margin-bottom: 2rem;
        }
        .all-category { text-align: center; }
        .all-category a { color: var(--primary-text); font-weight: 600; }
      `}</style>
        </div>
    );
};

export default ProductPage;
