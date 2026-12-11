import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import ceoImage from '../assets/kamruzzaman.jpg';

const About = () => {
  const teamMembers = [
    { name: "Md. Kamruzzaman Sumon", role: "CEO & Founder, Physiotherapist (BPT, MPH)", image: ceoImage },
  ];

  return (
    <div className="about-page">
      <div className="page-header">
        <div className="container">
          <h1>About Physiocare BD</h1>
          <p>Led by a physiotherapist, trusted by clinics across Bangladesh</p>
        </div>
      </div>

      {/* Company Info Section */}
      <section className="section">
        <div className="container">
          <div className="about-text-container">
            <p>
              Physiocare BD is led by its founder and CEO, Md. Kamruzzaman Sumon, who is himself a
              physiotherapist. He completed his Bachelor of Physiotherapy from Vaishno Devi Institute
              of Studies in 2012 and his Master of Public Health (MPH) from Varendra University in 2021.
              He is one of the pioneers of medical equipment import in Bangladesh and
              one of the largest suppliers of medical equipment in the country. He also runs
              physiotherapy centers in Dhaka and in Laxmipur, Rajshahi, so the machines we sell are
              the same kind of machines used in daily patient treatment.
            </p>
            <p>
              Behind Physiocare BD is a strong and knowledgeable team in this field, including
              physiotherapists and technicians. That team helps clinics choose the right machine,
              installs it, trains the clinic staff, and supports it under our 24-month warranty,
              with delivery to all 64 districts of Bangladesh.
            </p>
            <p>
              Md. Kamruzzaman Sumon is also a director of the{" "}
              <a href="https://rajshahichamber.com/directors" target="_blank" rel="noopener noreferrer">
                Rajshahi Chamber of Commerce and Industry (RCCI)
              </a>
              , with a strong reputation in business. We supply hospitals, specialized clinics, physiotherapists and
              individual patients, from TENS machines to advanced ultrasound, shockwave and laser
              therapy units, and we serve with integrity so every device we supply is safe, durable
              and effective.
            </p>
          </div>
        </div>
      </section>

      {/* CEO Message Section */}
      <section className="section bg-light ceo-section">
        <div className="container">
          <motion.div
            className="ceo-container"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="ceo-image-wrapper">
              <div className="ceo-image-container">
                <img src={ceoImage} alt="Md. Kamruzzaman Sumon, founder and CEO of Physiocare BD, physiotherapist" width="500" height="600" />
              </div>
            </div>
            <div className="ceo-content">
              <Quote size={40} className="quote-icon" />
              <h2>Message from CEO</h2>
              <p className="ceo-message">
                "At Physiocare BD, our mission is simple: to empower physiotherapy professionals with the best tools available.
                We believe that better equipment leads to better patient outcomes. We are committed to supporting the
                growth of physiotherapy in Bangladesh by providing reliable, affordable, and world-class technology."
              </p>
              <div className="ceo-signature">
                <h3>Md. Kamruzzaman Sumon</h3>
                <p>Founder & CEO, Physiocare BD. Physiotherapist (BPT, MPH).</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Meet Our Team</h2>
            <p className="section-subtitle">Physiotherapists and technicians who know these machines from daily clinical use.</p>
          </div>

          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                className="team-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="team-image">
                  {member.image ? (
                    <img src={member.image} alt={member.name} className="team-photo" width="500" height="600" loading="lazy" />
                  ) : (
                    <div className="team-placeholder">
                      <span>{member.name[0]}</span>
                    </div>
                  )}
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
                .page-header {
                    background-color: var(--bg-light);
                    padding: 4rem 0;
                    text-align: center;
                    border-bottom: 1px solid #e2e8f0;
                }
                .page-header h1 {
                    font-size: 3rem;
                    color: var(--text-dark);
                    margin-bottom: 0.5rem;
                }
                .page-header p {
                    color: var(--secondary);
                    font-size: 1.2rem;
                }

                /* Company Info */
                .about-text-container {
                    max-width: 900px;
                    margin: 0 auto;
                    text-align: center;
                }
                .about-text-container p {
                    color: var(--text-light);
                    line-height: 1.8;
                    margin-bottom: 2rem;
                    font-size: 1.1rem;
                }
                .about-text-container p:last-child {
                    margin-bottom: 0;
                }

                /* CEO Section */
                .ceo-section {
                    background-color: #f8fafc;
                }
                .ceo-container {
                    display: grid;
                    grid-template-columns: 300px 1fr;
                    gap: 4rem;
                    align-items: center;
                    background: var(--white);
                    padding: 3rem;
                    border-radius: var(--radius);
                    box-shadow: var(--shadow-sm);
                }
                .ceo-image-wrapper {
                    text-align: center;
                }
                .ceo-image-container {
                    width: 280px;
                    height: 280px;
                    background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%); /* Light Blue Gradient */
                    border-radius: 50%;
                    margin: 0 auto;
                    overflow: hidden;
                    display: flex;
                    align-items: flex-end; /* Align image to bottom if transparent */
                    justify-content: center;
                    border: 4px solid var(--white);
                    box-shadow: var(--shadow-md);
                }
                .ceo-image-container img {
                    width: 100%;
                    height: 100%;
                    object-fit: contain; /* OR cover, depending on image aspect ratio */
                    object-position: top center;
                }
                .quote-icon {
                    color: var(--primary);
                    margin-bottom: 1rem;
                    opacity: 0.2;
                }
                .ceo-content h2 {
                    font-size: 1.75rem;
                    margin-bottom: 1rem;
                }
                .ceo-message {
                    font-size: 1.1rem;
                    font-style: italic;
                    color: var(--text-dark);
                    line-height: 1.8;
                    margin-bottom: 2rem;
                }
                .ceo-signature h3 {
                    color: var(--primary-text);
                    font-size: 1.25rem;
                }
                .ceo-signature p {
                    color: var(--text-light);
                    font-size: 0.9rem;
                }

                /* Team Section */
                .team-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 2rem;
                    margin-top: 3rem;
                }
                .team-card {
                    background: var(--white);
                    border: 1px solid #e2e8f0;
                    border-radius: var(--radius);
                    overflow: hidden;
                    transition: transform 0.3s;
                    text-align: center;
                }
                .team-card:hover {
                    transform: translateY(-5px);
                    box-shadow: var(--shadow-md);
                    border-color: var(--primary);
                }
                .team-image {
                    height: 250px;
                    background: #f1f5f9;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                .team-photo {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    object-position: top;
                }
                .team-placeholder {
                    width: 100px;
                    height: 100px;
                    background: #e2e8f0;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 2rem;
                    color: #64748b;
                    font-weight: 700;
                }
                .team-info {
                    padding: 1.5rem;
                }
                .team-info h3 {
                    color: var(--text-dark);
                    font-size: 1.2rem;
                    margin-bottom: 0.25rem;
                }
                .team-info p {
                    color: var(--primary-text);
                    font-size: 0.9rem;
                    font-weight: 500;
                }

                @media (max-width: 768px) {

                    .ceo-container {
                        grid-template-columns: 1fr;
                        text-align: center;
                        padding: 2rem;
                    }
                    .ceo-content {
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                    }
                }
            `}</style>
    </div>
  );
};

export default About;
