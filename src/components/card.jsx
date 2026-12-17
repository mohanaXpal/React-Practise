import React from 'react'
import Array from "./quotes"
import {Bookmark} from "lucide-react"
const Card = (props) => {
  return (
   <div className='card'>
    <div className='header'>
    <img src={props.company.brandLogo} alt={props.company.companyName} />
    <button type='button'>Save <Bookmark /></button>
    </div>
    <div className='main'>
      <h3>{props.company.companyName} <span>{props.company.datePosted}</span></h3>
      
      <h2>{props.company. jobType}</h2>
      <span>{props.company.tag1}</span> 
      <span>{props.company.tag2}</span> 
    </div>
    <div className='footer'>
      <div>
      <h3>{props.company.pay}</h3>
      <p>{props.company. location}</p>
      </div>
      <div>
      <button>apply now</button>
      </div>
    </div>

   </div>
  )
}

export default Card
