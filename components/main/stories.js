import React from 'react';

const storiesData = [
 {
  id: 1,
  img: '/img/nat-8.jpg',
  name: 'Mary Smith',
  title: 'I had the best week ever with my family',
  text: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam, ipsum sapiente aspernatur libero repellat quis consequatur
    ducimus quam nisi exercitationem omnis earum qui. Aperiam, ipsum sapiente aspernatur libero
    repellat quis consequatur ducimus quam nisi exercitationem omnis earum qui.`,
 },
 {
  id: 2,
  img: '/img/nat-9.jpg',
  name: 'Jack Wilson',
  title: 'WOW! My life is completely different now',
  text: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam, ipsum sapiente aspernatur libero repellat quis consequatur
    ducimus quam nisi exercitationem omnis earum qui. Aperiam, ipsum sapiente aspernatur libero
    repellat quis consequatur ducimus quam nisi exercitationem omnis earum qui.`,
 },
];

const Story = ({img, name, title, text}) => (
 <div className="row">
  <div className="story">
   <figure className="story__shape">
    <img src={img} alt={`Person on a tour - ${name}`} className="story__img" />
    <figcaption className="story__caption">{name}</figcaption>
   </figure>
   <div className="story__text">
    <h3 className="heading-tertiary u-margin-bottom-small">{title}</h3>
    <p>{text}</p>
   </div>
  </div>
 </div>
);

export default function Stories() {
 return (
  <section className="section-stories">
   {/* Background Video */}
   <div className="bg-video">
    <video className="bg-video__content" autoPlay muted loop>
     <source src="/img/video.mp4" type="video/mp4" />
     <source src="/img/video.webm" type="video/webm" />
     Your browser is not supported!
    </video>
   </div>

   {/* Heading */}
   <div className="u-center-text u-margin-bottom-big">
    <h2 className="heading-secondary">We make people genuinely happy</h2>
   </div>

   {/* Stories */}
   {storiesData.map((story) => (
    <Story key={story.id} {...story} />
   ))}

   {/* Link */}
   <div className="u-center-text u-margin-top-huge">
    <a href="#" className="btn-text">
     Read all stories &rarr;
    </a>
   </div>
  </section>
 );
}
