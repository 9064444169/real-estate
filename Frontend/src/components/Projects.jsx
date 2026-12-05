import React, { useEffect, useState } from 'react'
import { assets, projectsData } from '../assets/assets'

const Projects = () => {

    const [currentIndex, setCurrentIndex] = useState(0);
    const [cardsToShow, setCardsToShow] = useState(1);

    useEffect(()=>{
    const updateCardsToShow=()=>{
    if(window.innerWidth>=1024){
        setCardsToShow(projectsData.length)
    }else{
        setCardsToShow(1)
    }
}

    updateCardsToShow()

    window.addEventListener('resize',updateCardsToShow)
    return ()=> window.removeEventListener('resize',updateCardsToShow)
    },[])

    const nextProject=()=>{
        setCurrentIndex((prevIndex) => (prevIndex + 1) % projectsData.length);
    }

    const prevProject=()=>{
        setCurrentIndex((prevIndex) => prevIndex === 0 ? projectsData.length - 1 : prevIndex - 1);
    }

  return (
    <div className='container mx-auto py-4 pt-20 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden' id='Projects'>
        <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>Projects <span className=' text-blue-600 underline underline-offset-4 decoration-1 under font-light'>Completed</span></h1>
        <p className='text-gray-500 text-center mb-8 max-w-80 mx-auto'>Crafting Spaces, Building Legacies-Explore Our Portfolio</p>

        {/* sliders buttons */}
        <div className='flex justify-end items-center mb-8'>
            <button onClick={prevProject} className='bg-blue-200 rounded mr-2 p-3'>
                <img src={assets.left_arrow} alt='Previous' />
            </button>
            <button onClick={nextProject} className='bg-blue-200 rounded p-3'>
                <img src={assets.right_arrow} alt='Next' />
            </button>
        </div>

        {/* projects slider container */}
        <div className='overflow-hidden'>
            <div className='flex gap-8 transition-transform duration-500 ease-in-out' style={{ transform: `translateX(-${(currentIndex * 100) / cardsToShow}%)` }}>
            {projectsData.map((project, index) => (
                <div key={index} className='relative w-full sm:w-1/4 shrink-0'>
                    <img src={project.image} alt={project.title} className='w-full h-auto mb-14 rounded' />
                    <div className='absolute left-0 right-0 bottom-5 flex justify-center'>
                        <div className='inline-block bg-white w-3/4 px-4 py-2 shadow-md rounded'>
                            <h2 className='text-lg font-semibold text-gray-600'>{project.title}</h2>
                            <p className='text-gray-600 text-[12px]'>{project.price} <span className='text-blue-500'>|</span> {project.location}</p>
                        </div>
                    </div>
                </div>
            ))}
            </div>
        </div>
    </div>
  )
}

export default Projects