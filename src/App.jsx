import React from 'react'

import Card from "./components/card"
import jobs from "./components/quotes"
const App = () => {
  
  return (
    
    <div className='parent'>
     {jobs.map(job=>
      <Card company={job}/>
     )
}  
      
    </div>
 
  )
}

export default App
