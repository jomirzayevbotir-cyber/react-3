import React from 'react'
import free from './assets/free.svg'

const Cards = () => {
    return (
        <>
            <div className='border rounded-xl p-8 flex flex-col items-center'>
                <img src={free} alt="plan" className='w-[120px]' />

                <h3 className='mt-6 font-semibold text-lg'>Free Plan</h3>

                <ul className='mt-6 space-y-3 text-gray-600 text-sm'>
                    <li>✔ Unlimited Bandwidth</li>
                    <li>✔ Encrypted Connection</li>
                    <li>✔ No Traffic Logs</li>
                    <li>✔ Works on All Devices</li>
                </ul>

                <h4 className='mt-8 text-xl font-bold'>Free</h4>

                <button className='mt-4 border border-red-500 text-red-500 px-6 py-2 rounded-full hover:bg-red-500 hover:text-white transition'>
                    Select
                </button>
            </div>

        </>
    )
}

export default Cards