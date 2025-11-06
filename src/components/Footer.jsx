import React, { useEffect } from 'react'

export default function Footer() {

  return (
    <div className='py-8 bg-[#0F0F0F] text-white'>
      <div className='w-[80%] flex flex-col lg:flex-row mx-auto '>
        <div className='w-[50%] lg:w-[20%]  [&>*]:my-2'>
            <h1 className='font-bold'>Company</h1>
            <h1>About Us</h1>
            <h1>Terms and Conditions</h1>
            <h1>Privacy Policy</h1>
            <h1>Disclaimer</h1>
            <h1>DMCA Policy</h1>
            <h1>Contact</h1>
        </div>

        <div className='w-[100%] lg:w-[80%] lg:ms-18 flex flex-col justify-between'>
            <div>
                <h1>mkvCinemas.Com © 2024</h1>
                <h1>Disclaimer: This site does not store any files on its server. All contents are provided by non-affiliated third parties.</h1>
            </div>
            

            <div className='flex justify-evenly overflow-hidden flex-wrap [&>*]:my-2 [&>*]:hover:text-[#E03AC3]'>
                <button className='px-3 rounded-lg py-1 border'>mkvCinemas</button>
                <button className='px-3 rounded-lg py-1 border'>mkv cinemas</button>
                <button className='px-3 rounded-lg py-1 border'>mkvcinema</button>
                <button className='px-3 rounded-lg py-1 border'>mkv cinema</button>
                <button className='px-3 rounded-lg py-1 border'>watch online movies</button>
                <button className='px-3 rounded-lg py-1 border'>mkvcinemas.icu</button>
            </div>
        </div>





      </div>
    </div>
  )
}
