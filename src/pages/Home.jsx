import { ArrowRight, CheckCircle, ShieldCheck, Truck, Users, Zap, Activity, Heart, Thermometer, Move, Dumbbell } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { faqs } from '../data/faq';
import { categories } from '../data/categories';

// Import featured product images
import shockwaveImage from '../assets/Products/Shockwave Therapy Machine.jpg';
import rfTecerImage from '../assets/Products/448kHz Radio Frequency (RF) Tecar Therapy machine.jpg';
import tensImage from '../assets/Products/4-channel TENS (Transcutaneous Electrical Nerve Stimulation).jpg';
import electricBedsImage from '../assets/Products/Electric physiotherapy therapy beds.jpg';
import taiwanTensImage from '../assets/Products/Taiwan Tens Machine EV-906.jpg';
import shoulderJointImage from '../assets/Products/Shoulder Joint Anatomy Model.jpg';

const Home = () => {
  const featuredProducts = [
    {
      id: 1,
      name: "Shockwave Therapy Machine",
      description: "Professional ESWT shockwave unit for non-invasive treatment of plantar fasciitis, tendinopathy, and chronic musculoskeletal pain, enhancing blood flow and tissue regeneration.",
      image: shockwaveImage
    },
    {
      id: 2,
      name: "448kHz Radio Frequency (RF) Tecar Therapy Machine",
      description: "Advanced Tecar therapy device using 448kHz radiofrequency to deliver deep tissue heating, accelerating cellular repair, reducing inflammation, and relieving chronic pain.",
      image: rfTecerImage
    },
    {
      id: 3,
      name: "4-Channel TENS (Transcutaneous Electrical Nerve Stimulation)",
      description: "Four-channel TENS unit delivering targeted electrical pulses to block pain signals and stimulate endorphin release, ideal for chronic pain and post-surgical rehab.",
      image: tensImage
    },
    {
      id: 4,
      name: "Electric Physiotherapy Therapy Beds",
      description: "Electrically adjustable multi-section therapy beds with motorised height and tilt functions, designed for clinical treatment, patient comfort, and easy therapist access.",
      image: electricBedsImage
    },
    {
      id: 5,
      name: "Taiwan Tens Machine EV\u2011906",
      description: "High-performance TENS/EMS combination unit from Taiwan with multiple preset programs for pain management, muscle stimulation, and post-injury rehabilitation.",
      image: taiwanTensImage
    },
    {
      id: 6,
      name: "Shoulder Joint Anatomy Model",
      description: "Anatomical shoulder model displaying humerus, scapula, clavicle, and key ligaments, ideal for explaining rotator cuff injuries, dislocations, and rehab plans to patients.",
      image: shoulderJointImage
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="hero-title">
              Physiotherapy Machines <br />
              <span className="text-highlight">Price in Bangladesh</span>
            </h1>
            <p className="hero-subtitle">
              Physiocare BD, Dhaka supplies 349 physiotherapy machines and rehabilitation
              equipment to hospitals, clinics, physiotherapists and home users, with prices
              listed for most products, 24-month warranty, installation and training support and
              delivery to all 64 districts of Bangladesh.
            </p>
            <div className="hero-buttons">
              <Link to="/products" className="btn btn-primary">
                See Machines and Prices
              </Link>
              <a href="https://wa.me/8801818758882" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                Contact Us
              </a>
            </div>
          </motion.div>
          <motion.div
            className="hero-image"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img src="/banner.png" alt="Physiotherapy and rehabilitation equipment supplied by Physiocare BD in Bangladesh" className="hero-banner-image" width="1344" height="768" />
          </motion.div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Why Physiocare BD?</h2>
            <p className="section-subtitle">
              Listed prices, 24-month warranty, installation and training support and delivery to all 64 districts of Bangladesh.
              Physiocare BD is led by founder Md. Kamruzzaman Sumon, a physiotherapist and one of the pioneers
              of medical equipment import in Bangladesh, with a knowledgeable team of physiotherapists and technicians.
            </p>
          </div>

          <div className="features-grid">
            {[
              { icon: ShieldCheck, title: "24-Month Warranty", desc: "Machines come with a 24-month warranty, so clinics can buy with confidence." },
              { icon: Truck, title: "Delivery to 64 Districts", desc: "We deliver physiotherapy equipment to all 64 districts of Bangladesh." },
              { icon: Users, title: "Installation and Training", desc: "Installation and training for your team, plus professional guidance for clinics and home users." },
            ].map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="feature-icon">
                  <feature.icon size={32} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* Product Categories Preview */}
      <section className="section bg-light">
        <div className="container">
          <h2 className="section-title text-center">Physiotherapy Equipment by Type</h2>
          <div className="categories-grid">
            {[
              { name: "TENS and Electrotherapy Machines", icon: Zap, slug: "tens-electrotherapy-machines" },
              { name: "Ultrasound Therapy Machines", icon: Activity, slug: "ultrasound-therapy-machines" },
              { name: "Shockwave Therapy Machines", icon: Heart, slug: "shockwave-therapy-machines" },
              { name: "Infrared and Heat Therapy", icon: Thermometer, slug: "infrared-heat-therapy" },
              { name: "Traction Machines", icon: Move, slug: "traction-machines" },
              { name: "Exercise and Rehabilitation Equipment", icon: Dumbbell, slug: "exercise-rehabilitation-equipment" }
            ].map((cat, index) => (
              <Link to={`/products/${cat.slug}`} key={index} className="category-card">
                <div className="cat-content">
                  <cat.icon size={24} className="cat-icon" />
                  <span>{cat.name}</span>
                </div>
                <ArrowRight size={20} className="cat-arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Featured Products</h2>
            <p className="section-subtitle">Popular physiotherapy equipment for clinics and home use.</p>
          </div>
          <div className="featured-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} hideAction={true} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/products" className="btn btn-outline">View All Products</Link>
          </div>
        </div>
      </section>

      {/* Browse by Category Section */}
      <section className="section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Browse by Equipment Type</h2>
            <p className="section-subtitle">Find physiotherapy machines and equipment by category, with prices.</p>
          </div>
          <div className="category-grid">
            {categories.map((category) => (
              <Link key={category.slug} to={`/products/${category.slug}`} className="category-card">
                <h3>{category.name} Price in Bangladesh</h3>
                <p>{category.productIds.length} products, {category.priceRange}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Price List Section */}
      <section className="section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Physiotherapy Machine Price List in Bangladesh</h2>
            <p className="section-subtitle">
              Listed prices by equipment type at Physiocare BD. Ranges include accessories
              and furniture in each category, and a few products are priced on request.
            </p>
          </div>
          <div className="price-table-wrap">
            <table className="price-table">
              <thead>
                <tr><th>Equipment type</th><th>Products</th><th>Price range in Bangladesh</th></tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.slug}>
                    <td><Link to={`/products/${category.slug}`}>{category.name}</Link></td>
                    <td>{category.productIds.length}</td>
                    <td>{category.priceRange}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="price-note">
            ফিজিওথেরাপি মেশিন ও সরঞ্জামের দাম জানতে উপরের তালিকা দেখুন, অথবা WhatsApp-এ
            মেসেজ করুন: +8801818758882. To confirm the current price and availability of any
            machine, message us on WhatsApp with the product name. Clinics and hospitals
            buying a full setup can ask for a special business price.
          </p>
        </div>
      </section>

      {/* Buying Guide Section */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">How to Choose a Physiotherapy Machine</h2>
            <p className="section-subtitle">Start from the treatment, not the machine.</p>
          </div>
          <div className="faq-list" style={{ maxWidth: '820px', margin: '0 auto' }}>
            <div className="faq-item" style={{ marginBottom: '1.75rem' }}>
              <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-dark)' }}>For a clinic or hospital</h3>
              <p style={{ color: 'var(--text-light)', lineHeight: 1.7 }}>
                Most clinics start with a <Link to="/products/tens-electrotherapy-machines">TENS, EMS and IFT machine</Link>,
                an <Link to="/products/ultrasound-therapy-machines">ultrasound therapy machine</Link> and
                <Link to="/products/infrared-heat-therapy"> infrared heat therapy</Link>, then add
                <Link to="/products/traction-machines"> traction</Link>,
                <Link to="/products/shortwave-diathermy-machines"> shortwave diathermy</Link> or
                <Link to="/products/shockwave-therapy-machines"> shockwave therapy</Link> as patient load grows.
                Send us your equipment list and we will prepare one combined quotation.
              </p>
            </div>
            <div className="faq-item" style={{ marginBottom: '1.75rem' }}>
              <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-dark)' }}>For home use</h3>
              <p style={{ color: 'var(--text-light)', lineHeight: 1.7 }}>
                Home users usually need a simple TENS unit, an infrared lamp, or
                <Link to="/products/exercise-rehabilitation-equipment"> exercise and rehabilitation equipment</Link> such
                as resistance bands, therapy balls and pedal exercisers. Physiotherapy equipment should be
                selected and used under the guidance of a qualified physiotherapist or medical professional.
              </p>
            </div>
            <div className="faq-item" style={{ marginBottom: '1.75rem' }}>
              <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-dark)' }}>Visit or order from Dhaka</h3>
              <p style={{ color: 'var(--text-light)', lineHeight: 1.7 }}>
                Our office is at BMA Bhaban, 15/2 Topkhana Road, Dhaka-1000, open Saturday to Thursday,
                9:00 AM to 8:00 PM. This website does not take online orders, so orders are confirmed by
                phone, email or WhatsApp, and we supply across Bangladesh.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section bg-light">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">Ordering, delivery, prices and returns at Physiocare BD.</p>
          </div>
          <div className="faq-list" style={{ maxWidth: '820px', margin: '0 auto' }}>
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item" style={{ marginBottom: '1.75rem' }}>
                <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-dark)' }}>{faq.question}</h3>
                <p style={{ color: 'var(--text-light)', lineHeight: 1.7 }}>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container cta-container">
          <h2>Ready to Upgrade Your Clinic?</h2>
          <p>Get quality physiotherapy equipment for your clinic or home, with 24-month warranty, installation and training support and delivery to all 64 districts. Contact us today for a quote.</p>
          <a href="https://wa.me/8801818758882" target="_blank" rel="noopener noreferrer" className="btn btn-white">Contact Sales</a>
        </div>
      </section>

      <style jsx>{`
        .hero {
          padding: 6rem 0;
          background: linear-gradient(to right, #f0fdfa, #ffffff);
          overflow: hidden;
        }
        .hero-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        .hero-title {
          font-size: 3.5rem;
          line-height: 1.2;
          font-weight: 800;
          margin-bottom: 1.5rem;
          color: var(--text-dark);
        }
        .text-highlight {
          color: var(--primary-text);
        }
        .hero-subtitle {
          font-size: 1.2rem;
          color: var(--text-light);
          margin-bottom: 2.5rem;
          max-width: 500px;
        }
        .hero-buttons {
          display: flex;
          gap: 1rem;
        }
        .hero-banner-image {
          width: 100%;
          height: auto;
          border-radius: 2rem;
          box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
        }
        
        .bg-light {
          background-color: var(--bg-light);
        }
        
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-top: 3rem;
        }
        .feature-card {
          background: var(--white);
          padding: 2rem;
          border-radius: var(--radius);
          box-shadow: var(--shadow-sm);
          text-align: center;
          transition: transform 0.3s;
        }
        .feature-card:hover {
          transform: translateY(-5px);
        }
        .feature-icon {
          width: 64px;
          height: 64px;
          background: var(--primary-text);
          color: var(--white);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
        }
        .feature-card h3 {
          margin-bottom: 0.5rem;
          font-size: 1.25rem;
        }
        
        .category-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 1.25rem;
        }
        .category-card {
          display: block;
          padding: 1.5rem;
          border: 1px solid #e2e8f0;
          border-radius: var(--radius);
          text-decoration: none;
          background: var(--white);
        }
        .category-card h3 {
          color: var(--text-dark);
          font-size: 1.05rem;
          margin-bottom: 0.35rem;
        }
        .category-card p { color: var(--text-light); font-size: 0.9rem; }
        .featured-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
            margin-top: 2rem;
        }

        .categories-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 1.5rem;
          margin-top: 3rem;
        }
        .category-card {
          background: var(--white);
          border: 1px solid #e2e8f0;
          padding: 2rem; /* Increased padding */
          border-radius: var(--radius);
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-weight: 600;
          transition: all 0.3s ease;
          height: 100%;
          cursor: pointer;
        }
        .cat-content {
            display: flex;
            align-items: center;
            gap: 1rem;
        }
        .cat-icon {
            color: var(--primary-text);
            transition: transform 0.3s ease;
        }
        .category-card:hover {
          border-color: var(--primary);
          transform: translateY(-5px);
          box-shadow: var(--shadow-md);
        }
        .category-card:hover .cat-arrow {
            color: var(--primary-text);
            transform: translateX(5px);
        }
        .cat-arrow {
            transition: transform 0.3s ease, color 0.3s ease;
            color: var(--text-light);
        }
        .mt-8 { margin-top: 3rem; }
        .price-table-wrap { max-width: 900px; margin: 2.5rem auto 0; overflow-x: auto; }
        .price-table { width: 100%; border-collapse: collapse; border: 1px solid #e2e8f0; }
        .price-table th, .price-table td { text-align: left; padding: 0.8rem 1rem; border-bottom: 1px solid #e2e8f0; font-size: 0.98rem; }
        .price-table th { background: var(--bg-light); color: var(--text-dark); }
        .price-table td { color: var(--text-light); }
        .price-table a { color: var(--primary-dark); font-weight: 600; }
        .price-note { max-width: 900px; margin: 1.25rem auto 0; color: var(--text-light); line-height: 1.7; }
        
        .cta-section {
          background-color: var(--primary-text);
          color: var(--white);
          padding: 5rem 0;
          text-align: center;
        }
        .cta-container h2 {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }
        .cta-container p {
          font-size: 1.2rem;
          margin-bottom: 2rem;
          opacity: 0.9;
        }
        .btn-white {
          background-color: var(--white);
          color: var(--primary-text);
          padding: 0.75rem 2rem;
          border-radius: var(--radius);
          font-weight: 600;
          transition: transform 0.2s;
        }
        .btn-white:hover {
          transform: scale(1.05);
        }

        @media (min-width: 640px) {
            .categories-grid {
                grid-template-columns: repeat(2, 1fr);
            }
        }

        @media (min-width: 1024px) {
            .categories-grid {
                grid-template-columns: repeat(3, 1fr);
            }
        }

        @media (max-width: 768px) {
          .hero-container {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero-title {
            font-size: 2.5rem;
          }
          .hero-subtitle, .hero-buttons {
            margin-left: auto;
            margin-right: auto;
          }
          .hero-buttons {
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
};


export default Home;
