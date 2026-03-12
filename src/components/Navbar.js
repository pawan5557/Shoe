import React from 'react';

import '../App.css';
export default function Navbar() {
  return (
    <div>
      <nav>
        <div className='navbar'>
            <img className='nlogo' src="\images\nikelogo.png" height="42.45" width="76" alt="nike logo"></img>
        </div>
        <ul className='navbar'>
            <li className="nav1" href="#">Menu</li>
            <li className="nav2" href="#">About us</li>
            <li className="nav3" href="#">Contact us</li>
        </ul>

        <button>login</button>
      </nav>
    </div>
  )
}
