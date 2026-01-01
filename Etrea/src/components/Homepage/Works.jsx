import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import React, { useEffect, useRef } from 'react'

const Works = () => {
    const parent = useRef(null)
    const Work1 = useRef(null)
    const Work2 = useRef(null)
    const Work3 = useRef(null)
    const Work4 = useRef(null)


    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger)

        var tl = gsap.timeline({
            scrollTrigger: {
                trigger: parent.current,
                pin: true,
                top: 0,
                start: "0 0%",
                end: "500% 20%",
                scrub: 1,
            }
        })
        tl.to(Work1.current, {
            opacity: 1,
            duration: 5,
        })
        tl.to(Work1.current, {
            opacity: 0,
            duration: 5,
        })


        tl.to(Work2.current, {
            duration: 5,
            opacity: 1,
        })
        tl.to(Work2.current, {
            duration: 5,
            opacity: 0,
        })

        tl.to(Work3.current, {
            duration: 5,
            opacity: 1,
        })

        tl.to(Work3.current, {
            duration: 5,
            opacity: 0,
        })

        tl.to(Work4.current, {
            duration: 5,
            opacity: 1,
        })
    })

    return (
        <section ref={parent} className='h-screen w-full flex items-center justify-center relative bg-[#ff2718]'>
            <div ref={Work4} className='absolute opacity-0 h-full w-full  top-0 left-0 flex items-center justify-center '>
                <img className='h-[700px] w-[400px] object-center object-cover' src="https://i.pinimg.com/736x/14/b5/eb/14b5eb60626baf371a3ce9846b6e54e1.jpg" alt="" />
                <h1 className='absolute mix-blend-difference text-[150px] text-white font-bold'>EXECUTION</h1>
            </div>
            <div ref={Work3} className='absolute opacity-0 z-[1] h-full w-full top-0 left-0 flex items-center justify-center '>
                <img className='h-[700px] w-[400px] object-center object-cover' src="https://i.pinimg.com/736x/7a/20/18/7a2018a027e0573bfd55621c5e531d60.jpg" alt="" />
                <h1 className='absolute mix-blend-difference text-[150px] text-white font-bold'>CREATION</h1>
            </div>
            <div ref={Work2} className='absolute opacity-0 h-full w-full  z-[2] top-0 left-0 flex items-center justify-center '>
                <img className='h-[700px] w-[400px] object-center object-cover' src="https://i.pinimg.com/736x/eb/f2/c9/ebf2c91df8e6a31d3dc3f4504f5ce7d4.jpg" alt="" />
                <h1 className='absolute mix-blend-difference text-[150px] text-white font-bold'>STRATEGY</h1>
            </div>
            <div ref={Work1} className='absolute h-full w-full z-[3] top-0 left-0 flex items-center justify-center '>
                <img className='h-[700px] w-[400px] object-center object-cover' src="https://i.pinimg.com/736x/31/a2/15/31a215134c208ea934512b95d8850320.jpg" alt="" />
                <h1 className='absolute mix-blend-difference text-[150px] text-white font-bold '>IMMERSION</h1>
            </div>

        </section>
    )
}

export default Works
