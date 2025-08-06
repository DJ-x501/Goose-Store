import React from 'react'
import HeroSection from '../components/HeroSection';
import Products from '../components/Products';
import Feature from '../components/Feature';
import Service from '../components/Service';

const Home = () => {
  return (
    <div>
      <HeroSection/>
      <Products/>
      <Feature/>
      <Service/>
    </div>
  )
}

export default Home;