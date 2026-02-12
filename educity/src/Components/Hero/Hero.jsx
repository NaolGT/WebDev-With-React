import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/dark-arrow.png'

const Hero = () => {
  return (
    <div className='hero container'>
      <div className="hero-text">
        <h1>We Ensure Better Education for a Better World  Educity</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptate officiis, expedita unde et, dolorem facilis quos architecto quis veritatis aspernatur, id magni voluptas delectus nam laboriosam repellat nostrum commodi reprehenderit.</p>
        <button className='btn'>Explore More <img src={dark_arrow} className='dark_arrow' alt="" /></button>
      </div>
    </div>
  )
}

export default Hero
