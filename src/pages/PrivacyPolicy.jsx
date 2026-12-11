import { Link } from 'react-router-dom';
import PolicyLinks from '../components/PolicyLinks';

const PrivacyPolicy = () => {
    return (
        <div className="page-container">
            <div className="container">
                <h1>Privacy Policy</h1>
                <div className="content">
                    <p>
                        Physiocare BD values your privacy and is committed to protecting your personal
                        information. This policy explains what we collect when you contact us about
                        physiotherapy machines and equipment in Bangladesh, and how we use it.
                    </p>

                    <h2>Information We Collect</h2>
                    <p>
                        We may collect basic information such as your name, phone number, email address,
                        clinic or hospital name, district, and message details when you contact us through
                        our website, social media, phone or WhatsApp.
                    </p>

                    <h2>How We Use Your Information</h2>
                    <ul>
                        <li>Respond to your inquiries about products and prices</li>
                        <li>Confirm orders, delivery, installation and training</li>
                        <li>Provide warranty and after-sales support</li>
                        <li>Improve our services and communication</li>
                    </ul>

                    <h2>Information Sharing</h2>
                    <p>We do not sell, trade, or share your personal information with third parties for marketing.</p>
                    <p>Your information may only be shared if required by law, or where needed to complete your delivery.</p>

                    <h2>Website Analytics and Cookies</h2>
                    <p>
                        Our website uses Cloudflare Web Analytics to understand how many people visit our
                        pages, such as the <Link to="/products">products price list</Link>. Our website may
                        also use cookies to improve user experience. You can disable cookies anytime from
                        your browser settings.
                    </p>

                    <h2>Data Security</h2>
                    <p>We take reasonable steps to protect your information from unauthorized access or misuse.</p>

                    <h2>Third Party Links</h2>
                    <p>
                        Our website may contain links to other websites, such as our social media pages.
                        We are not responsible for their content or privacy practices.
                    </p>

                    <h2>Updates</h2>
                    <p>We may update this Privacy Policy from time to time. Any changes will be posted on this page.</p>

                    <h2>Contact Us</h2>
                    <p>
                        If you have any questions about this policy, please{' '}
                        <Link to="/contact">contact Physiocare BD</Link> at BMA Bhaban, 15/2 Topkhana Road,
                        Dhaka-1000, by phone or WhatsApp at +8801818758882, or by email at{' '}
                        <a href="mailto:sales@physiocarebdplus.com">sales@physiocarebdplus.com</a>.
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

export default PrivacyPolicy;
