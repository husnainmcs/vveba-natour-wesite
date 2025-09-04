// components/TripBuilder.js
import { useState } from 'react';
import { FaCheck, FaMapMarkerAlt, FaCalendarAlt, FaUsers, FaMoneyBillWave, FaHeart } from 'react-icons/fa';

const TripBuilder = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [tripData, setTripData] = useState({
    destination: '',
    travelDates: '',
    travelers: 1,
    budget: '',
    interests: []
  });

  const steps = [
    { number: 1, title: 'Destination', icon: <FaMapMarkerAlt /> },
    { number: 2, title: 'Dates', icon: <FaCalendarAlt /> },
    { number: 3, title: 'Travelers', icon: <FaUsers /> },
    { number: 4, title: 'Budget', icon: <FaMoneyBillWave /> },
    { number: 5, title: 'Interests', icon: <FaHeart /> }
  ];

  const destinations = [
    { id: 'paris', name: 'Paris, France', image: 'https://media.istockphoto.com/id/472315126/photo/skyline-paris-france-and-the-eiffel-tower.webp?a=1&b=1&s=612x612&w=0&k=20&c=03rWM9qrurwU7ij5MWlfy32gPsxGKFreOC7scBky6rA=' },
    { id: 'tokyo', name: 'Tokyo, Japan', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80' },
    { id: 'bali', name: 'Bali, Indonesia', image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80' },
    { id: 'newyork', name: 'New York, USA', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80' },
    { id: 'santorini', name: 'Santorini, Greece', image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80' },
    { id: 'switzerland', name: 'Swiss Alps, Switzerland', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80' }
  ];

  const interestsList = [
    { id: 'beach', name: 'Beach', icon: '🏖️' },
    { id: 'mountains', name: 'Mountains', icon: '⛰️' },
    { id: 'city', name: 'City', icon: '🏙️' },
    { id: 'culture', name: 'Culture', icon: '🎭' },
    { id: 'adventure', name: 'Adventure', icon: '🧗' },
    { id: 'food', name: 'Food', icon: '🍜' },
    { id: 'relaxation', name: 'Relaxation', icon: '🧘' },
    { id: 'shopping', name: 'Shopping', icon: '🛍️' },
    { id: 'wildlife', name: 'Wildlife', icon: '🐘' },
    { id: 'history', name: 'History', icon: '🏛️' }
  ];

  const handleInputChange = (field, value) => {
    setTripData(prev => ({ ...prev, [field]: value }));
  };

  const handleInterestToggle = (interest) => {
    setTripData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, steps.length));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const isStepValid = () => {
    switch(currentStep) {
      case 1: return tripData.destination !== '';
      case 2: return tripData.travelDates !== '';
      case 3: return tripData.travelers >= 1;
      case 4: return tripData.budget !== '';
      case 5: return tripData.interests.length > 0;
      default: return false;
    }
  };

  const handleSubmit = () => {
    alert(`Your dream trip to ${tripData.destination} has been created!\n\nWe'll prepare personalized recommendations based on your preferences.`);
    // Here you would typically send the data to your backend
    console.log('Trip built:', tripData);
  };

  return (
    <section className="trip">
      <div className="trip__container">
         <div className="u-center-text">
          <h2 className="heading-secondary">Build Your Dream Trip</h2>
        </div>
        <p className="trip__subtitle">Plan your perfect adventure in just a few steps</p>
        
        <div className="trip__progress">
          {steps.map(step => (
            <div key={step.number} className={`trip__step ${currentStep >= step.number ? 'trip__step--active' : ''} ${currentStep === step.number ? 'trip__step--current' : ''}`}>
              <div className="trip__step-icon">
                {currentStep > step.number ? <FaCheck /> : step.icon}
              </div>
              <div className="trip__step-info">
                <span className="trip__step-number">Step {step.number}</span>
                <span className="trip__step-title">{step.title}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="trip__content">
          {currentStep === 1 && (
            <div className="trip__form-step">
              <h3 className="trip__question">Where do you want to go?</h3>
              <p className="trip__instruction">Select your dream destination</p>
              <div className="trip__destinations">
                {destinations.map(destination => (
                  <div 
                    key={destination.id} 
                    className={`trip__destination ${tripData.destination === destination.id ? 'trip__destination--selected' : ''}`}
                    onClick={() => handleInputChange('destination', destination.id)}
                  >
                    <img src={destination.image} alt={destination.name} className="trip__destination-image" />
                    <div className="trip__destination-overlay"></div>
                    <div className="trip__destination-name">{destination.name}</div>
                    {tripData.destination === destination.id && (
                      <div className="trip__destination-check">
                        <FaCheck />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="trip__form-step">
              <h3 className="trip__question">When are you traveling?</h3>
              <p className="trip__instruction">Select your travel dates</p>
              <div className="trip__date-input">
                <input
                  type="date"
                  value={tripData.travelDates}
                  onChange={(e) => handleInputChange('travelDates', e.target.value)}
                  className="trip__input"
                />
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="trip__form-step">
              <h3 className="trip__question">How many travelers?</h3>
              <p className="trip__instruction">Including yourself</p>
              <div className="trip__travelers">
                <button 
                  className="trip__counter-btn"
                  onClick={() => handleInputChange('travelers', Math.max(1, tripData.travelers - 1))}
                  disabled={tripData.travelers <= 1}
                >
                  -
                </button>
                <div className="trip__travelers-count">
                  <span className="trip__travelers-number">{tripData.travelers}</span>
                  <span className="trip__travelers-label">{tripData.travelers === 1 ? 'Person' : 'People'}</span>
                </div>
                <button 
                  className="trip__counter-btn"
                  onClick={() => handleInputChange('travelers', Math.min(10, tripData.travelers + 1))}
                  disabled={tripData.travelers >= 10}
                >
                  +
                </button>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="trip__form-step">
              <h3 className="trip__question">What's your budget per person?</h3>
              <p className="trip__instruction">Select your preferred budget range</p>
              <div className="trip__budgets">
                {[
                  { id: '500-1000', range: '$500 - $1,000', desc: 'Budget Friendly' },
                  { id: '1000-2000', range: '$1,000 - $2,000', desc: 'Moderate' },
                  { id: '2000-5000', range: '$2,000 - $5,000', desc: 'Luxury' },
                  { id: '5000+', range: '$5,000+', desc: 'Premium' }
                ].map(budget => (
                  <div 
                    key={budget.id} 
                    className={`trip__budget ${tripData.budget === budget.id ? 'trip__budget--selected' : ''}`}
                    onClick={() => handleInputChange('budget', budget.id)}
                  >
                    <div className="trip__budget-range">{budget.range}</div>
                    <div className="trip__budget-desc">{budget.desc}</div>
                    {tripData.budget === budget.id && (
                      <div className="trip__budget-check">
                        <FaCheck />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentStep === 5 && (
            <div className="trip__form-step">
              <h3 className="trip__question">What are your interests?</h3>
              <p className="trip__instruction">Select all that apply (min. 1)</p>
              <div className="trip__interests">
                {interestsList.map(interest => (
                  <button
                    key={interest.id}
                    className={`trip__interest ${tripData.interests.includes(interest.id) ? 'trip__interest--selected' : ''}`}
                    onClick={() => handleInterestToggle(interest.id)}
                  >
                    <span className="trip__interest-icon">{interest.icon}</span>
                    <span className="trip__interest-name">{interest.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="trip__navigation">
            {currentStep > 1 && (
              <button className="trip__nav-btn trip__nav-btn--prev" onClick={prevStep}>
                Back
              </button>
            )}
            
            {currentStep < steps.length ? (
              <button 
                className="trip__nav-btn trip__nav-btn--next" 
                onClick={nextStep} 
                disabled={!isStepValid()}
              >
                Next
              </button>
            ) : (
              <button 
                className="trip__nav-btn trip__nav-btn--submit" 
                onClick={handleSubmit}
                disabled={!isStepValid()}
              >
                Build My Trip
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TripBuilder;