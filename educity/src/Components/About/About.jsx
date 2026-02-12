import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'


const About = () => {
  return (
    <div className='about'>
      <div className='about-left'>
        <img src={about_img} alt="" className='about-img'/>
        <img src={play_icon} alt="" className='play-icon'/>
      </div>
      <div className='about-right'>
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Nurturing Tomorrow's Leaders Today</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias sequi aperiam nostrum quia tempora, iusto magnam sint tempore totam cupiditate excepturi accusamus quisquam placeat animi labore, fugiat ipsam recusandae dolore.</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias sequi aperiam nostrum quia tempora, iusto magnam sint tempore totam cupiditate excepturi accusamus quisquam placeat animi labore, fugiat ipsam recusandae dolore.</p>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias sequi aperiam nostrum quia tempora, iusto magnam sint tempore totam cupiditate excepturi accusamus quisquam placeat animi labore, fugiat ipsam recusandae dolore.</p>
    </div>
    </div>
  )
}

export default About
