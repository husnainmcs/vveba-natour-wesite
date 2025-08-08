'use client'

import Link from "next/link";

const toursData = [
 {
  id: 1,
  title: 'The Sea Explorer',
  pictureClass: 'card__picture--1',
  headingSpanClass: 'card__heading-span--1',
  details: [
   '3 day tours',
   'Up to 30 people',
   '2 tour guides',
   'Sleep in cozy hotels',
   'Difficulty: easy',
  ],
  backClass: 'card__side--back-1',
  price: '$297',
 },
 {
  id: 2,
  title: 'The Forest Hiker',
  pictureClass: 'card__picture--2',
  headingSpanClass: 'card__heading-span--2',
  details: [
   '7 day tours',
   'Up to 40 people',
   '6 tour guides',
   'Sleep in provided tents',
   'Difficulty: medium',
  ],
  backClass: 'card__side--back-2',
  price: '$497',
 },
 {
  id: 3,
  title: 'The Snow Adventurer',
  pictureClass: 'card__picture--3',
  headingSpanClass: 'card__heading-span--3',
  details: [
   '5 day tours',
   'Up to 15 people',
   '3 tour guides',
   'Sleep in provided tents',
   'Difficulty: hard',
  ],
  backClass: 'card__side--back-3',
  price: '$897',
 },
];

const TourCard = ({
 title,
 pictureClass,
 headingSpanClass,
 details,
 backClass,
 price,
}) => (
 <div className="col-1-of-3">
  <div className="card">
   {/* Front Side */}
   <div className="card__side card__side--front">
    <div className={`card__picture ${pictureClass}`}>&nbsp;</div>
    <h4 className="card__heading">
     <span className={`card__heading-span ${headingSpanClass}`}>{title}</span>
    </h4>
    <div className="card__details">
     <ul>
      {details.map((item, index) => (
       <li key={index}>{item}</li>
      ))}
     </ul>
    </div>
   </div>

   {/* Back Side */}
   <div className={`card__side card__side--back ${backClass}`}>
    <div className="card__cta">
     <div className="card__price-box">
      <p className="card__price-only">Only</p>
      <p className="card__price-value">{price}</p>
     </div>
     <Link href="#popup" className="btn btn--white">
      Book now!
     </Link>
    </div>
   </div>
  </div>
 </div>
);

export default function Tours() {
 return (
  <section className="section-tours" id="section-tours">
   <div className="u-center-text u-margin-bottom-big">
    <h2 className="heading-secondary">Most popular tours</h2>
   </div>

   <div className="row">
    {toursData.map((tour) => (
     <TourCard key={tour.id} {...tour} />
    ))}
   </div>

   <div className="u-center-text u-margin-top-huge">
    <Link href="#" className="btn btn--green">
     Discover all tours
    </Link>
   </div>
  </section>
 );
}
