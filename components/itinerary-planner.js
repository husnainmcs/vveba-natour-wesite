// components/ItineraryPlanner.js
import { useState } from 'react';
import { FaPlus, FaTrash, FaMapMarkerAlt, FaClock, FaCalendarDay } from 'react-icons/fa';

const ItineraryPlanner = () => {
  const [itinerary, setItinerary] = useState([]);
  const [newActivity, setNewActivity] = useState({
    day: 1,
    time: '09:00',
    activity: '',
    location: '',
    notes: ''
  });

  const addActivity = () => {
    if (newActivity.activity && newActivity.location) {
      setItinerary(prev => [...prev, { ...newActivity, id: Date.now() }]);
      setNewActivity({ day: 1, time: '09:00', activity: '', location: '', notes: '' });
    }
  };

  const removeActivity = (id) => {
    setItinerary(prev => prev.filter(item => item.id !== id));
  };

  // Group activities by day
  const activitiesByDay = itinerary.reduce((acc, activity) => {
    if (!acc[activity.day]) {
      acc[activity.day] = [];
    }
    acc[activity.day].push(activity);
    return acc;
  }, {});

  // Sort activities by time within each day
  Object.keys(activitiesByDay).forEach(day => {
    activitiesByDay[day].sort((a, b) => a.time.localeCompare(b.time));
  });

  return (
    <section className="itinerary">
      <div className="itinerary__container">
        <div className="u-center-text">
          <h2 className="heading-secondary">Interactive Timeline Itinerary Planner</h2>
        </div>
        <p className="itinerary__subtitle">Plan your perfect trip day by day</p>
        
        <div className="itinerary__form">
          <div className="itinerary__form-header">
            <h3 className="itinerary__form-title">Add New Activity</h3>
          </div>
          
          <div className="itinerary__input-grid">
            <div className="itinerary__input-group">
              <label className="itinerary__label">
                <FaCalendarDay className="itinerary__input-icon" />
                Day
              </label>
              <select
                value={newActivity.day}
                onChange={(e) => setNewActivity(prev => ({ ...prev, day: parseInt(e.target.value) }))}
                className="itinerary__select"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(day => (
                  <option key={day} value={day}>Day {day}</option>
                ))}
              </select>
            </div>

            <div className="itinerary__input-group">
              <label className="itinerary__label">
                <FaClock className="itinerary__input-icon" />
                Time
              </label>
              <input
                type="time"
                value={newActivity.time}
                onChange={(e) => setNewActivity(prev => ({ ...prev, time: e.target.value }))}
                className="itinerary__input"
              />
            </div>

            <div className="itinerary__input-group">
              <label className="itinerary__label">Activity</label>
              <input
                type="text"
                placeholder="What are you doing?"
                value={newActivity.activity}
                onChange={(e) => setNewActivity(prev => ({ ...prev, activity: e.target.value }))}
                className="itinerary__input"
              />
            </div>

            <div className="itinerary__input-group">
              <label className="itinerary__label">
                <FaMapMarkerAlt className="itinerary__input-icon" />
                Location
              </label>
              <input
                type="text"
                placeholder="Where is this happening?"
                value={newActivity.location}
                onChange={(e) => setNewActivity(prev => ({ ...prev, location: e.target.value }))}
                className="itinerary__input"
              />
            </div>
            
            <div className="itinerary__input-group itinerary__input-group--full">
              <label className="itinerary__label">Notes (Optional)</label>
              <input
                type="text"
                placeholder="Any additional details?"
                value={newActivity.notes}
                onChange={(e) => setNewActivity(prev => ({ ...prev, notes: e.target.value }))}
                className="itinerary__input"
              />
            </div>
          </div>
          
          <button 
            onClick={addActivity}
            className="itinerary__add-btn"
            disabled={!newActivity.activity || !newActivity.location}
          >
            <FaPlus /> Add Activity
          </button>
        </div>

        {itinerary.length > 0 ? (
          <div className="itinerary__timeline">
            <div className="itinerary__timeline-header">
              <h3 className="itinerary__timeline-title">Your Itinerary</h3>
            </div>
            
            {Object.keys(activitiesByDay).map(day => (
              <div key={day} className="itinerary__day">
                <div className="itinerary__day-header">
                  <h4 className="itinerary__day-title">Day {day}</h4>
                </div>
                
                <div className="itinerary__activities">
                  {activitiesByDay[day].map(activity => (
                    <div key={activity.id} className="itinerary__activity">
                      <div className="itinerary__time">
                        {activity.time}
                      </div>
                      
                      <div className="itinerary__activity-content">
                        <div className="itinerary__activity-header">
                          <h5 className="itinerary__activity-title">{activity.activity}</h5>
                          <button 
                            onClick={() => removeActivity(activity.id)}
                            className="itinerary__delete-btn"
                            aria-label="Delete activity"
                          >
                            <FaTrash />
                          </button>
                        </div>
                        
                        <p className="itinerary__location">
                          <FaMapMarkerAlt /> {activity.location}
                        </p>
                        
                        {activity.notes && (
                          <p className="itinerary__notes">{activity.notes}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="itinerary__empty-state">
            <div className="itinerary__empty-icon">
              <FaCalendarDay />
            </div>
            <h3 className="itinerary__empty-title">No activities planned yet</h3>
            <p className="itinerary__empty-text">Start adding activities to build your itinerary</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ItineraryPlanner;