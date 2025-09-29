import React from 'react'
import { words } from '../constants/index.js'
import Button from '../Components/Button.jsx'
import HeroExperience from '../Components/Heromodals/HeroExperience.jsx'
function Hero() {
  // const word=[
  //   {text:'Ideas',imgPath:'src/assets/public/images/ideas.svg'},
  //   {text:'Concepts',imgPath:'src/assets/public/images/concepts.svg'},
  // ]
  return (
    <section id='hero' className='relative overflow-hidden'>
        <div className='absolute top-0 left-0 z-10'>
            <img src='src/assets/public/images/bg.png' alt='Background' />
        </div>
        <div className='hero-layout'>
        {/*LEFT: Hero Content */}
        <header className='flex flex-col justify-center md:w-full w-screen md:px-20 px-5'>
            <div className='flex flex-col gap-7'>
                <div className='hero-text'>
                    <h1>
                      Shaping
                      <span className='slide'>
                        <span className='wrapper'>
                          {words.map((word, index) => (
                            <span key={`${word.text}-${index}`} className='flex items-center md:gap-3 gap-1 pb-2'>

                          <img 
                          src={word.imgPath}
                          alt={word.text}
                          className='xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-white-50' />
                          <span>{word.text}</span>
                        </span>
                          ))}
                      </span>
</span>               
                      
                    </h1>
                    <h1>into Real Project</h1>
                    <h1>that Deliver Results</h1>
                </div>
                <p className='text-white-50 md:text-xl relative z-10 pointer-events-none'>
                        Hi I'm Subash, a passionate Full Stack Developer
                        dedicated to transforming
                      </p>
                      <Button
                      className="md:w-80 md:h-16 w-60 h-12"
                      id="button"
                      text="See my work"/>
                </div>
        </header>
        {/*RIGHT: 3D Model */}
        <figure>
          <div className='hero-3d-layout border-red-200 '>
            <HeroExperience/>
          </div>
        
         </figure>
        </div>
    </section>
  )
}

export default Hero