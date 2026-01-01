import React from 'react'

const Navbar = () => {
    return (
        <nav className='z-[1] p-10  text-white fixed top-0 left-0 h-[50px] w-full flex items-center justify-between'>
            <div className='flex items-center justify-center gap-2'>
                <span className='block h-[5px] w-[5px] rounded-full bg-[white]'></span>
                <h6 className='text-[30px]'>ETERA</h6>
            </div>
            <div>
                <span>
                    Menu
                </span>
            </div>

        </nav>
    )
}

export default Navbar
