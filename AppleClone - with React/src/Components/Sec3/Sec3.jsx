import React from 'react'
import './Sec3.css'
import Title from '../Title/Title'
import iair from '../../assets/iphone-air-thinness-removebg-preview.png'

const Sec3 = () => {
  return (
    <div className='sections sec3'>
      <Title title="iPhone Air." subtitle="The thinnest iPhone ever." />
      <div>
      <button>Learn more</button>
      <button className='btn-black'>Buy</button>
      </div>
      <img src={iair} alt="" />
    </div>
  )
}

export default Sec3
