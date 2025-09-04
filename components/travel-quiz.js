// components/TravelQuiz.js
import { useState } from 'react';
import { FaArrowLeft, FaCheckCircle, FaGlobeAmericas } from 'react-icons/fa';

const TravelQuiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      question: "What's your ideal climate?",
      options: [
        { text: "Warm and sunny", value: "beach", icon: "☀️" },
        { text: "Cool and mountainous", value: "mountain", icon: "⛰️" },
        { text: "Four distinct seasons", value: "city", icon: "🍂" },
        { text: "Any climate is fine!", value: "adventure", icon: "🌎" }
      ]
    },
    {
      question: "What's your travel budget?",
      options: [
        { text: "Budget-friendly", value: "budget", icon: "💰" },
        { text: "Moderate", value: "moderate", icon: "💵" },
        { text: "Luxury", value: "luxury", icon: "💎" },
        { text: "Money is no object", value: "premium", icon: "🤑" }
      ]
    },
    {
      question: "What type of activities do you enjoy?",
      options: [
        { text: "Relaxing and beach activities", value: "relax", icon: "🏖️" },
        { text: "Hiking and outdoor adventures", value: "adventure", icon: "🥾" },
        { text: "Cultural experiences and sightseeing", value: "culture", icon: "🏛️" },
        { text: "Food and nightlife", value: "food", icon: "🍜" }
      ]
    },
    {
      question: "How do you prefer to travel?",
      options: [
        { text: "Solo exploration", value: "solo", icon: "🧳" },
        { text: "With a partner/romantic getaway", value: "couple", icon: "💑" },
        { text: "Family vacation", value: "family", icon: "👨‍👩‍👧‍👦" },
        { text: "Group tour with new people", value: "group", icon: "👥" }
      ]
    },
    {
      question: "What's your ideal accommodation?",
      options: [
        { text: "Beachfront resort", value: "resort", icon: "🏨" },
        { text: "Cozy mountain cabin", value: "cabin", icon: "🏡" },
        { text: "Luxury city hotel", value: "hotel", icon: "🏢" },
        { text: "Unique local experience", value: "unique", icon: "🛖" }
      ]
    }
  ];

  const handleAnswer = (answer) => {
    const newAnswers = { ...answers, [currentQuestion]: answer };
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const goBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResult(false);
  };

  const getRecommendation = () => {
    // More sophisticated recommendation logic based on all answers
    const answerValues = Object.values(answers);
    
    // Count occurrences of each type
    const typeCount = {};
    answerValues.forEach(value => {
      typeCount[value] = (typeCount[value] || 0) + 1;
    });
    
    // Determine primary preference
    if (typeCount.beach || typeCount.relax) return {
      destination: "Bali, Indonesia",
      description: "With its stunning beaches, luxurious resorts, and tranquil atmosphere, Bali is perfect for travelers seeking relaxation and natural beauty.",
      image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
    };
    
    if (typeCount.mountain || typeCount.adventure) return {
      destination: "Swiss Alps, Switzerland",
      description: "The majestic Swiss Alps offer breathtaking landscapes, thrilling outdoor activities, and charming mountain villages for the adventurous traveler.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
    };
    
    if (typeCount.city || typeCount.culture) return {
      destination: "Kyoto, Japan",
      description: "Immerse yourself in Japan's rich cultural heritage with ancient temples, traditional gardens, and exquisite cuisine in beautiful Kyoto.",
      image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
    };
    
    if (typeCount.food) return {
      destination: "Barcelona, Spain",
      description: "Indulge in Barcelona's vibrant food scene, from tapas bars to Michelin-starred restaurants, combined with stunning architecture and lively culture.",
      image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
    };
    
    return {
      destination: "Iceland - The Land of Fire and Ice",
      description: "Experience the otherworldly landscapes of Iceland with its glaciers, volcanoes, hot springs, and Northern Lights for a truly unique adventure.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
    };
  };

  if (showResult) {
    const recommendation = getRecommendation();
    return (
      <div className="travel-quiz">
        <div className="travel-quiz__container">
          <div className="travel-quiz__result">
            <div className="travel-quiz__result-icon">
              <FaGlobeAmericas />
            </div>
            <h2 className="travel-quiz__result-title">Your Perfect Destination Is...</h2>
            <div className="travel-quiz__destination">
              <div className="travel-quiz__destination-image">
                <img src={recommendation.image} alt={recommendation.destination} />
              </div>
              <div className="travel-quiz__destination-content">
                <h3>{recommendation.destination}</h3>
                <p>{recommendation.description}</p>
                <button className="travel-quiz__destination-btn">
                  View Packages to {recommendation.destination.split(",")[0]}
                </button>
              </div>
            </div>
            <button 
              onClick={restartQuiz}
              className="travel-quiz__restart-btn"
            >
              Take Quiz Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="travel-quiz">
      <div className="travel-quiz__container">
        <div className="u-center-text">
                    <h2 className="heading-secondary">Find Your Perfect Destination</h2>
                </div>
        <p className="travel-quiz__subtitle">Answer a few questions to discover trips tailored to your preferences</p>
        
        <div className="travel-quiz__progress">
          <div className="travel-quiz__progress-bar">
            <div 
              className="travel-quiz__progress-fill" 
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
          <div className="travel-quiz__progress-text">
            Question {currentQuestion + 1} of {questions.length}
          </div>
        </div>
        
        <div className="travel-quiz__content">
          <h3 className="travel-quiz__question">{questions[currentQuestion].question}</h3>
          <div className="travel-quiz__options">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                className="travel-quiz__option"
                onClick={() => handleAnswer(option.value)}
              >
                <span className="travel-quiz__option-icon">{option.icon}</span>
                <span className="travel-quiz__option-text">{option.text}</span>
              </button>
            ))}
          </div>
        </div>
        
        {currentQuestion > 0 && (
          <button 
            onClick={goBack}
            className="travel-quiz__back-btn"
          >
            <FaArrowLeft /> Previous Question
          </button>
        )}
      </div>
    </div>
  );
};

export default TravelQuiz;