import React, { useState, useEffect } from 'react';

const Slider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const slides = [
    {
      id: 1,
      title: 'Онлайн обучение',
      description: 'Учитесь в удобное время из любой точки мира',
      color: '#667eea',
    },
    {
      id: 2,
      title: 'Практические навыки',
      description: 'Получайте знания, которые можно сразу применять',
      color: '#ed64a6',
    },
    {
      id: 3,
      title: 'Сертификаты',
      description: 'Получайте официальные документы об окончании',
      color: '#48bb78',
    },
    {
      id: 4,
      title: 'Поддержка',
      description: 'Помощь преподавателей на всех этапах обучения',
      color: '#f6ad55',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div style={styles.slider}>
      <div style={styles.sliderContent}>
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            style={{
              ...styles.slide,
              backgroundColor: slide.color,
              opacity: index === currentSlide ? 1 : 0,
              transform: `translateX(${(index - currentSlide) * 100}%)`,
            }}
          >
            <h3 style={styles.slideTitle}>{slide.title}</h3>
            <p style={styles.slideDescription}>{slide.description}</p>
          </div>
        ))}
      </div>
      
      <button onClick={prevSlide} style={styles.prevButton}>
        ‹
      </button>
      <button onClick={nextSlide} style={styles.nextButton}>
        ›
      </button>
      
      <div style={styles.dots}>
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            style={{
              ...styles.dot,
              backgroundColor: index === currentSlide ? 'white' : 'rgba(255,255,255,0.5)',
            }}
          />
        ))}
      </div>
    </div>
  );
};

const styles = {
  slider: {
    position: 'relative',
    width: '100%',
    height: '300px',
    overflow: 'hidden',
    borderRadius: '15px',
    margin: '30px 0',
  },
  sliderContent: {
    position: 'relative',
    width: '100%',
    height: '100%',
  },
  slide: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    transition: 'all 0.5s ease',
    padding: '40px',
    color: 'white',
    textAlign: 'center',
  },
  slideTitle: {
    fontSize: '32px',
    fontWeight: 'bold',
    marginBottom: '15px',
  },
  slideDescription: {
    fontSize: '18px',
    opacity: 0.9,
  },
  prevButton: {
    position: 'absolute',
    top: '50%',
    left: '20px',
    transform: 'translateY(-50%)',
    backgroundColor: 'rgba(255,255,255,0.3)',
    color: 'white',
    border: 'none',
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    fontSize: '24px',
    cursor: 'pointer',
    transition: 'background 0.3s',
  },
  nextButton: {
    position: 'absolute',
    top: '50%',
    right: '20px',
    transform: 'translateY(-50%)',
    backgroundColor: 'rgba(255,255,255,0.3)',
    color: 'white',
    border: 'none',
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    fontSize: '24px',
    cursor: 'pointer',
    transition: 'background 0.3s',
  },
  dots: {
    position: 'absolute',
    bottom: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    gap: '10px',
  },
  dot: {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    border: 'none',
    cursor: 'pointer',
    transition: 'background 0.3s',
  },
};

export default Slider;