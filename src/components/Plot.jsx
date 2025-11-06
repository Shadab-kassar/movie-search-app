import React, { useState } from 'react'
import { useEffect } from 'react';
import { useParams,Link } from 'react-router';
import Loading from '../assets/loading.gif'


export default function Plot(props) {

  const { title } = useParams();
  let [datas, setData] = useState([]);
  const [isLoading,setisLoading] = useState(true);
  

  const fetchPlot=async()=>{
  const response = await fetch(`http://www.omdbapi.com/?apikey=5b6ffb09&t=${title}&plot=full`);
  setisLoading(true)

  let data = await response.json();
  setisLoading(true)
  setData(data);
  console.log(data);

  setTimeout(() => {
      setisLoading(false)
    }, 600);
  }

  useEffect(()=>{
    fetchPlot()
  },[])

  if (isLoading) {
      return <div className='relative w-[100%] bg-gradient-to-r from-blue-800 to-red-400 flex items-center h-screen border bg-red ' ><img className='w-20 rounded-md text-yellow-500 mx-auto' src={Loading} /></div>;
    }

  return (
    <div className='bg-black'>
      <div className='w-[90%] md:[85%] lg:w-[75%] mx-auto py-5 bg-black text-white'>
        <div className='bg-[#333131]'>
            <div className='bg-black py-3'>
                <Link to="/" >Home / </Link>
                <a>Movies / </a>
                <a>{datas.Title} - { datas.Year} Movie AMZN WebRip 480p 720p 1080p 2160p</a>
            </div>
            <div className=''>
                <div className='flex flex-col md:flex-row mt-5 py-5'>
                    <div className='mb-4 md:mb-0 mx-3 h-52 w-50 lg:w-[12%]'>
                        <img className='w-full h-[100%] object-fill' src={datas.Poster}></img>
                    </div>

                    <div className=' w-[96%] lg:w-[84%]'>
                        <h1 className='mb-2 font-bold text-[12px] lg:text-[20px]'>{datas.Title} - {datas.Year} Movie AMZN WebRip 480p 720p 1080p 2160p</h1>
                        <div className='flex flex-col md:flex-row justify-between py-3'>
                            <div className='[&>*]:text-[12px] me-3'>
                                <div>
                                    <span className='font-bold'>Genre : </span><span className='text-[#E03AC3]'>{datas.Genre}</span>
                                </div>
                                <div>
                                    <span className='font-bold'>Director : </span><span className='text-[#E03AC3]'>{datas.Director}</span>
                                </div>
                                <div>
                                    <span className='font-bold'>Actors : </span><span className='text-[#E03AC3]'>{datas.Actors}</span>
                                </div>
                                <div>
                                    <span className='font-bold'>Country : </span><span className='text-[#E03AC3]'>India</span>
                                </div>
                            </div>
                            <div className='[&>*]:text-[12px] lg:me-15'>
                                <div>
                                    <span className='font-bold'>Post Updated : </span><span className='text-[#E03AC3]'>{datas.Released}</span>
                                </div>
                                <div>
                                    <span className='font-bold'>Duration : </span><span className='text-[#E03AC3]'>{ datas.Duration?datas.Duration:"..." }</span>
                                </div>
                                <div>
                                    <span className='font-bold'>Quality :</span><span className='text-[#E03AC3]'> WebRip</span>
                                </div>
                                <div>
                                    <span className='font-bold'>Release : </span><span className='text-[#E03AC3]'>2025</span>
                                </div>
                                <div>
                                    <span className='font-bold'>IMDb : </span><span className='text-[#E03AC3]'>N/A/10</span>
                                </div>
                                <div>
                                    <span className='font-bold'>Writer : </span><span className='text-[#E03AC3]'>{datas.Writer}</span>
                                </div>
                                <div>
                                    <span className='font-bold'>Review : </span><span className='text-[#E03AC3]'>N/A</span>
                                </div>
                            </div> 
                            
                        </div>
                        <h1 className='text-gray-400 font-normal text-[12px]'>After waking up from a coma, a grieving man sets out to uncover the truth about his missing girlfriend.</h1>


                        <div className='border-b w-[100%] my-10' >

                        </div>
                    </div>
                

                </div>   

            </div>

            <div className='text-center py-5'>
                <div className='w-[80%] mx-auto'>
                    <div>
                        <h1 className='font-bold md:text-[22px] lg:text-[32px]'>{datas.Title} - {datas.Year} Full Movie Download in 480p, 720p, 1080p & 2160p MKV:</h1>
                    </div>

                    <div className=' bg-[#FF6D00] rounded-lg w-50 md:w-70 text-center py-5 mx-auto my-5 mt-11'> 
                        <h1 className='text-[16px] md:text-[20px] font-bold mx-auto'>Stream Online Links:</h1>
                    </div>
                    <div className='border hover:bg-gray-400 border-yellow-100 rounded-2xl py-3 bg-[#7D3741]'>
                        <h1 className='font-bold'>Watch {datas.Title} hindi - mkvCinemas</h1>
                    </div>
                    <div className=' bg-[#FF6D00] rounded-lg w-50 md:w-70 text-center py-5 mx-auto my-5 mt-11'> 
                        <h1 className='text-[16px] md:text-[20px] font-bold mx-auto'>G-Drive [GDToT] Links:</h1>
                    </div>
                    <div className='border border-yellow-100 hover:bg-gray-400 rounded-2xl py-3 bg-[#7D3741] mt-5 my-8'>
                        <h1 className='font-bold'>Watch {datas.Title} hindi - mkvCinemas - 480p 732MB</h1>
                    </div>
                    <div className='border border-yellow-100 hover:bg-gray-400 rounded-2xl py-3 bg-[#7D3741] my-8'>
                        <h1 className='font-bold'>Watch {datas.Title} hindi - mkvCinemas - 720p 1.3GB</h1>
                    </div>
                    <div className='border border-yellow-100 hover:bg-gray-400 rounded-2xl py-3 bg-[#7D3741] my-8'>
                        <h1 className='font-bold'>Watch {datas.Title} hindi - mkvCinemas - 1080p 1.9GB</h1>
                    </div>
                    <div className='border border-yellow-100 hover:bg-gray-400 rounded-2xl py-3 bg-[#7D3741] my-8'>
                        <h1 className='font-bold'>Watch {datas.Title} hindi - mkvCinemas 10bit - 1080p 2.5Gb</h1>
                    </div>
                    <div className='border border-yellow-100 hover:bg-gray-400 rounded-2xl py-3 bg-[#7D3741] my-8'>
                        <h1 className='font-bold'>Watch {datas.Title} hindi - mkvCinemas - 2160p - 4.5GB</h1>
                    </div>

                    <div className='mx-auto'>
                        <h1 className='text-[32px] text-[#FF6650]'>[ How To Download ]</h1>
                    </div>
                </div>
            </div>

        </div>

        <div className='bg-[#333131] my-5 p-5 '>
            <h1 className='text-[25px] font-bold'>Comments</h1>

            <h1><span>Your email address will not be published. Required fields are marked</span><span className='text-red-700 mx-1 text-[22px]'>*</span></h1>

            <h1><span>Comments</span><span className='text-red-700 mx-1 text-[22px]'>*</span></h1>

            <textarea className='bg-black p-3 rounded-sm w-[100%] h-40 focus:outline-none'></textarea>

            <h1><span>Name</span><span className='text-red-700 mx-1 text-[22px]'>*</span></h1>
            <input type='text' className='px-3 focus:outline-none h-9 w-[100%] bg-black rounded-sm'></input>

            <h1><span>Email</span><span className='text-red-700 mx-1 text-[22px]'>*</span></h1>
            <input type='text' className='px-3 focus:outline-none h-9 w-[100%] bg-black rounded-sm'></input>

            <button className='bg-[#E03AC3] rounded-sm px-4 py-3 my-3 hover:bg-[#E03AC3]/[0.5]'>Post Comment</button>      
        </div>

      </div>
    </div>
  )
}
