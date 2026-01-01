import React from 'react'

const Footer = () => {
    return (
        <div className='h-screen w-full relative p-10 flex text-white bg-black'>
            <div className='w-[40%] h-full flex flex-col'>
                <h6>Contact</h6>
                <div className='text-[100px] font-bold leading-[100px]'>
                    <h6>Let's Build</h6>
                    <h6>The Future</h6>
                </div>
                <div className='min-h-[400px] flex items-start justify-end flex-col'>
                    <p className='text-[24px] leading-[30px] mb-[100px] w-[400px]' >Have a project in mind? We are currently accepting new clients for 2025. Let's create something that defies expectations.</p>

                    <div className='flex flex-col text-[24px]'>
                        <h6>hellow@team@agency</h6>
                        <h6>+41 5335 3534 65</h6>
                    </div>
                    <div className='flex mt-[30px] w-full items-center justify-start text-[22px] gap-2'>
                        <a href="#">Instagram</a>
                        <a href="#">Linkedin</a>
                        <a href="#">Twitter</a>
                        <a href="#">Behance</a>
                    </div>
                </div>
            </div>
            <div className='w-[60%] h-full flex flex-col items-center justify-center'>
                <div className='h-[100px] w-[70%] border-b flex items-center justify-start'>
                    <h3 className='text-[#ffffff6c] text-[30px]'>Name</h3>
                </div>
                <div className='h-[100px] w-[70%] border-b flex items-center justify-start'>
                    <h3 className='text-[#ffffff6c] text-[30px]'>Email</h3>
                </div>
                <div className='h-[100px] w-[70%] border-b flex items-center justify-start'>
                    <h3 className='text-[#ffffff6c] text-[30px]'>Project Details</h3>
                </div>
            </div>

            <div className=' absolute bottom-0 w-full left-0 px-20  border-t-2 h-[100px] text-white flex items-center justify-between'>
                <h6 className='w-fit'>@ 2024 Etera Agency. All right reserve.</h6>
                <h6 className='w-fit'>Privacy Policy</h6>
            </div>
        </div>
    )
}

export default Footer
