// components/InteractiveDestinationExplorer.js
import { useState } from 'react';

const InteractiveDestinationExplorer = () => {
    const [selectedDestination, setSelectedDestination] = useState(null);
    const [hoveredDestination, setHoveredDestination] = useState(null);

    // Dummy destinations data with Unsplash images
    const destinations = [
        {
            id: 1,
            name: "Mountain Peaks",
            description: "Experience breathtaking views from the highest peaks. Our mountain tours include guided hikes, camping under the stars, and photography sessions.",
            mapX: "25%",
            mapY: "15%",
            image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
        },
        {
            id: 2,
            name: "Forest Trails",
            description: "Explore dense forests with diverse wildlife. Our forest adventures include bird watching, survival skills training, and nature meditation.",
            mapX: "60%",
            mapY: "30%",
            image: "https://images.unsplash.com/photo-1448375240586-882707db888b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
        },
        {
            id: 3,
            name: "River Expeditions",
            description: "Navigate thrilling rapids and serene waters. Our river tours include white water rafting, kayaking, and fishing experiences.",
            mapX: "40%",
            mapY: "65%",
            image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
        },
        {
            id: 4,
            name: "Desert Safari",
            description: "Discover the beauty of arid landscapes. Our desert adventures include camel trekking, dune bashing, and overnight stays in Bedouin camps.",
            mapX: "75%",
            mapY: "75%",
            image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
        },
        {
            id: 5,
            name: "Coastal Adventures",
            description: "Explore stunning coastlines and marine life. Our coastal tours include snorkeling, cliff jumping, and beach camping.",
            mapX: "15%",
            mapY: "80%",
            image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80"
        }
    ];

    return (
        <section className="interactive-destination-explorer">
            <div className="interactive-destination-explorer__container">
                <div className="u-center-text">
                    <h2 className="heading-secondary">Explore Our Adventure Destinations</h2>
                </div>
                <p className="interactive-destination-explorer__subtitle">Click on a location to discover exciting tours</p>

                <div className="interactive-destination-explorer__map-container">
                    {/* Simplified map representation with clickable areas */}
                    <div className="interactive-destination-explorer__world-map">
                        {destinations.map(destination => (
                            <div
                                key={destination.id}
                                className={`interactive-destination-explorer__map-point ${hoveredDestination === destination.id ? 'interactive-destination-explorer__map-point--hovered' : ''} ${selectedDestination === destination.id ? 'interactive-destination-explorer__map-point--selected' : ''}`}
                                style={{ left: destination.mapX, top: destination.mapY }}
                                onClick={() => setSelectedDestination(destination.id)}
                                onMouseEnter={() => setHoveredDestination(destination.id)}
                                onMouseLeave={() => setHoveredDestination(null)}
                            >
                                <span className="interactive-destination-explorer__point-icon">📍</span>
                                <span className="interactive-destination-explorer__point-label">{destination.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {selectedDestination && (
                    <div className="interactive-destination-explorer__modal">
                        <div className="interactive-destination-explorer__modal-content">
                            <button className="interactive-destination-explorer__close-btn" onClick={() => setSelectedDestination(null)}>×</button>
                            <div className="interactive-destination-explorer__destination-info">
                                <h3>{destinations.find(d => d.id === selectedDestination).name}</h3>
                                <p>{destinations.find(d => d.id === selectedDestination).description}</p>
                                <button className="interactive-destination-explorer__explore-btn">Explore Packages</button>
                            </div>
                            <div className="interactive-destination-explorer__destination-image">
                                <img
                                    src={destinations.find(d => d.id === selectedDestination).image}
                                    alt={destinations.find(d => d.id === selectedDestination).name}
                                />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default InteractiveDestinationExplorer;