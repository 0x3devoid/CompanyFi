import React from 'react'
import Image from 'next/image'
const Features = () => {
    return (
        <div className='bg-[#0F120D]'>

            <div className='p-2'>
                <h2 className='mt-10 font-extrabold text-center'>CompanyFi Features</h2>


                <div className='mt-10 p-5 lg:w-[1200px] m-auto'>

                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'>

                        <div className='bg-[#5254551F] p-4 rounded-xl'>

                            <h3 className=' font-extrabold mt-2'>Company Incorporation</h3>
                            <p className='mt-5'>
                                The Spark, A features that allows user to create companies and become CEO, Receive CEO Key (NFT) and list thier company shares on the IPO
                            </p>

                            <div className='flex justify-end mt-5'>
                                <Image src="/images/ft1.png" width={150} height={100} alt='.' />

                            </div>
                        </div>

                        <div className='bg-[#5254551F] p-5 rounded-xl lg:col-span-2'>

                            <h3 className=' text-[32px] font-bold lg:mt-[100px] text-center lg:w-[50%] w-[70%] m-auto'>
                                The CEO REVOLUTION, GOVERNACE IS HERE.
                            </h3>

                        </div>

                        <div className='bg-[#5254551F] p-4 rounded-xl'>

                            <h3 className=' font-extrabold mt-2'>IPO TRADING</h3>
                            <p className='mt-5'>
                                Buy and Sell new company Share Tokens on a predictable bonding curve called IPO to be an early investor.
                            </p>

                            <div className='flex justify-end mt-5'>
                                <Image src="/images/ft2.png" width={150} height={100} alt='.' />

                            </div>
                        </div>

                    </div>


                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5'>
                        <div className='bg-[#5254551F] p-4 rounded-xl'>

                            <h3 className=' font-extrabold mt-2'>IPO Target Milestone</h3>
                            <div className='flex justify-between gap-2 mt-5'>
                                <p className='mt-5'>
                                    The IPO Target Milestone feature allows users to set a specific valuation target for their token, which, when reached, triggers an automatic listing on a decentralized exchange (DEX).
                                </p>

                                <div className='mt-5'>
                                    <Image src="/images/ft3.png" width={1000} height={100} alt='.' />

                                </div>
                            </div>
                        </div>


             
                        <div className='bg-[#5254551F] p-4 rounded-xl'>

                            <h3 className=' font-extrabold mt-2'>Automated Liquidity Pool Creation</h3>
                            <div className='flex justify-between gap-2 mt-5'>
                                <p className='mt-5'>
                                    When the IPO Target is reached, the protocol automatically allocates a portion of the bonding curve liquidity to create a liquidity pool on a designated decentralized exchange (DEX). This automated process enhances market stability by reducing volatility and provides a seamless trading experience for users, making it easier to buy and sell the token.
                                </p>

                                <div className=' mt-5'>
                                    <Image src="/images/ft4.png" width={2000} height={100} alt='.' />

                                </div>
                            </div>
                        </div>
                    </div>
                    

                    

                </div>
            </div>
        </div>
    )
}

export default Features
