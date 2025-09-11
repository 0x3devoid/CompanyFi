'use client'
import React, { useState } from 'react'
import Image from 'next/image'

const Works = () => {

  const [selectedRole, setSelectedRole] = useState<'Founder' | 'CEO' | 'RAIDER' | null>('Founder');

  const handleRoleClick = (role: 'Founder' | 'CEO' | 'RAIDER') => {
    setSelectedRole(role === selectedRole ? null : role);
  };

  const roles = ['Founder', 'CEO', 'RAIDER'];


  return (
    <div className='bg-[#090909] p-2 '>

      <div className='mt-10 text-center lg:w-[700px] m-auto'>
        <h2 className='text-white text-2xl font-bold  p-4'>How It Works</h2>
        <p>
          Get to know how CompanyFi operates.
        </p>


        <div className=' rounded-2xl mt-6 bg-[#181818] mb-10 flex justify-between'>

          <div className='flex justify-between gap-2 rounded-xl bg-gradient-to-r from-[#FF6600] to-[#A202FF]'>

            {selectedRole === 'Founder' && (
              <>
                <Image src="/images/man1.png" alt="works1" width={250} height={200} className='hidden lg:flex p-4' />

                <div className='text-start p-4'>
                  <h3 className='text-white font-extrabold text-lg'>Founder</h3>
                  <b className='mt-2 text-[10px] font-sans'>
                    Founders can establish a company on the Onchain
                    by providing a company name, image, description,
                    and more, all for a small fee. They will receive
                    a CEO Key (NFT) and can list their company shares in the IPO.
                    Founders earn a lifetime commission on every trade involving their
                    company and have the option to sell or trade it. Additionally, they
                    can own multiple companies on the Onchain.

                  </b>
                  <br />
                  <b className='mt-2 text-[10px] font-sans'>
                    Like all users, Founders can also engage in various activities on the
                    platform, including buying, selling, swapping, staking, trading, and
                    much more.

                  </b>
                </div>
              </>
            )}
            {selectedRole === 'CEO' && (
              <>
                <Image src="/images/man2.png" alt="works1" width={250} height={200} className='hidden lg:flex p-4' />

                <div className='text-start p-4'>
                  <h3 className='text-white font-extrabold text-lg'>CEO</h3>
                  <b className='mt-2 text-[10px] font-sans'>
                    CEOs can manage their company on the Onchain by setting up a unique company name, logo, and description for a nominal fee. They receive a CEO Key (NFT) and can offer shares during the IPO. CEOs earn a lifetime commission on every trade involving their company and have the flexibility to sell or trade their shares. Moreover, they can oversee multiple companies on the Onchain.


                  </b>
                  <br />
                  <b className='mt-2 text-[10px] font-sans'>
                    In addition to their managerial duties, CEOs can participate in various platform activities, such as buying, selling, swapping, staking, and trading.

                  </b>
                </div>
              </>
            )}
            {selectedRole === 'RAIDER' && (
              <>
                <Image src="/images/man3.png" alt="works1" width={250} height={200} className='hidden lg:flex p-4' />

                <div className='text-start p-4'>
                  <h3 className='text-white font-extrabold text-lg'>RAIDER</h3>
                  <b className='mt-2 text-[10px] font-sans'>
                    CEOs can manage their company on the Onchain by setting up a unique company name, logo, and description for a nominal fee. They receive a CEO Key (NFT) and can offer shares during the IPO. CEOs earn a lifetime commission on every trade involving their company and have the flexibility to sell or trade their shares. Moreover, they can oversee multiple companies on the Onchain.


                  </b>
                  <br />
                  <b className='mt-2 text-[10px] font-sans'>
                    In addition to their managerial duties, CEOs can participate in various platform activities, such as buying, selling, swapping, staking, and trading.


                  </b>
                </div>
              </>
            )}
          </div>

          {roles
            .filter((role) => role !== selectedRole)
            .map((role, index) => (
              <div
                key={index}
                className="cursor-pointer border-r border-gray-600 p-2 lg:p-4 rounded-2xl"
                onClick={() => handleRoleClick(role as 'Founder' | 'CEO' | 'RAIDER')}
              >
                <h1 className="writingvertical font-extrabold lg:text-4xl text-2xl">
                  {role}
                </h1>
              </div>
            ))}







        </div>
      </div>



    </div>
  )
}

export default Works
