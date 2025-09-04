// components/PackingListGenerator.js
import { useState } from 'react';
import { FaUmbrellaBeach, FaMountain, FaCity, FaHiking, 
         FaSun, FaSnowflake, FaSeedling, FaLeaf, 
         FaPrint, FaCheckCircle, FaRegCircle } from 'react-icons/fa';

const PackingListGenerator = () => {
  const [destination, setDestination] = useState('');
  const [duration, setDuration] = useState(7);
  const [season, setSeason] = useState('');
  const [generatedList, setGeneratedList] = useState([]);
  const [checkedItems, setCheckedItems] = useState({});

  const generateList = () => {
    const baseItems = [
      { id: 'passport', name: 'Passport/ID', category: 'essentials' },
      { id: 'documents', name: 'Travel documents', category: 'essentials' },
      { id: 'cards', name: 'Credit cards', category: 'essentials' },
      { id: 'cash', name: 'Cash', category: 'essentials' },
      { id: 'charger', name: 'Phone charger', category: 'electronics' },
      { id: 'adapter', name: 'Power adapter', category: 'electronics' },
      { id: 'toiletries', name: 'Toiletries', category: 'essentials' },
      { id: 'medications', name: 'Medications', category: 'health' },
      { id: 'firstaid', name: 'First aid kit', category: 'health' }
    ];

    const seasonalItems = {
      summer: [
        { id: 'sunscreen', name: 'Sunscreen', category: 'seasonal' },
        { id: 'sunglasses', name: 'Sunglasses', category: 'accessories' },
        { id: 'swimsuit', name: 'Swimsuit', category: 'clothing' },
        { id: 'hat', name: 'Sun hat', category: 'accessories' },
        { id: 'lightclothing', name: 'Light clothing', category: 'clothing' }
      ],
      winter: [
        { id: 'warmjacket', name: 'Warm jacket', category: 'clothing' },
        { id: 'thermals', name: 'Thermals', category: 'clothing' },
        { id: 'gloves', name: 'Gloves', category: 'accessories' },
        { id: 'scarf', name: 'Scarf', category: 'accessories' },
        { id: 'beanie', name: 'Beanie', category: 'accessories' }
      ],
      spring: [
        { id: 'lightjacket', name: 'Light jacket', category: 'clothing' },
        { id: 'umbrella', name: 'Umbrella', category: 'accessories' },
        { id: 'layers', name: 'Layered clothing', category: 'clothing' },
        { id: 'waterproofshoes', name: 'Waterproof shoes', category: 'footwear' }
      ],
      autumn: [
        { id: 'sweaters', name: 'Sweaters', category: 'clothing' },
        { id: 'boots', name: 'Boots', category: 'footwear' },
        { id: 'lightjacket2', name: 'Light jacket', category: 'clothing' },
        { id: 'scarf2', name: 'Scarf', category: 'accessories' }
      ]
    };

    const destinationItems = {
      beach: [
        { id: 'beachtowel', name: 'Beach towel', category: 'destination' },
        { id: 'snorkel', name: 'Snorkel gear', category: 'destination' },
        { id: 'beachbag', name: 'Beach bag', category: 'luggage' },
        { id: 'watershoes', name: 'Water shoes', category: 'footwear' },
        { id: 'beachread', name: 'Beach read', category: 'entertainment' }
      ],
      mountain: [
        { id: 'hikingboots', name: 'Hiking boots', category: 'footwear' },
        { id: 'backpack', name: 'Backpack', category: 'luggage' },
        { id: 'waterbottle', name: 'Water bottle', category: 'essentials' },
        { id: 'trailmap', name: 'Trail map', category: 'destination' },
        { id: 'binoculars', name: 'Binoculars', category: 'destination' }
      ],
      city: [
        { id: 'comfortableshoes', name: 'Comfortable shoes', category: 'footwear' },
        { id: 'citymap', name: 'City map', category: 'destination' },
        { id: 'daybag', name: 'Day bag', category: 'luggage' },
        { id: 'camera', name: 'Camera', category: 'electronics' },
        { id: 'guidebook', name: 'Guidebook', category: 'destination' }
      ],
      adventure: [
        { id: 'activitygear', name: 'Activity gear', category: 'destination' },
        { id: 'waterproofbag', name: 'Waterproof bag', category: 'luggage' },
        { id: 'energysnacks', name: 'Energy snacks', category: 'food' },
        { id: 'headlamp', name: 'Headlamp', category: 'essentials' },
        { id: 'multitool', name: 'Multi-tool', category: 'essentials' }
      ]
    };

    let list = [...baseItems];
    
    if (season && seasonalItems[season]) {
      list = [...list, ...seasonalItems[season]];
    }

    if (destination && destinationItems[destination]) {
      list = [...list, ...destinationItems[destination]];
    }

    // Add clothing items based on duration
    const tops = Math.ceil(duration / 4);
    const bottoms = Math.ceil(duration / 7);
    const underwear = duration + 2;
    const socks = duration + 2;

    list.push({ id: 'tops', name: `${tops} tops`, category: 'clothing' });
    list.push({ id: 'bottoms', name: `${bottoms} bottoms`, category: 'clothing' });
    list.push({ id: 'underwear', name: `${underwear} underwear`, category: 'clothing' });
    list.push({ id: 'socks', name: `${socks} socks`, category: 'clothing' });

    setGeneratedList(list);
    
    // Initialize all items as unchecked
    const initialCheckedState = {};
    list.forEach(item => {
      initialCheckedState[item.id] = false;
    });
    setCheckedItems(initialCheckedState);
  };

  const toggleItem = (itemId) => {
    setCheckedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const getDestinationIcon = () => {
    switch(destination) {
      case 'beach': return <FaUmbrellaBeach />;
      case 'mountain': return <FaMountain />;
      case 'city': return <FaCity />;
      case 'adventure': return <FaHiking />;
      default: return null;
    }
  };

  const getSeasonIcon = () => {
    switch(season) {
      case 'summer': return <FaSun />;
      case 'winter': return <FaSnowflake />;
      case 'spring': return <FaSeedling />;
      case 'autumn': return <FaLeaf />;
      default: return null;
    }
  };

  const getCategoryClass = (category) => {
    switch(category) {
      case 'essentials': return 'packing__item--essential';
      case 'clothing': return 'packing__item--clothing';
      case 'electronics': return 'packing__item--electronics';
      case 'health': return 'packing__item--health';
      case 'accessories': return 'packing__item--accessories';
      case 'footwear': return 'packing__item--footwear';
      case 'luggage': return 'packing__item--luggage';
      case 'destination': return 'packing__item--destination';
      default: return '';
    }
  };

  return (
    <section className="packing">
      <div className="packing__container">
        <div className="u-center-text">
          <h2 className="heading-secondary">Packing List Generator</h2>
        </div>
        <p className="packing__subtitle">Create your perfect packing list for any adventure</p>
        
        <div className="packing__inputs">
          <div className="packing__input-group">
            <label className="packing__label">Destination Type</label>
            <div className="packing__select-wrapper">
              <select 
                value={destination} 
                onChange={(e) => setDestination(e.target.value)}
                className="packing__select"
              >
                <option value="">Select Destination Type</option>
                <option value="beach">Beach</option>
                <option value="mountain">Mountain</option>
                <option value="city">City</option>
                <option value="adventure">Adventure</option>
              </select>
              {getDestinationIcon() && (
                <span className="packing__select-icon">
                  {getDestinationIcon()}
                </span>
              )}
            </div>
          </div>

          <div className="packing__input-group">
            <label className="packing__label">Season</label>
            <div className="packing__select-wrapper">
              <select 
                value={season} 
                onChange={(e) => setSeason(e.target.value)}
                className="packing__select"
              >
                <option value="">Select Season</option>
                <option value="summer">Summer</option>
                <option value="winter">Winter</option>
                <option value="spring">Spring</option>
                <option value="autumn">Autumn</option>
              </select>
              {getSeasonIcon() && (
                <span className="packing__select-icon">
                  {getSeasonIcon()}
                </span>
              )}
            </div>
          </div>

          <div className="packing__input-group">
            <label className="packing__label">Trip Duration (days)</label>
            <input
              type="number"
              min="1"
              max="30"
              value={duration}
              onChange={(e) => setDuration(parseInt(e.target.value))}
              className="packing__input"
            />
          </div>

          <button 
            onClick={generateList}
            className="packing__generate-btn"
            disabled={!destination || !season}
          >
            Generate Packing List
          </button>
        </div>

        {generatedList.length > 0 && (
          <div className="packing__list-container">
            <div className="packing__list-header">
              <h3 className="packing__list-title">Your Packing List</h3>
              <p className="packing__list-subtitle">
                For {destination} trip in {season} ({duration} days)
              </p>
            </div>
            
            <div className="packing__list">
              {generatedList.map((item) => (
                <div 
                  key={item.id} 
                  className={`packing__item ${getCategoryClass(item.category)} ${checkedItems[item.id] ? 'packing__item--checked' : ''}`}
                  onClick={() => toggleItem(item.id)}
                >
                  <span className="packing__checkbox">
                    {checkedItems[item.id] ? <FaCheckCircle /> : <FaRegCircle />}
                  </span>
                  <span className="packing__item-text">{item.name}</span>
                  <span className="packing__category">{item.category}</span>
                </div>
              ))}
            </div>
            
            <div className="packing__actions">
              <button 
                onClick={() => window.print()}
                className="packing__print-btn"
              >
                <FaPrint /> Print List
              </button>
              
              <button 
                onClick={() => {
                  const allChecked = {};
                  Object.keys(checkedItems).forEach(key => {
                    allChecked[key] = true;
                  });
                  setCheckedItems(allChecked);
                }}
                className="packing__checkall-btn"
              >
                Check All
              </button>
              
              <button 
                onClick={() => {
                  const allUnchecked = {};
                  Object.keys(checkedItems).forEach(key => {
                    allUnchecked[key] = false;
                  });
                  setCheckedItems(allUnchecked);
                }}
                className="packing__uncheckall-btn"
              >
                Uncheck All
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default PackingListGenerator;