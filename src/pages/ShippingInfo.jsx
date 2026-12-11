import { Link } from 'react-router-dom';
import PolicyLinks from '../components/PolicyLinks';

const ShippingInfo = () => {
    return (
        <div className="page-container">
            <div className="container">
                <h1>Shipping Information</h1>
                <div className="content">
                    <p>
                        Physiocare BD supplies physiotherapy machines and rehabilitation equipment from
                        Dhaka to hospitals, clinics, physiotherapists and home users in all 64 districts
                        of Bangladesh. This page explains how ordering and delivery work.
                    </p>

                    <h2>How Ordering Works</h2>
                    <p>
                        This website does not take online orders. Browse the{' '}
                        <Link to="/products">physiotherapy machines price list in Bangladesh</Link>, then
                        confirm your order by phone, WhatsApp or email at +8801818758882 or
                        sales@physiocarebdplus.com. Our sales team will confirm the current price and
                        availability before your order is final.
                    </p>

                    <h2>Delivery Across Bangladesh</h2>
                    <p>
                        We deliver to all 64 districts of Bangladesh. Shipping details are shared directly
                        with you after order confirmation. Delivery time and shipping cost vary based on
                        your location and the product type, for example a small{' '}
                        <Link to="/products/tens-electrotherapy-machines">TENS machine</Link> and a large{' '}
                        <Link to="/products/therapy-beds-furniture">therapy bed</Link> do not travel the same way.
                    </p>

                    <h2>Installation, Training and Warranty</h2>
                    <p>
                        Machines come with installation and training support and a 24-month warranty, so
                        your clinic team can start treatment with confidence. Our team of physiotherapists
                        and technicians supports you after delivery as well. Read more{' '}
                        <Link to="/why-choose-us">why clinics choose Physiocare BD</Link>.
                    </p>

                    <h2>If There Is a Problem</h2>
                    <p>
                        We aim to deliver products safely and on time. If there is any issue with your
                        product after receiving it, please contact us within a reasonable time. See our{' '}
                        <Link to="/return-policy">return and refund policy</Link> for details, or{' '}
                        <Link to="/contact">contact Physiocare BD in Dhaka</Link>.
                    </p>
                    <PolicyLinks />
                </div>
            </div>

      <style jsx>{`
        .page-container { padding: 4rem 0; min-height: 60vh; }
        h1 {
            color: var(--text-dark);
            margin-bottom: 2rem;
            font-size: 2.5rem;
            border-bottom: 2px solid var(--primary);
            display: inline-block;
            padding-bottom: 0.5rem;
        }
        .content {
            background: var(--white);
            padding: 2rem;
            border-radius: var(--radius);
            box-shadow: var(--shadow-sm);
        }
        .content h2 {
            color: var(--text-dark);
            font-size: 1.35rem;
            margin: 1.75rem 0 0.75rem;
        }
        .content h2:first-child { margin-top: 0; }
        p { margin-bottom: 1rem; color: var(--text-light); line-height: 1.7; }
        ul {
            list-style-type: disc;
            margin-left: 1.5rem;
            margin-bottom: 1rem;
            color: var(--text-light);
        }
        li { margin-bottom: 0.5rem; line-height: 1.7; }
        .content a { color: var(--primary-dark); font-weight: 600; }
      `}</style>
        </div>
    );
};

export default ShippingInfo;
