import React, { useState } from 'react'
import './NavBar.css'
import logo from '../../assets/react.svg'
import search from '../../assets/1000_F_539243712_dbSIe2DCB2Jnd04CFuKWUh6vexq7DbLW-removebg-preview.png'
import bag from '../../assets/images-removebg-preview.png'
import alogo from '../../assets/Apple-Logo.png'

const NavBar = () => {

  const [cart, setCart] = useState(0);

  const inc = ()=>{
    setCart(cart+1);
  }

  return (
    <div className='nav-bar'>
      <div className='logos'>
      <img src={logo} alt="" className='logo' />
      <img src={alogo} alt="" className='alogo' />
      </div>
      <ul class="drop">
            <li><a href="">Store</a></li>
            <li><a href="">Mac</a></li>
            <li><a href="">iPad</a></li>
            <li><a href="">iPhone</a></li>
            <li><a href="">Watch</a></li>
            <li><a href="">Vision</a></li>
            <li><a href="">AirPods</a></li>
            <li><a href="">TV & Home</a></li>
            <li><a href="">Entertainment</a></li>
            <li><a href="">Accessories</a></li>
            <li><a href="">Support</a></li>
        </ul>
      <div className='buttons'>
            <img src={search} alt="" />
            <img src={bag} alt="" />
            <p className='cart'>{cart}</p>
      </div>
    </div>
  )
}

export default NavBar
