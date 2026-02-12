import React from 'react'
import './Sec2.css'
import Title from '../Title/Title'
import iphone from '../../assets/apple-iPhone-17-Pro-beastgrip-lenses-filmmaking-cages-and-rigs_80daaf51-69aa-4c35-89a0-7539cbabe25b-removebg-preview.png'

const Sec2 = () => {
  return (
    <div className='sections sec2'>
      <Title title="iPhone 17 Pro." subtitle="All out Pro."/>
      <div>
      <button>Learn more</button>
      <button className='btn-black'>Buy</button>
      </div>
      <img src={iphone} alt="" />
    </div>
  )
}

export default Sec2
