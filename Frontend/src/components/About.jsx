import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
        <div className='flex flex-col items-center justify-center container mx-auto py-14 px-6 md:px-20 lg:px-32 w-full overflow-hidden' id='About'>
            <h1 className='text-2xl sm:text-4xl font-bold mb-2'>About <span className='underline underline-offset-4 decoration-1 text-blue-500 font-light'>Our Brand</span></h1>
            <p className='text-gray-500 max-w-80 text-center mb-8'>Passionate About Properties, Dedicated to your Vision</p>

            <div className='flex flex-col md:flex-row items-center md:items-start md:gap-20'>
            <img src={assets.brand_img} alt='About Us' className='w-full sm:w-1/2 max-w-lg rounded-lg' />
            <div className='flex flex-col items-center md:items-start mt-10 text-gray-600'>
            <div className='grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28'>
                <div>
                    <p className='text-4xl font-medium text-gray-800'>07+</p>
                    <p>Years of Experience</p>
                </div>
                <div>
                    <p className='text-4xl font-medium text-gray-800'>10+</p>
                    <p>Projects Completed</p>
                </div>
                <div>
                    <p className='text-4xl font-medium text-gray-800'>30+</p>
                    <p>Happy Clients</p>
                </div>
                <div>
                    <p className='text-4xl font-medium text-gray-800'>03+</p>
                    <p>Ongoing projects</p>
                </div>
            </div>
            <p className='text-gray-500 mt-8'>
                We are a team of dedicated professionals with a passion for creating exceptional properties that exceed expectations.
                FindHome is a full-service real estate brokerage dedicated to helping Darjeeling District residents buy, sell, and invest with confidence. Backed by local market insights and a passion for architecture and community, we turn complex property transactions into smooth, rewarding experiences.
            </p>
            <button className='bg-blue-600 text-white px-8 py-2 rounded mt-7 hover:bg-gray-600'>Learn more</button>
            </div>
            </div>
        </div>
  )
}

export default About