import React from 'react'
import Navbar from './componets/Navbar'
import logo from './assets/Logo.svg'
import odamImg from './assets/odam.svg'
import odamImg2 from './assets/odam2.svg'
import free from './assets/free.svg'
import GetStartedBtn from './componets/GetStartedBtn'

const App = () => {
  return (
    <div className='max-w-[90%] mx-auto mb-[50px]'>


      <div className='flex justify-between items-center pt-[45px] pb-[88px]'>
        <div>
          <img src={logo} alt="logo" />
        </div>

        <div>
          <ul className='flex gap-5 text-gray-600'>
            <li>About</li>
            <li>Features</li>
            <li>Pricing</li>
            <li>Testimonials</li>
            <li>Help</li>
          </ul>
        </div>

        <div>
          <Navbar />
        </div>
      </div>



      <div className='flex items-center justify-between'>


        <div className='max-w-[500px]'>
          <h1 className='text-[48px] font-bold leading-[60px] text-[#0B132A]'>
            Want anything to be easy with <span className='font-extrabold'>LaslesVPN.</span>
          </h1>

          <p className='text-gray-500 mt-5'>
            Provide a network for all your needs with ease and fun using LaslesVPN
            discover interesting features from us.
          </p>

          <button className='pt-[50px]'>
            <GetStartedBtn />
          </button>
        </div>



        <div>
          <img
            src={odamImg}
            alt="hero"
            className='w-[600px]'
          />
        </div>

      </div>

      <div className='flex items-center justify-between mt-[120px]'>


        <div>
          <img
            src={odamImg2}
            alt="features"
            className='w-[500px]'
          />
        </div>


        <div className='max-w-[500px]'>
          <h2 className='text-[36px] font-bold text-[#0B132A] leading-[50px]'>
            We Provide Many Features You Can Use
          </h2>

          <p className='text-gray-500 mt-4'>
            You can explore the features that we provide with fun and
            have their own functions each feature.
          </p>

          <ul className='mt-6 space-y-4 text-gray-600'>
            <li className='flex items-center gap-3'>
              <span className='text-green-500'>✔</span>
              Powerfull online protection.
            </li>

            <li className='flex items-center gap-3'>
              <span className='text-green-500'>✔</span>
              Internet without borders.
            </li>

            <li className='flex items-center gap-3'>
              <span className='text-green-500'>✔</span>
              Supercharged VPN
            </li>

            <li className='flex items-center gap-3'>
              <span className='text-green-500'>✔</span>
              No specific time limits.
            </li>
          </ul>
        </div>

      </div>




      <div className='mt-[120px] text-center'>

        <h2 className='text-[36px] font-bold text-[#0B132A]'>
          Choose Your Plan
        </h2>

        <p className='text-gray-500 mt-3'>
          Let's choose the package that is best for you and explore it happily and cheerfully.
        </p>

        <div className='grid grid-cols-3 gap-8 mt-12'>


          <div className='border rounded-xl p-8 flex flex-col items-center'>
            <img src={free} alt="plan" className='w-[120px]' />

            <h3 className='mt-6 font-semibold text-lg'>Free Plan</h3>

            <ul className='mt-6 space-y-3 text-gray-600 text-sm'>
              <li>   Unlimited Bandwidth</li>
              <li> Encrypted Connection</li>
              <li> No Traffic Logs</li>
              <li> Works on All Devices</li>
            </ul>

            <h4 className='mt-8 text-xl font-bold'>Free</h4>

            <button className='mt-4 border border-red-500 text-red-500 px-6 py-2 rounded-full hover:bg-red-500 hover:text-white transition'>
              Select
            </button>
          </div>



          <div className='border rounded-xl p-8 flex flex-col items-center'>
            <img src={free} alt="plan" className='w-[120px]' />

            <h3 className='mt-6 font-semibold text-lg'>Standard Plan</h3>

            <ul className='mt-6 space-y-3 text-gray-600 text-sm'>
              <li> Unlimited Bandwidth</li>
              <li> Encrypted Connection</li>
              <li> Yes Traffic Logs</li>
              <li> Works on All Devices</li>
              <li> Connect Anywhere</li>
            </ul>

            <h4 className='mt-8 text-xl font-bold'>$9 / mo</h4>

            <button className='mt-4 border border-red-500 text-red-500 px-6 py-2 rounded-full hover:bg-red-500 hover:text-white transition'>
              Select
            </button>
          </div>



          <div className='border rounded-xl p-8 flex flex-col items-center'>
            <img src={free} alt="plan" className='w-[120px]' />

            <h3 className='mt-6 font-semibold text-lg'>Premium Plan</h3>

            <ul className='mt-6 space-y-3 text-gray-600 text-sm'>
              <li> Unlimited Bandwidth</li>
              <li> Encrypted Connection</li>
              <li> Yes Traffic Logs</li>
              <li> Works on All Devices</li>
              <li> Connect Anywhere</li>
              <li> Get New Features</li>
            </ul>

            <h4 className='mt-8 text-xl font-bold'>$12 / mo</h4>

            <button className='mt-4 border border-red-500 text-red-500 px-6 py-2 rounded-full hover:bg-red-500 hover:text-white transition'>
              Select
            </button>
          </div>

        </div>
      </div>

    </div>
  )
}




export default App