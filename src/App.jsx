import React, { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import AOS from 'aos';
import 'aos/dist/aos.css';
import Features from './components/Features';


const App = () => {
  useEffect(()=>{
    AOS.init({
      duration:1500,
      once:true,
      
    })
  })
  return (
    <main className=''>
      {/* gradinet iamge */}
      <img
      className='  absolute top-0  right-0 opacity-60 -z-10 '
      src="/gradient.png" alt="gradient"
      />
      {/* blue effect */}
      <div className=' h-0 w-[40rem] absolute top-[20%] right-[-5%] shadow-[0_0_900px_30px_#e99b63] -rotate-[30deg] '>
      </div>
      <Header />
      <Hero />
      <Features />
    </main>
  )
}

export default App