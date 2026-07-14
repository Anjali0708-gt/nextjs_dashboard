'use client'
import React from 'react'

export const Appointment = ({ name, date, amount, time }) => {
  return (
    <tr className="border-b border-blue-900/30 last:border-0 hover:bg-yellow-500/10 transition-colors duration-200">
      <td className="px-9 py-4 text-blue font-medium">{name}</td>
      <td className="px-9 py-4 text-blue-300/80">{date.slice(0, 10)}</td>
      <td className="px-9 py-4 text-blue-100/90">{amount}</td>
      <td className="px-9 py-4 text-yellow-300/90">{time.slice(0, 10)}</td>
    </tr>
  )
}