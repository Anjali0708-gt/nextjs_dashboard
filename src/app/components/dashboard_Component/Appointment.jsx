'use client'
import React from 'react'

export const Appointment = ({name,date,purpose,time}) => {
  return (
      <>
       <table>
        <tbody>
          
  <tr className="hover:bg-yellow-50 transition duration-200 ">
    <td className="px-9 py-4 border-gray-200">{name}</td>
    <td className="px-9 py-4 border-gray-200">{date}</td>
    <td className="px-9 py-4 border-gray-200">{purpose}</td>
    <td className="px-9 py-4 border-gray-200">{time}</td>
  </tr>
  
        </tbody>
       </table>


      
      </>
  )
}
