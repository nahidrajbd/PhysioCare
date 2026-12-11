import { Link } from 'react-router-dom';

// Internal-link block shared by the policy pages. It sends readers (and
// crawlers) from low-traffic policy pages to the money pages with
// descriptive anchor text, and cross-links the policies to each other.
const PolicyLinks = () => (
  <div className="policy-links">
    <h2>Explore Physiocare BD</h2>
    <ul>
      <li><Link to="/products">Physiotherapy machines price in Bangladesh</Link></li>
      <li><Link to="/products/shockwave-therapy-machines">Shockwave therapy machine price in Bangladesh</Link></li>
      <li><Link to="/products/tens-electrotherapy-machines">TENS machine price in Bangladesh</Link></li>
      <li><Link to="/products/ultrasound-therapy-machines">Ultrasound therapy machine price in Bangladesh</Link></li>
      <li><Link to="/products/traction-machines">Traction machine price in Bangladesh</Link></li>
      <li><Link to="/about">About Physiocare BD and our founder</Link></li>
      <li><Link to="/why-choose-us">Why clinics choose Physiocare BD</Link></li>
      <li><Link to="/contact">Contact Physiocare BD in Dhaka</Link></li>
    </ul>
    <h2>Our Policies</h2>
    <ul>
      <li><Link to="/shipping-info">Shipping Information</Link></li>
      <li><Link to="/return-policy">Return and Refund Policy</Link></li>
      <li><Link to="/privacy-policy">Privacy Policy</Link></li>
      <li><Link to="/terms-and-conditions">Terms and Conditions</Link></li>
      <li><Link to="/disclaimer">Disclaimer</Link></li>
    </ul>
    <style jsx>{`
      .policy-links {
        margin-top: 2.5rem;
        padding-top: 2rem;
        border-top: 1px solid #e2e8f0;
      }
      .policy-links h2 {
        color: var(--text-dark);
        font-size: 1.3rem;
        margin: 1.5rem 0 0.75rem;
      }
      .policy-links h2:first-child { margin-top: 0; }
      .policy-links ul {
        list-style-type: disc;
        margin-left: 1.5rem;
        margin-bottom: 1rem;
      }
      .policy-links li { margin-bottom: 0.45rem; line-height: 1.6; }
      .policy-links a { color: var(--primary-dark); font-weight: 600; }
    `}</style>
  </div>
);

export default PolicyLinks;
