import React from 'react'

const Subscribe = () => {
  return (
    <div className='tablettwo_bg font-mono p-4 pb-4'>
      

      <div className='mt-10 w-[400px] m-auto'>
        <h2 className='text-start'>
            Join us in shaping the future of trading as it evolve into a reality
        </h2>

        <div className='border-2 border-gray-500 rounded-xl mt-5 flex justify-between items-center px-2'>
            <input type="text" placeholder='Your email' className='p-2 rounded-full text-sm text-white' required/>   
            <button className='bg-[#fff] text-[#EA5E00] text-sm  cursor-pointer font-bold px-4 py-1 rounded'>Subscribe</button>
        </div>


        <div className=' m-auto mt-10 text-center mb-5'>
            <h2 className='font-[900] text-3xl lg:text-5xl text-gray-500'>
                COMPANYFi
            </h2>
        </div>
      </div>
    </div>
  )
}

export default Subscribe
