'use client';

import Link from 'next/link';

export default function Footer() {
 const footerItems = [
  {
   label: 'Company',
   link: '#',
  },
  {
   label: 'Contact us',
   link: '#',
  },
  {
   label: 'Carrers',
   link: '#',
  },
  {
   label: 'Privacy policy',
   link: '#',
  },
  {
   label: 'Terms',
   link: '#',
  },
 ];
 return (
  <footer className="footer">
   <div className="footer__logo-box">
    <picture className="footer__logo">
     <source
      srcSet="/img/logo-green-small-1x.png 1x, img/logo-green-small-2x.png 2x"
      media="(max-width: 37.5em)"
     />
     <img
      srcSet="/img/logo-green-1x.png 1x, img/logo-green-2x.png 2x"
      alt="Full logo"
      src="img/logo-green-2x.png"
     />
    </picture>
   </div>
   <div className="row">
    <div className="col-1-of-2">
     <div className="footer__navigation">
      <ul className="footer__list">
       {footerItems.map((item, index) => (
        <li className="footer__item" key={index}>
         <Link href={item.link} className="footer__link">
          {item.label}
         </Link>
        </li>
       ))}
      </ul>
     </div>
    </div>
    <div className="col-1-of-2">
     <p className="footer__copyright">
      Built by{' '}
      <a href="#" className="footer__link">
       VvbaNextGen
      </a>{' '}
      for his onsite course{' '}
      <a href="#" className="footer__link">
       Advanced CSS and Sass
      </a>
      . Copyright &copy; by VvbaNextGen. You are 100% allowed to use this
      webpage for both personal and commercial use, but NOT to claim it as your
      own design. A credit to the original author, Aqeel Rajpoot, is of course
      highly appreciated!
     </p>
    </div>
   </div>
  </footer>
 );
}
