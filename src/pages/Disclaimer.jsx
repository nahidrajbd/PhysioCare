import { Link } from 'react-router-dom';
import PolicyLinks from '../components/PolicyLinks';

const Disclaimer = () => {
    return (
        <div className="page-container">
            <div className="container">
                <h1>Disclaimer</h1>
                <div className="content">
                    <p>
                        All information provided on this website is for general knowledge only. Physiocare BD
                        supplies physiotherapy machines and rehabilitation equipment in Bangladesh, and this
                        disclaimer explains the limits of the information shown here.
                    </p>

                    <h2>Not Medical Advice</h2>
                    <p>
                        Physiocare BD does not provide medical advice through this website. Although our
                        founder is a physiotherapist and our team includes physiotherapists and technicians,
                        product selection and usage should follow the guidance of a qualified
                        physiotherapist or medical professional who knows the patient.
                    </p>

                    <h2>Prices and Availability</h2>
                    <p>
                        Prices shown on the <Link to="/products">products price list</Link> and category
                        pages, such as <Link to="/products/shockwave-therapy-machines">shockwave therapy machines</Link>{' '}
                        and <Link to="/products/ultrasound-therapy-machines">ultrasound therapy machines</Link>,
                        may change. Please confirm the current price and availability with our sales team
                        before ordering. See our <Link to="/terms-and-conditions">terms and conditions</Link>.
                    </p>

                    <h2>Product Images and Descriptions</h2>
                    <p>
                        Images and product descriptions are for display purposes. Actual products may vary
                        slightly in appearance, accessories or specifications.
                    </p>

                    <h2>Responsibility</h2>
                    <p>
                        We are not responsible for any loss or damage caused by improper use of information
                        or products shown on this website. Machines come with installation and training
                        support and a 24-month warranty, and our team is available to help you use them
                        correctly. Read <Link to="/why-choose-us">why clinics choose Physiocare BD</Link> or{' '}
                        <Link to="/contact">contact us</Link> for guidance before you buy.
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

export default Disclaimer;
