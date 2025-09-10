import React from 'react'
import Image from 'next/image'
const Info = () => {
    return (
        <div className='info_bg p-2 pb-10 lg:p-20 lg:pb-40 w-full'>

            <div className='mt-10 text-center'>

                <h2 className='font-medium'>Think Differently</h2>

                <h1 className='font-[900] text-3xl lg:text-5xl mt-2'>
                    BE COMPANYFI
                </h1>

                <p className='mt-10'>
                    Be Part Of Our Community
                </p>


                <div className='flex justify-center gap-4 mt-5'>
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
                </div>


            </div>

        </div>
    )
}

export default Info
