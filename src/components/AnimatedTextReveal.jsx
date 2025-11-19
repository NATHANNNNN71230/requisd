import React, { useEffect, useRef } from 'react';
import './AnimatedTextReveal.css';

export default function AnimatedTextReveal({ text, className = '' }) {
  const textRef = useRef(null);

  useEffect(() => {
    const node = textRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            node.classList.add('is-revealed');
            observer.unobserve(node);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const words = text.split(' ');

  return (
    <span ref={textRef} className={`animated-text ${className}`}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} style={{ transitionDelay: `${index * 60}ms` }}>
          {word}
        </span>
      ))}
    </span>
  );
}
