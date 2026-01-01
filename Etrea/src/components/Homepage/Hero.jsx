import React from 'react'
import { motion } from "motion/react"

const Hero = () => {


    return (<>
        <section className='relative h-screen flex items-center justify-center flex-col w-full bg-[black] text-white'>
            <img className='max-h-[350px] max-w-[400px] opacity-[60%] object-center absolute top-[20vh] left-[20vw]' src="https://i.pinimg.com/736x/1f/09/68/1f0968f1117da6ec10f727505787e949.jpg" alt="" />
            <img className='max-h-[350px] max-w-[400px] opacity-[50%] object-center absolute top-[50vh] left-[40vw]' src="https://i.pinimg.com/1200x/66/b1/90/66b1900c9cfd14b94b3d8e8844f67a30.jpg" alt="" />
            <img className='max-h-[350px] max-w-[400px] opacity-[60%] object-center absolute bottom-[30vh] right-[10vw]' src="https://i.pinimg.com/736x/dd/1d/e6/dd1de6d91467f98928ede3a7798dbb23.jpg" alt="" />
            <div className=' flex items-center justify-center gap-2 text-[20px] relative '>



                <div className='w-[100px] h-[2px] bg-[white]'></div>
                <h1 className='text-[red]'>Motion-led Agency</h1>
                <div className='w-[100px] h-[2px] bg-[white]'></div>
            </div>
            <div className='z-[1] flex flex-col items-center justify-center leading-[170px] mix-blend-difference'>
                <motion.h5 className='h-fit text-[150px]'>WE BUILD</motion.h5>
                <h4 className='h-fit text-[300px] font-bold'>CULTURE</h4>
            </div>
            <div className='absolute bottom-0 left-0 w-full h-[20px] flex items-center justify-between p-20'>
                <div className='flex gap-2 items-center justify-center'>
                    <span className='block h-[5px] w-[5px] bg-[lightgreen] rounded-full'></span>
                    <h6>AVAILABLE FOR PRODUCTS</h6>
                </div>
                <div>
                    Scroll Down 👇
                </div>
            </div>


        </section>
        <section className='relative overflow-hidden h-screen w-full flex items-center justify-center bg-white'>
            <motion.div initial={{ y: 0 }} transition={{ duration: 5 }} whileInView={{ y: 50 }} className='absolute  top-0 w-full flex text-[90px] font-bold items-center justify-center h-[200px] gap-10 bg-[#eee8e8] py-10'>
                <h6 className='w-fit flex items-center justify-center gap-5'> <span className='block h-[50px] w-[50px] bg-[black] rounded-full'></span> MOTION</h6>
                <h6 className='w-fit flex items-center justify-center gap-5'> <span className='block h-[50px] w-[50px] bg-[black] rounded-full'></span>  STRATEGY</h6>
                <h6 className='w-fit flex items-center justify-center gap-5'> <span className='block h-[50px] w-[50px] bg-[black] rounded-full'></span>  BRANDING</h6>

                <h6 className='w-fit flex items-center justify-center gap-5'> <span className='block h-[50px] w-[50px] bg-[black] rounded-full'></span> MOTION</h6>
                <h6 className='w-fit flex items-center justify-center gap-5'> <span className='block h-[50px] w-[50px] bg-[black] rounded-full'></span>  STRATEGY</h6>
                <h6 className='w-fit flex items-center justify-center gap-5'> <span className='block h-[50px] w-[50px] bg-[black] rounded-full'></span>  BRANDING</h6>

            </motion.div>

            <div className='max-w-[1500px] min-w-[1500px] mx-auto h-[40vh]  flex items-center justify-center gap-5'>
                <div className='h-full w-full text-[clamp(2rem,10vw,200px)] font-bold leading-[200px] border-r-2 items-center justify-center flex flex-col'>
                    <h1 className='mr-[100px] text-right'>Beyond</h1>
                    <h2 className='ml-[100px] text-left'>Logic</h2>
                </div>
                <div className='h-full w-full pl-2 flex-col items-center  justify-center'>
                    <div className='h-[60%] text-[24px] w-[500px] flex flex-col items-center justify-center'>
                        <p>We don't just build websites; we build worlds. ETREA combines data-driven strategy with cinematic storytelling to create digital experiences that feel alive.</p>
                    </div>
                    <div className='h-[40%] w-full flex items-center justify-start gap-5'>
                        <button>👇</button>
                        Our philosophy
                    </div>
                </div>
            </div>

        </section>
    </>
    )
}

export default Hero
