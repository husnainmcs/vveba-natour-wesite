// components/VirtualTour.js
import { useState, useEffect } from 'react';
import { FaExpand, FaCompress, FaChevronLeft, FaChevronRight, FaMapMarkerAlt, FaInfoCircle } from 'react-icons/fa';

const tourSpots =  [
    {
      id: 1,
      name: "Bali Beach Paradise",
      image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      thumbnail: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      description: "Experience the serene beauty of Bali's pristine beaches with crystal clear waters and white sandy shores. Perfect for relaxation and water sports.",
      bestTime: "April-October",
      highlight: "Sunset views"
    },
    {
      id: 2,
      name: "Mountain Summit",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      thumbnail: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      description: "Breathtaking mountain views from one of the world's most spectacular peaks. A must-visit for hiking enthusiasts and nature lovers.",
      bestTime: "June-September",
      highlight: "Panoramic vistas"
    },
    {
      id: 3,
      name: "Ancient Temple",
      image: "https://images.unsplash.com/photo-1588666309990-d68f08e3d4a6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      thumbnail: "https://images.unsplash.com/photo-1588666309990-d68f08e3d4a6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      description: "Explore ancient architecture and rich cultural heritage at this magnificent temple complex dating back centuries.",
      bestTime: "Year-round",
      highlight: "Historical significance"
    },
    {
      id: 4,
      name: "City Skyline",
      image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
      thumbnail: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      description: "Marvel at the stunning skyline of one of the world's most vibrant cities, featuring iconic architecture and bustling urban life.",
      bestTime: "March-May, September-November",
      highlight: "Night views"
    }
  ]
const VirtualTour = () => {
  const [currentSpot, setCurrentSpot] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showDescription, setShowDescription] = useState(true);

  const nextSpot = () => {
    setCurrentSpot((prev) => (prev + 1) % tourSpots.length);
  };

  const prevSpot = () => {
    setCurrentSpot((prev) => (prev - 1 + tourSpots.length) % tourSpots.length);
  };

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') nextSpot();
      if (e.key === 'ArrowLeft') prevSpot();
      if (e.key === 'Escape' && isFullscreen) setIsFullscreen(false);
      if (e.key === 'f') setIsFullscreen(!isFullscreen);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen]);

  return (
    <div className={`virtual-tour ${isFullscreen ? 'virtual-tour--fullscreen' : ''}`}>
      <div className="virtual-tour__container">
        <div className="u-center-text">
          <h2 className="heading-secondary">Virtual Tour Experience</h2>
        </div>
        <p className="virtual-tour__subtitle">Explore breathtaking destinations from the comfort of your home</p>
        
        <div className="virtual-tour__main">
          <div className="virtual-tour__viewer">
            <div className="virtual-tour__image-container">
              <img 
                src={tourSpots[currentSpot].image} 
                alt={tourSpots[currentSpot].name}
                className="virtual-tour__image"
              />
              
              <div className="virtual-tour__controls">
                <button 
                  className="virtual-tour__nav-btn virtual-tour__nav-btn--prev"
                  onClick={prevSpot}
                  aria-label="Previous location"
                >
                  <FaChevronLeft />
                </button>
                
                <button 
                  className="virtual-tour__nav-btn virtual-tour__nav-btn--next"
                  onClick={nextSpot}
                  aria-label="Next location"
                >
                  <FaChevronRight />
                </button>
                
                <div className="virtual-tour__control-buttons">
                  <button 
                    className="virtual-tour__control-btn"
                    onClick={() => setShowDescription(!showDescription)}
                    aria-label={showDescription ? "Hide description" : "Show description"}
                  >
                    <FaInfoCircle />
                  </button>
                  
                  <button 
                    className="virtual-tour__control-btn"
                    onClick={() => setIsFullscreen(!isFullscreen)}
                    aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                  >
                    {isFullscreen ? <FaCompress /> : <FaExpand />}
                  </button>
                </div>
              </div>
              
              <div className="virtual-tour__spot-indicator">
                <FaMapMarkerAlt />
                <span>{tourSpots[currentSpot].name}</span>
              </div>
            </div>

            {showDescription && (
              <div className="virtual-tour__description">
                <h3 className="virtual-tour__spot-name">{tourSpots[currentSpot].name}</h3>
                <p className="virtual-tour__spot-description">{tourSpots[currentSpot].description}</p>
                <div className="virtual-tour__spot-details">
                  <span className="virtual-tour__spot-detail">
                    📷 Best time: {tourSpots[currentSpot].bestTime}
                  </span>
                  <span className="virtual-tour__spot-detail">
                    🎯 Highlight: {tourSpots[currentSpot].highlight}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="virtual-tour__thumbnails">
            {tourSpots.map((spot, index) => (
              <div
                key={spot.id}
                className={`virtual-tour__thumbnail ${index === currentSpot ? 'virtual-tour__thumbnail--active' : ''}`}
                onClick={() => setCurrentSpot(index)}
              >
                <img
                  src={spot.thumbnail}
                  alt={spot.name}
                  className="virtual-tour__thumbnail-image"
                />
                <div className="virtual-tour__thumbnail-overlay">
                  <span className="virtual-tour__thumbnail-name">{spot.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VirtualTour;