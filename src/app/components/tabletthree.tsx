import React from 'react'


const TabletThree = () => {
    return (
        <div className='tabletthree_bg font-mono'>

            <div className='p-5 pb-10 text-center lg:w-[1000px]  m-auto'>
                <h2 className='mt-5 '>Built for everyone</h2>


                <div className='bg-[#1A1A1A] rounded-xl mt-10 p-5 grid lg:grid-cols-3 sm:grid-cols-2 gap-5 items-center'>

                    <div className='text-start man_one_bg'>
                        <div className='mt-[240px]'>
                            <h2 className='font-extrabold'>Founder</h2>
                            <p className='font-sans mt-2'>
                                Turn any idea into a company in seconds.
                                Earn perpetual royalties as your creation grows.
                            </p>
                        </div>
                    </div>
                    <div className='text-start man_two_bg'>
                        <div className='mt-[240px]'>
                            <h2 className='font-extrabold'>CEO</h2>
                            <p className='font-sans mt-2'>
                                Seize control, build your treasury, and defend your empire from raiders.
                            </p>
                        </div>
                    </div>

                    <div className='text-start man_three_bg'>
                        <div className='mt-[220px]'>
                            <h2 className='font-extrabold'>Raider</h2>
                            <p className='font-sans mt-2'>
                                Hunt valuable companies with weak defenses. Execute hostile takeovers and claim the CEO throne in a single devastating transaction.

                            </p>
                        </div>
                    </div>
                </div>


            </div>

        </div>
    )
}

export default TabletThree
