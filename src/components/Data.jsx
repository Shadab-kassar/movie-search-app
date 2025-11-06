import React, { useEffect, useState } from 'react'
import Plot from './Plot';
import { Link } from 'react-router';
import Loading from '../assets/loading.gif'

export default function Data(props) {

  const [datas,setData] = useState([]);
  const [found,setFound] = useState(true);
  const [isLoading,setisLoading] = useState(true);

  
  const searchMovie=async(title)=>{
    let api_url = `http://www.omdbapi.com/?apikey=5b6ffb09`
    // console.log(title)
    let response = await fetch(`${api_url}&s=${title}`);
    setisLoading(true)
    let data = await response.json();
    setisLoading(true)
    if (data.Response === "False")
    {
      setTimeout(() => {
      setisLoading(false)
      }, 600);
      setFound(false)
      throw new Error(data.Error || "Movie Not Found");
      
    }
    else{
      setFound(true)
    }
    setData(data.Search);
    console.log(data.Search);

    setTimeout(() => {
      setisLoading(false)
    }, 600);
    
  }

  useEffect(()=>{
    searchMovie(props.title)
  },[props.title])

  if (isLoading) {
    return <div className='relative w-[100%] bg-gradient-to-r from-blue-800 to-red-400 flex items-center h-screen border bg-red ' ><img className='w-20 rounded-md text-yellow-500 mx-auto' src={Loading} /></div>;
  }

  return (
    <div className='bg-gradient-to-r from-blue-800 to-red-400 ...'>
      
      {
        found?
      <div className='w-[90%] xl:w-[85%] mx-auto pt-10 pb-5 grid  lg:grid-cols-6 sm:grid-cols-4 grid-cols-2 gap-x-4'>
        {
          datas.map((item, i)=>{
            return (<div key={i} className='group relative rounded-lg shadow-xl hover:border-7 border-pink-600 my-3'>
          <div className='h-[65%] lg:h-[70%]'>
            <div className='hidden group-hover:flex w-[100%] h-[65%] lg:h-[70%] absolute flex items-center justify-center group-hover:bg-black/[0.5]'><Link className='bg-pink-500 rounded-full overflow-hidden pt-1 px-1' to={`/about/${item.Title}`} ><i className="text-pink-500 bg-pink-500 text-white rounded-full font-bold fi fi-tr-play-circle text-5xl text-center pt-1"></i></Link></div>
            <img className='h-[100%] w-full rounded-t-lg' src={item.Poster?item.Poster:"https://images.pexels.com/photos/34115589/pexels-photo-34115589.jpeg"} ></img>
            <span className='hidden group-hover:block p-3 top-0 font-bold z-10 absolute text-green-500'>{item.Year}</span>
          </div>
          <div className='bg-black h-[35%] lg:h-[30%] flex flex-col p-3 rounded-b-lg text-white'>
            <span className='text-[12px] text-gray-50' >{item.Type}</span>
            <h1 className='text-blue-300 font-normal'>{ item.Title.length>=20?item.Title.slice(0,24):item.Title}</h1>
          </div>
        </div>)
          })
          
        }
      
      </div>
      :<div className='w-[80%] h-[50.3vh] text-center border border-transparent mx-auto'>
            <div className='rounded-lg bg-black w-[55%] md:w-[45%] mt-30 mx-auto text-center' >
              <h1 className='text-white font-bold md:py-8 text-[24px] md:text-[30px]' >Movie not Found</h1>
            </div>
          </div>
      }
    </div>
    
  )
}


