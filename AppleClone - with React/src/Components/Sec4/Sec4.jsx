import React from 'react'
import './Sec4.css'
import Title from '../Title/Title'
import airpod from '../../assets/hero_endframe__calpooy4ucr6_large-removebg-preview.png'
import ipad from '../../assets/Apple-iPad-Air-hero-250304-4-removebg-preview.png'

const Sec4 = () => {
  return (
    <div className='sections Sec4'>
      <div className='sections Sec4-1'>
        <Title title="AirPods Pro3." subtitle="The world's best in-ear."/>
        <div>
            <button>Learn more</button>
            <button className='btn-black'>Buy</button>
        </div>
        <img src={airpod} alt="" />
      </div>
      <div className='sections Sec4-2'>
        <Title title="iPad air." subtitle="Now supercharged by the M3 chip."/>
        <div>
            <button>Learn more</button>
            <button className='btn-black'>Buy</button>
        </div>
        <img src={ipad} alt="" />
      </div>
    </div>
  )
}

export default Sec4
