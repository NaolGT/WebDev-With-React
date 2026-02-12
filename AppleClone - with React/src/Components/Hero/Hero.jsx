import React from 'react'
import './Hero.css'
import heroImg from '../../assets/original-0959faa6b07ef107c8a59654b0ebff7e-removebg-preview.png'
import Title from '../Title/Title'

const Hero = (props) => {
  return (
    <div className='hero'>
       <img src={heroImg} alt="" />
        <Title title="Give something special." subtitle="Find what they've been waiting for all year."/>
        <button>Shop gifts</button>
    </div>
  )
}

export default Hero
