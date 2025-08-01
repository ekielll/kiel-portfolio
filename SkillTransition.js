import React, { useEffect, useRef } from 'react';
import './SkillTransition.css';

const SkillTransition = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  const skills = [
    { name: 'JavaScript', icon: '⚡' },
    { name: 'React', icon: '⚛️' },
    { name: 'Node.js', icon: '🟢' },
    { name: 'HTML5', icon: '🌐' },
    { name: 'CSS3', icon: '🎨' },
    { name: 'Figma', icon: '🎯' }
  ];

  return (
    <div ref={containerRef} className="skill-transition-container">
      {skills.map((skill, index) => (
        <div 
          key={skill.name} 
          className="skill-card"
          style={{ 
            transitionDelay: `${index * 0.1}s`,
            transform: index % 2 === 0 ? 'translateX(-50px)' : 'translateX(50px)'
          }}
        >
          <div className="skill-icon">{skill.icon}</div>
          <p className="skill-name">{skill.name}</p>
        </div>
      ))}
    </div>
  );
};

export default SkillTransition; 