import React from 'react'
import './index.scss'

export const Card = ({ children }) => {
  return (
    <div className='Card'>
      {children}
    </div>
  )
}

export const CardImage = ({ Image, Alt }) => {
  return (
    <img src={Image} alt={Alt} className="Card-img" />
  )
}

export const CardContent = ({ children }) => {
  return (
    <div className='Card-content'>
      {children}
    </div>
  )
}

export const CardTitle = ({ title }) => {
  return (
    <div className='Card-title'>
      {title}
    </div>
  )
}

export const CardDescription = ({ Description }) => {
  return (
    <div className='Card-Description'>
      {Description}
    </div>
  )
}