'use client'

import Navigation from '@/components/navigation';
import Header from '@/components/header';
import About from '@/components/main/about';
import Features from '@/components/main/features';
import Tours from '@/components/main/tours';
import Stories from '@/components/main/stories';
import Booking from '@/components/main/booking';
import Footer from '@/components/footer';
import PopupBox from '@/components/popup-box';
import InteractiveDestinationExplorer from '@/components/destination-explorer';
import SeasonalRecommendations from '@/components/seasonal-recommendation';
import TripBuilder from '@/components/trip-builder';
import WeatherWidget from '@/components/weather-widget';
import PackingListGenerator from '@/components/packing-list-generator';
import ItineraryPlanner from '@/components/itinerary-planner';
import ExperienceBooking from '@/components/experience-booking';
import DealCountdown from '@/components/deal-countdown';
import TravelQuiz from '@/components/travel-quiz';
import SafetyInformation from '@/components/safety-information';
import VirtualTour from '@/components/virtual-tour';



export default function Home() {
  const dealEndDate = new Date();
dealEndDate.setDate(dealEndDate.getDate() + 3);
  return (
   <>
    <Navigation />
    <Header />
    <main>
        <About />
        <Features />
        <Tours />
        <InteractiveDestinationExplorer/>
        <SeasonalRecommendations/>
        <DealCountdown dealEndDate={dealEndDate}/>
        <TripBuilder/>
        <ItineraryPlanner/>
        <PackingListGenerator/>
        <WeatherWidget/>
        <ExperienceBooking/>
        <VirtualTour/>
        <TravelQuiz/>
        <SafetyInformation destination="Bali, Indonesia" />
        <Stories />
        <Booking />
    </main>
    <Footer />
    <PopupBox />
   </>
  );}
