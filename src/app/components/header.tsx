import React from 'react'
import Image from 'next/image'

const Header = () => {
    return (
        <div className='header__bg font-mono'>

            <nav className='p-4 flex justify-between items-center'>
                <div className='flex gap-2 items-center text-white'>
                    <Image src="/images/logo.png" alt="Company Logo" width={20} height={20} />
                    <b className='ml-5'>CompanyFi</b>

                    <a href='#' className='text-sm ml-5'>Learn</a>


                </div>

                <div className='hidden sm:flex gap-1 items-center'>
                    <a href='#' >
                        <Image src="/images/x.png" alt="Company Logo" width={30} height={20} />
                    </a>
                    <a href='#'>
                        <Image src="/images/tg.png" alt="Company Logo" width={30} height={20} />

                    </a>
                    <a href='#'>
                        <Image src="/images/discord.png" alt="Company Logo" width={30} height={20} />

                    </a>
                    <a href='#' >
                        <Image src="/images/git.png" alt="Company Logo" width={30} height={20} />

                    </a>


                    <button className='bg-[#EA5E00] text-[#fff] px-4 py-2 rounded-full ml-10 text-xs lg:text-sm cursor-pointer font-bold'>Launch App</button>
                </div>
            </nav>


            <div className='mt-[50px] text-center px-4 lg:px-0 lg:w-[550px] w-[400px] sm:w-[450px] m-auto pb-[100px]'>

                <h1 className='text-3xl lg:text-5xl font-[900] text-white leading-tight'>
                    CompanyFi Trading is now live!
                </h1>

                <p className='mt-5 font-sans'>
                    Step into a realm where you can buy and own your assets, trade, earn, and stake. Become the CEO, launch companies, and compete for dominance in the most cutthroat game of Web3.
                </p>

                <button className='bg-[#EA5E00] mt-10 text-[#fff] px-8 py-2 rounded-full ml-10 text-xs lg:text-sm cursor-pointer font-bold'>Launch App</button>



            </div>

        </div>
    )
}

export default Header
