export default function Features() {
 const featureData = [
  {
   iconClass: 'icon-basic-world',
   title: 'Explore the world',
   desc:
    ' Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam, ipsum sapiente aspernatur.',
  },
  {
   iconClass: 'icon-basic-compass',
   title: 'Meet nature',
   desc:
    ' Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam, ipsum sapiente aspernatur.',
  },
  {
   iconClass: 'icon-basic-map',
   title: 'Find your way',
   desc:
    ' Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam, ipsum sapiente aspernatur.',
  },
  {
   iconClass: 'icon-basic-heart',
   title: 'Live a healthier life',
   desc:
    ' Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam, ipsum sapiente aspernatur.',
  },
 ];
 return (
  <section className="section-features">
   <div className="row">
    {featureData.map((feature, index) => (
     <div key={index} className="col-1-of-4">
      <div className="feature-box">
       <i className={`feature-box__icon ${feature.iconClass}`}></i>
       <h3 className="heading-tertiary u-margin-bottom-small">
        {feature.title}
       </h3>
       <p className="feature-box__text">{feature.desc}</p>
      </div>
     </div>
    ))}
   </div>
  </section>
 );
}
