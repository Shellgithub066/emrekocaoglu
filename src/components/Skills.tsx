import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'technical' | 'soft'>('technical');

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

  const skills = activeCategory === 'technical' ? profile.technicalSkills : profile.keySkills;

  return (
    <section id="skills" className="section section--alt" ref={ref}>
      <div className={`container reveal ${visible ? 'reveal--visible' : ''}`}>
        <div className="section__header">
          <span className="section__number">02</span>
          <h2 className="section__title">Skills & Expertise</h2>
        </div>

        <div className="skills__tabs">
          <button
            type="button"
            className={`skills__tab ${activeCategory === 'technical' ? 'skills__tab--active' : ''}`}
            onClick={() => setActiveCategory('technical')}
          >
            Technical
          </button>
          <button
            type="button"
            className={`skills__tab ${activeCategory === 'soft' ? 'skills__tab--active' : ''}`}
            onClick={() => setActiveCategory('soft')}
          >
            Professional
          </button>
        </div>

        <div className="skills__grid">
          {skills.map((skill, i) => (
            <div
              key={skill}
              className="skill-chip"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <span className="skill-chip__dot" />
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
