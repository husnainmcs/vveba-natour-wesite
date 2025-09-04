import { useEffect, useState, useRef } from 'react';
import { FaCalendarAlt, FaUsers, FaStar, FaClock, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';

const experiences = [
    {
        id: 1,
        name: "Historic City Walking Tour",
        description: "Explore the rich history of our city with a knowledgeable local guide through ancient streets and hidden alleys.",
        price: 25,
        rating: 4.9,
        reviews: 142,
        duration: "2 hours",
        image: "https://media.istockphoto.com/id/2195799549/photo/couple-strolling-hand-in-hand-towards-wat-arun-at-sunset-in-bangkok-thailand.webp?a=1&b=1&s=612x612&w=0&k=20&c=Rj5vaOy6i_mqG9dlNbLDp3jhcErcYjFREsON_Mbevjc="
    },
    {
        id: 2,
        name: "Sunset Kayaking Adventure",
        description: "Paddle through calm waters as the sun sets, enjoying breathtaking views and possibly spotting local wildlife.",
        price: 45,
        rating: 4.8,
        reviews: 89,
        duration: "3 hours",
        image: "https://media.istockphoto.com/id/1331988228/photo/theres-an-explorer-inside-everyone-of-us.webp?a=1&b=1&s=612x612&w=0&k=20&c=-MiAjFX6vQr8tzPc8B5JEz2gAWb0sZOoY3AzXMxeqUw="
    },
    {
        id: 3,
        name: "Traditional Cooking Class",
        description: "Learn to prepare authentic local dishes with a professional chef using fresh ingredients from the market.",
        price: 65,
        rating: 5.0,
        reviews: 112,
        duration: "4 hours",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        name: "Mountain Hiking Expedition",
        description: "Challenge yourself with a guided hike through scenic mountain trails with panoramic views at the summit.",
        price: 35,
        rating: 4.7,
        reviews: 76,
        duration: "5 hours",
        image: "https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        name: "Wine Tasting Experience",
        description: "Sample exquisite local wines at a family-owned vineyard while learning about the winemaking process.",
        price: 55,
        rating: 4.9,
        reviews: 203,
        duration: "2.5 hours",
        image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        name: "Local Market Food Tour",
        description: "Taste your way through the vibrant local market with a food expert, sampling delicious specialties.",
        price: 40,
        rating: 4.8,
        reviews: 167,
        duration: "3 hours",
        image: "https://media.istockphoto.com/id/1291012124/photo/asian-family-enjoy-eating-food-on-street-food-restaurant-with-crowd-of-people-at-yaowarat.webp?a=1&b=1&s=612x612&w=0&k=20&c=7Oyy0slbED9epcovNsthelhYkG9XR0GCYRryS7kpBl4="
    }
];

const ExperienceBooking = () => {
    const [selectedExperience, setSelectedExperience] = useState(null);
    const [bookingDate, setBookingDate] = useState('');
    const [participants, setParticipants] = useState(1);
    const [bookingStep, setBookingStep] = useState(1);
    const [bookingConfirmed, setBookingConfirmed] = useState(false);

    const sectionRef = useRef(null);

    const resetBooking = () => {
        setSelectedExperience(null);
        setBookingDate('');
        setParticipants(1);
        setBookingStep(1);
        setBookingConfirmed(false);
    };

    const handleBooking = (e) => {
        e.preventDefault();
        if (bookingStep === 1) {
            setBookingStep(2);
        } else {
            setTimeout(() => {
                setBookingConfirmed(true);
            }, 1500);
        }
    };

    // ✅ Keep scroll position at the component when changing steps
    useEffect(() => {
        if (sectionRef.current) {
            sectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, [bookingStep, bookingConfirmed]);

    return (
        <section className="experience" ref={sectionRef}>
            <div className="experience__container">
                <div className="u-center-text">
                    <h2 className="heading-secondary">Local Experience Booking</h2>
                </div>
                <p className="experience__subtitle">Discover and book unique local experiences</p>

                {bookingConfirmed ? (
                    <div className="experience__confirmation">
                        <div className="experience__confirmation-icon">
                            <FaCheckCircle />
                        </div>
                        <h3 className="experience__confirmation-title">Booking Confirmed!</h3>
                        <p className="experience__confirmation-text">
                            Your booking for <strong>{selectedExperience.name}</strong> on {bookingDate}
                            for {participants} {participants === 1 ? 'person' : 'people'} has been confirmed.
                        </p>
                        <p className="experience__confirmation-details">
                            We've sent the details to your email. Have a wonderful experience!
                        </p>
                        <button
                            onClick={resetBooking}
                            className="experience__new-booking-btn"
                        >
                            Book Another Experience
                        </button>
                    </div>
                ) : (
                    <>
                        {bookingStep === 1 && (
                            <div className="experience__selection">
                                <div className="experience__grid">
                                    {experiences.map(exp => (
                                        <div
                                            key={exp.id}
                                            className={`experience__card ${selectedExperience?.id === exp.id ? 'experience__card--selected' : ''}`}
                                            onClick={() => setSelectedExperience(exp)}
                                        >
                                            <div className="experience__card-image">
                                                <img src={exp.image} alt={exp.name} />
                                                <div className="experience__card-overlay">
                                                    <span className="experience__card-price">${exp.price} / person</span>
                                                </div>
                                            </div>
                                            <div className="experience__card-content">
                                                <h4 className="experience__card-title">{exp.name}</h4>
                                                <p className="experience__card-description">{exp.description}</p>
                                                <div className="experience__card-meta">
                                                    <span className="experience__card-rating">
                                                        <FaStar /> {exp.rating}
                                                    </span>
                                                    <span className="experience__card-reviews">({exp.reviews} reviews)</span>
                                                </div>
                                                <div className="experience__card-duration">
                                                    <FaClock /> &nbsp; {exp.duration}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {bookingStep === 2 && selectedExperience && (
                            <div className="experience__booking-details">
                                <div className="experience__booking-header">
                                    <button
                                        onClick={() => setBookingStep(1)}
                                        className="experience__back-btn"
                                    >
                                        <FaArrowLeft /> Change Experience
                                    </button>
                                    <h3 className="experience__booking-title">Complete Your Booking</h3>
                                </div>

                                <div className="experience__booking-summary">
                                    <div className="experience__summary-image">
                                        <img src={selectedExperience.image} alt={selectedExperience.name} />
                                    </div>
                                    <div className="experience__summary-content">
                                        <h4>{selectedExperience.name}</h4>
                                        <div className="experience__summary-rating">
                                            <FaStar /> {selectedExperience.rating} ({selectedExperience.reviews} reviews)
                                        </div>
                                        <div className="experience__summary-duration">
                                            <FaClock /> &nbsp; {selectedExperience.duration}
                                        </div>
                                    </div>
                                </div>

                                <div className="experience__booking-form">
                                    <div className="experience__input-group">
                                        <label className="experience__label">
                                            <FaCalendarAlt className="experience__input-icon" />
                                            Select Date
                                        </label>
                                        <input
                                            type="date"
                                            value={bookingDate}
                                            onChange={(e) => setBookingDate(e.target.value)}
                                            min={new Date().toISOString().split('T')[0]}
                                            className="experience__input"
                                        />
                                    </div>

                                    <div className="experience__input-group">
                                        <label className="experience__label">
                                            <FaUsers className="experience__input-icon" />
                                            Number of Participants
                                        </label>
                                        <div className="experience__participants">
                                            <button
                                                type="button"
                                                onClick={() => participants > 1 && setParticipants(participants - 1)}
                                                className="experience__participant-btn"
                                                disabled={participants <= 1}
                                            >
                                                -
                                            </button>
                                            <span className="experience__participant-count">{participants}</span>
                                            <button
                                                type="button"
                                                onClick={() => participants < 10 && setParticipants(participants + 1)}
                                                className="experience__participant-btn"
                                                disabled={participants >= 10}
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>

                                    <div className="experience__price-summary">
                                        <h4 className="experience__price-title">Price Summary</h4>
                                        <div className="experience__price-row">
                                            <span>${selectedExperience.price} × {participants} {participants === 1 ? 'person' : 'people'}</span>
                                            <span>${(selectedExperience.price * participants).toFixed(2)}</span>
                                        </div>
                                        <div className="experience__price-row experience__price-row--total">
                                            <span>Total</span>
                                            <span>${(selectedExperience.price * participants).toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="experience__actions">
                            {bookingStep === 2 && (
                                <button
                                    type="button"
                                    onClick={() => setBookingStep(1)}
                                    className="experience__back-action-btn"
                                >
                                    <FaArrowLeft /> Back
                                </button>
                            )}
                            <button
                                type="button"
                                disabled={bookingStep === 1 ? !selectedExperience : !bookingDate}
                                className="experience__continue-btn"
                                onClick={handleBooking}
                            >
                                {bookingStep === 1 ? 'Continue to Booking' : 'Confirm Booking'}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
};

export default ExperienceBooking;
