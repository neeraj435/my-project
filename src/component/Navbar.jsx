import React from 'react'
import { NavLink } from 'react-router-dom'


const Navbar = () => {
  return (
    <div className=' p-3 flex gap-10 font-serif bg-gray-700'>

        <NavLink to={'/'} className={({isActive})=>{
            return(
                 isActive ? " text-red-600" : " "
            )
           
        }}>Home</NavLink>
        <NavLink to={'/product'}  className={({isActive})=>{
            return(
                 isActive ? " text-red-600" : " "
            )
           
        }}>Product</NavLink>
    </div>
  )
}

export default Navbar
