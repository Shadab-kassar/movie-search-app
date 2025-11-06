import React, { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router';

export default function Navbar(props) {

  const [bergurmenu, setburgermenu] = useState(true);
  const [searchclick, setSearchclick] = useState(true);
  const [title,setTitle] = useState("");
  let navigate = useNavigate();


  const handlesubmit=(e)=>{
      e.preventDefault(); 
      props.changeTitle(title);
      navigate("/", { replace: true });

  }

  return (
    <div className='border-b-2 shadow-lg bg-gradient-to-r from-yellow-400 to-green-400'>
      <div className='w-[90%] xl:w-[85%] mx-auto'>
        <div  className=' flex justify-between w-[100%] '>
          <div className='flex gap-3 w-[80%]'>
            <div onClick={()=>{setburgermenu(!bergurmenu);setSearchclick(false)}} className='w-[12%] sm:w-[10%] lg:hidden w-15 flex flex-col justify-around h-10 my-2'>
              <span className='w-full h-2 border border-black bg-black'></span>
              <span className='w-full h-2 border border-black bg-black'></span>
              <span className='w-full h-2 border border-black bg-black'></span>
            </div>
            <div className='font-bold lg:border-e my-2 pe-7 mx-auto lg:mx-0'>
                <h1 className='text-[1.4rem] md:text-[2rem]'>Mkv Cinemas</h1>
            </div>
            <div className={`${bergurmenu?"hidden":""} absolute z-20 left-0 w-full lg:w-[70%] top-[7%] md:top-[9%] flex flex-col lg:static lg:flex flex-col lg:flex-row lg:ps-5 text-[1rem] items-center gap-3 [&>*]:hover:text-pink-600 font-bold [&>*]:tracking-[-0.05rem] bg-gradient-to-r from-yellow-400 to-green-400 py-3 lg:py-0`}>
                <span onClick={()=>{props.changeTitle("2025")}} >Home</span>
                <span onClick={()=>{props.changeTitle("forum")}} >Forum</span>
                <span onClick={()=>{props.changeTitle("bollywood")}}>Bollywood</span>
                <span onClick={()=>{props.changeTitle("hollywood")}}>Hollywood</span>
                <span onClick={()=>{props.changeTitle("category")}}>Category</span>
                <span onClick={()=>{props.changeTitle("genre")}}>Genre</span>
                <span>How to Download</span>
            </div>
          </div>

          <div className='flex items-center w-[22%] justify-end'>
            <div className='h-10 rounded-md lg:bg-white px-2 flex w-[90%] items-center justify-end '>
              <form className='flex items-center' onSubmit={handlesubmit}>
                <input onChange={(e)=>{setTitle(e.target.value)}} className='hidden w-[100%] lg:block px-2 h-9 focus:outline-none' type='text' placeholder='Search..' ></input>
                <Link to='/'><i onClick={()=>{props.changeTitle(title)}} className="hidden lg:block fi fi-rr-search"></i></Link>
                <i type="submit" onClick={()=>{setSearchclick(!searchclick)}} className="lg:hidden fi fi-rr-search"></i>
              </form>
            </div>
          </div>
        </div>
      </div>
      {
        searchclick?
      <div className='lg:hidden w-full flex items-center'>
        <div className='flex w-[90%] mx-auto justify-between items-center'>
          <form onSubmit={handlesubmit}>
            <input onChange={(e)=>{setTitle(e.target.value)}} type='text' className='border h-8 rounded-md my-2 w-[75%] bg-white md:w-[80%] px-4 focus:outline-none' placeholder='Search..' ></input>
            <button type='submit' className='w-18 h-10 md:w-[10%] border rounded-md bg-black text-white' >Search</button>
          </form>
        </div>
      </div>:""
      }
    </div>
  )
}
