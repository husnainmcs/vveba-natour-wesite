'use client';

import Link from 'next/link';

export default function Navigation() {

  const navItems = [
   {
    num: '01',
    label: 'About',
    link: '#',
   },
   {
    num: '02',
    label: 'Your benfits',
    link: '#',
   },
   {
    num: '03',
    label: 'Popular tours',
    link: '#',
   },
   {
    num: '04',
    label: 'Stories',
    link: '#',
   },
   {
    num: '05',
    label: 'Book now',
    link: '#',
   },
  ];

  return (
   <div className="navigation">
    <input type="checkbox" className="navigation__checkbox" id="navi-toggle" />

    <label htmlFor="navi-toggle" className="navigation__button">
     <span className="navigation__icon">&nbsp;</span>
    </label>

    <div className="navigation__background">&nbsp;</div>

    <nav className="navigation__nav">
     <ul className="navigation__list">
      {navItems.map((item) => (
       <li key={item.num} className="navigation__item">
        <Link href={item.link} className="navigation__link">
            <span>{item.num}</span>{item.label}
        </Link>
       </li>
      ))}
     </ul>
    </nav>
   </div>
  );
}
