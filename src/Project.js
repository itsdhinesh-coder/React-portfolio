import React, { useState } from 'react'
import './App.css';
import DiscordClone from './DiscordClone';
import Activity from './Activity';
import Portfolio from './Portfolio';
import Homekart from './Homekart'
import Footer from './Footer'
const Project = () => {
  let [view,setView]=useState(false)
  return (
    <div className='craft-cont'>
      <div style={{margin:"1rem"}}>
      {view || <div className="craft-sec1">
        <img src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/684950679755096357da4b7e_privacy-Image.png" alt="tent"  className='tent'/>
        <h3>To explore my Crafts: <img src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/676d718e2fde3280f0574ac1_image%20106.webp" alt="plug" className='plug' role='button' onClick={()=>setView(true)}/></h3>
      </div>}
      {view && <div className="craft-sec2">
        <div className="card"><DiscordClone /></div>
        <div className="card"><Activity /></div>
        <div className="card"><Portfolio /></div>
        <div className="card"><Homekart /></div>
      </div>}
      </div>
      <Footer />
    </div>
  )
}

export default Project