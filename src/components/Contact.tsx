import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className="section" ref={ref}>
      <div className={`container reveal ${visible ? 'reveal--visible' : ''}`}>
        <div className="section__header">
          <span className="section__number">05</span>
          <h2 className="section__title">Get In Touch</h2>
        </div>

        <div className="contact__grid">
          <div className="contact__intro">
            <p>
              I am always open to discussing research collaborations, innovative projects,
              and opportunities in software engineering, space exploration, healthcare technology,
              and FinTech.
            </p>
          </div>

          <div className="contact__links">
            <a href={`mailto:${profile.email}`} className="contact__card">
              <span className="contact__icon">✉️</span>
              <div>
                <strong>Email</strong>
                <span>{profile.email}</span>
              </div>
            </a>

            <a
              href="https://spiccatogames.onrender.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact__card"
            >
              <span className="contact__icon">🎮</span>
              <div>
                <strong>Spicato Games</strong>
                <span>spiccatogames.onrender.com</span>
              </div>
            </a>
          </div>
        </div>
      </div>

      <footer className="footer">
        <div className="container footer__inner">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        </div>
      </footer>
    </section>
  );
}
