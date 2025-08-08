import Navigation from '@/components/navigation';
import Header from '@/components/header';
import About from '@/components/main/about';
import Features from '@/components/main/features';
import Tours from '@/components/main/tours';
import Stories from '@/components/main/stories';
import Booking from '@/components/main/booking';
import Footer from '@/components/footer';
import PopupBox from '@/components/popup-box';



export default function Home() {
  return (
   <>
    <Navigation />
    <Header />
    <main>
        <About />
        <Features />
        <Tours />
        <Stories />
        <Booking />
    </main>
    <Footer />
    <PopupBox />
   </>
  );}
