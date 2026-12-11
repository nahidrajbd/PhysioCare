import { Link } from 'react-router-dom';
import PolicyLinks from '../components/PolicyLinks';

const ReturnPolicy = () => {
    return (
        <div className="page-container">
            <div className="container">
                <h1>Return and Refund Policy</h1>
                <div className="content">
                    <p>
                        Physiocare BD wants every clinic and home user in Bangladesh to buy physiotherapy
                        equipment with confidence. This page explains how returns, refunds and warranty
                        support work.
                    </p>

                    <h2>Returns and Refunds</h2>
                    <p>Returns and refunds are handled on a case by case basis.</p>
                    <p>
                        Please contact Physiocare BD within a reasonable time after receiving the product
                        if there is any issue. You can reach us by phone or WhatsApp at +8801818758882, or
                        by email at sales@physiocarebdplus.com. Please share your product name and order
                        details so our team can help you quickly.
                    </p>
                    <p>Products damaged due to misuse are not eligible for return or refund.</p>
                    <p>Refunds, if approved, will be processed using a suitable method agreed with the customer.</p>

                    <h2>24-Month Warranty on Machines</h2>
                    <p>
                        Machines supplied by Physiocare BD come with a 24-month warranty, with installation
                        and training support from our team of physiotherapists and technicians. If your
                        machine has a problem during the warranty period, contact us first and our team
                        will guide you on the next step.
                    </p>

                    <h2>Before You Order</h2>
                    <p>
                        Prices and availability are confirmed by our sales team before your order is final,
                        so there are no surprises. Browse the{' '}
                        <Link to="/products">physiotherapy machines price list</Link>, read our{' '}
                        <Link to="/shipping-info">shipping information</Link>, or learn{' '}
                        <Link to="/about">about Physiocare BD and our founder</Link> before ordering.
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

export default ReturnPolicy;
