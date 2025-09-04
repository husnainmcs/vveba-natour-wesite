// components/SeasonalRecommendations.js
import { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { FaArrowLeft, FaArrowRight, FaMapMarkerAlt } from 'react-icons/fa';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const SeasonalRecommendations = () => {
  const [currentSeason, setCurrentSeason] = useState('');
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    // Determine current season
    const month = new Date().getMonth();
    let season = '';
    if (month >= 2 && month <= 4) season = 'spring';
    else if (month >= 5 && month <= 7) season = 'summer';
    else if (month >= 8 && month <= 10) season = 'autum';
    else season = 'winter';

    setCurrentSeason(season);


    // Fetch seasonal recommendations with Unsplash images
    const seasonalData = {
      spring: [
        {
          id: 1,
          name: 'Cherry Blossoms Tour',
          image: 'https://media.istockphoto.com/id/1915475779/photo/pink-cherry-blossom.webp?a=1&b=1&s=612x612&w=0&k=20&c=7wIwdP-DDfKLiJihlPCN2PhkcnCcWbU9Z_4MgmD5Uyw=',
          price: '$899',
          description: 'Experience the breathtaking beauty of cherry blossoms in full bloom across Japan\'s most scenic locations.',
          location: 'Japan'
        },
        {
          id: 2,
          name: 'Spring Festival Package',
          image: 'https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
          price: '$759',
          description: 'Join vibrant spring festivals celebrating renewal and nature with traditional foods and cultural events.',
          location: 'Netherlands'
        },
        {
          id: 3,
          name: 'Tulip Fields Experience',
          image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
          price: '$689',
          description: 'Wander through endless colorful tulip fields in the Netherlands during peak blooming season.',
          location: 'Netherlands'
        }
      ],
      summer: [
        {
          id: 4,
          name: 'Beach Getaway',
          image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
          price: '$1,199',
          description: 'Relax on pristine beaches with crystal clear waters and enjoy water sports and sunset cocktails.',
          location: 'Maldives'
        },
        {
          id: 5,
          name: 'Mountain Retreat',
          image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
          price: '$899',
          description: 'Escape the heat with a cool mountain retreat featuring hiking, wildlife spotting, and cozy cabins.',
          location: 'Switzerland'
        },
        {
          id: 6,
          name: 'Island Hopping Adventure',
          image: 'https://media.istockphoto.com/id/937133222/photo/drone-point-of-view-of-man-jumping-into-waterfall-pool.webp?a=1&b=1&s=612x612&w=0&k=20&c=83qf1y64ve5QzAcAdsr9Wy4y6c_up6oabSii7jL5LY4=',
          price: '$1,499',
          description: 'Explore multiple tropical islands with unique cultures, snorkeling spots, and hidden beaches.',
          location: 'Greece'
        }
      ],
      autumn: [
        {
          id: 7,
          name: 'Fall Foliage Tour',
          image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
          price: '$699',
          description: 'Witness nature\'s spectacular color show as forests transform into vibrant shades of red, orange, and gold.',
          location: 'Canada'
        },
        {
          id: 8,
          name: 'Wine Country Visit',
          image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
          price: '$849',
          description: 'Experience harvest season in famous wine regions with tastings, vineyard tours, and gourmet meals.',
          location: 'France'
        },
        {
          id: 9,
          name: 'Cultural Heritage Tour',
          image: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
          price: '$789',
          description: 'Explore historical sites and cultural landmarks in the perfect cool weather of autumn.',
          location: 'Italy'
        }
      ],
      winter: [
        {
          id: 10,
          name: 'Ski Resort Package',
          image: 'https://images.unsplash.com/photo-1519817914152-22d216bb9170?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80',
          price: '$1,299',
          description: 'Hit the slopes at world-class ski resorts with professional instructors and cozy apres-ski activities.',
          location: 'Austria'
        },
        {
          id: 11,
          name: 'Northern Lights Adventure',
          image: 'https://media.istockphoto.com/id/2167457067/photo/dining-out-on-a-frozen-lake-sweden.webp?a=1&b=1&s=612x612&w=0&k=20&c=sdLt5bFwccppLaBZWIMsrEJGOu0MjY5EVI_vgplVCRU=',
          price: '$1,599',
          description: 'Chase the magical aurora borealis in Arctic regions with guided tours and unique winter experiences.',
          location: 'Norway'
        },
        {
          id: 12,
          name: 'Christmas Market Tour',
          image: 'https://media.istockphoto.com/id/520625727/photo/christmas-market-in-frankfurt.webp?a=1&b=1&s=612x612&w=0&k=20&c=cRQ1LjtxFhRHjeqUSli9offV75PETsL4F5Mln13pDQY=',
          price: '$999',
          description: 'Experience the magic of European Christmas markets with festive foods, crafts, and holiday cheer.',
          location: 'Germany'
        }
      ]
    };

    setRecommendations(seasonalData[season]);
  }, []);

  return (
    <section className="seasonal">
      <div className="seasonal__container">
        <div className="u-center-text">
          <h2 className="heading-secondary">Perfect {currentSeason} Getaways</h2>
        </div>
        <p className="seasonal__subtitle">Discover the best destinations for this season</p>

        <div className="seasonal__carousel">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation={{
              nextEl: '.seasonal__nav-btn--next',
              prevEl: '.seasonal__nav-btn--prev',
            }}
            pagination={{
              clickable: true,
              el: '.seasonal__pagination',
              type: 'bullets',
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              640: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            loop={true}
          >
            {recommendations.map((rec) => (
              <SwiperSlide key={rec.id}>
                <div className="seasonal__card">
                  <div className="seasonal__image-container">
                    <img src={rec.image} alt={rec.name} className="seasonal__image" />
                    <div className="seasonal__overlay"></div>
                    <div className="seasonal__location">
                      <FaMapMarkerAlt className="seasonal__location-icon" />
                      <span>{rec.location}</span>
                    </div>
                  </div>
                  <div className="seasonal__content">
                    <h3 className="seasonal__name">{rec.name}</h3>
                    <p className="seasonal__description">{rec.description}</p>
                    <div className="seasonal__price-container">
                      <div className="seasonal__price">From {rec.price}</div>
                      <button className="seasonal__btn">View Details</button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="seasonal__controls">
            <button className="seasonal__nav-btn seasonal__nav-btn--prev">
              <FaArrowLeft />
            </button>

            <div className="seasonal__pagination"></div>

            <button className="seasonal__nav-btn seasonal__nav-btn--next">
              <FaArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SeasonalRecommendations;