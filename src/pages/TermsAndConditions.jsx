import { Link } from 'react-router-dom';
import PolicyLinks from '../components/PolicyLinks';

const TermsAndConditions = () => {
    return (
        <div className="page-container">
            <div className="container">
                <h1>Terms and Conditions</h1>
                <div className="content">
                    <p>
                        By accessing and using this website, you agree to follow these terms and conditions.
                        Physiocare BD supplies physiotherapy machines and rehabilitation equipment to
                        hospitals, clinics, physiotherapists and home users across Bangladesh.
                    </p>

                    <h2>Products, Prices and Availability</h2>
                    <ul>
                        <li>
                            Product details, specifications and prices on this website are for general
                            information and may change without notice. Please confirm the current price
                            and availability with our sales team before ordering.
                        </li>
                        <li>
                            This website does not take online orders. Orders are confirmed by phone,
                            WhatsApp or email, and shipping details are shared after order confirmation.
                            See our <Link to="/shipping-info">shipping information</Link>.
                        </li>
                        <li>
                            Machines come with a 24-month warranty, installation and training support, and
                            delivery to all 64 districts of Bangladesh.
                        </li>
                    </ul>

                    <h2>Safe and Proper Use</h2>
                    <p>
                        Physiotherapy equipment should be selected and used under the guidance of a
                        qualified physiotherapist or medical professional. Please read our{' '}
                        <Link to="/disclaimer">disclaimer</Link> before ordering or using any machine.
                    </p>

                    <h2>Returns and Refunds</h2>
                    <p>
                        Returns and refunds are handled on a case by case basis. Please read our{' '}
                        <Link to="/return-policy">return and refund policy</Link> for details.
                    </p>

                    <h2>Website Use</h2>
                    <ul>
                        <li>All content on this website is for general information only.</li>
                        <li>You agree not to misuse the website or use it for unlawful purposes.</li>
                        <li>
                            Your personal information is handled as described in our{' '}
                            <Link to="/privacy-policy">privacy policy</Link>.
                        </li>
                    </ul>

                    <h2>Changes to These Terms</h2>
                    <p>
                        Physiocare BD reserves the right to update or change these terms at any time
                        without prior notice. Continued use of the website means you accept the updated terms.
                    </p>
                    <p>
                        Questions about these terms? <Link to="/contact">Contact Physiocare BD in Dhaka</Link>{' '}
                        or learn <Link to="/about">about our founder and team</Link>.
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

export default TermsAndConditions;
