'use client';

const aboutTexts = [
 {
  title: "You're going to fall in love with nature",
  paragraph: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam, ipsum sapiente aspernatur libero repellat quis consequatur
    ducimus quam nisi exercitationem omnis earum qui.`,
 },
 {
  title: 'Live adventures like you never have before',
  paragraph: `Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores nulla deserunt voluptatum nam.`,
 },
];

const aboutImages = [
 {
  srcSet: '/img/nat-1.jpg 300w, img/nat-1-large.jpg 1000w',
  sizes: '(max-width: 56.25em) 20vw, (max-width: 37.5em) 30vw, 300px',
  alt: 'Photo 1',
  src: '/img/nat-1-large.jpg',
  className: 'composition__photo composition__photo--p1',
 },
 {
  srcSet: '/img/nat-2.jpg 300w, img/nat-2-large.jpg 1000w',
  sizes: '(max-width: 56.25em) 20vw, (max-width: 37.5em) 30vw, 300px',
  alt: 'Photo 2',
  src: '/img/nat-2-large.jpg',
  className: 'composition__photo composition__photo--p2',
 },
 {
  srcSet: '/img/nat-3.jpg 300w, img/nat-3-large.jpg 1000w',
  sizes: '(max-width: 56.25em) 20vw, (max-width: 37.5em) 30vw, 300px',
  alt: 'Photo 3',
  src: '/img/nat-3-large.jpg',
  className: 'composition__photo composition__photo--p3',
 },
];

export default function About() {
 return (
  <section className="section-about">
   {/* Heading */}
   <div className="u-center-text u-margin-bottom-big">
    <h2 className="heading-secondary">Exciting tours for adventurous people</h2>
   </div>

   <div className="row">
    {/* Text Column */}
    <div className="col-1-of-2">
     {aboutTexts.map((item, index) => (
      <div key={index}>
       <h3 className="heading-tertiary u-margin-bottom-small">{item.title}</h3>
       <p className="paragraph">{item.paragraph}</p>
      </div>
     ))}
     <a href="#" className="btn-text">
      Learn more &rarr;
     </a>
    </div>

    {/* Image Column */}
    <div className="col-1-of-2">
     <div className="composition">
      {aboutImages.map((img, index) => (
       <img
        key={index}
        srcSet={img.srcSet}
        sizes={img.sizes}
        alt={img.alt}
        className={img.className}
        src={img.src}
       />
      ))}
     </div>
    </div>
   </div>
  </section>
 );
}
