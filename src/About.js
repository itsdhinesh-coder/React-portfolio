import React, { useState } from 'react'
import Footer from './Footer'
import './App.css'
import { FaInstagramSquare } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaGithubSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { MdAttachEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";

const About = () => {
  let [thought,setThought]=useState("")
  let a = ["“Every small step forward is still progress.”","“Your energy introduces you before your words do.”","“Believe in your potential more than your limits.”","“You don’t need to be perfect — just consistent.”","“A positive mind creates a powerful code.”","“Be proud of how far you’ve come, and excited for what’s next.”","“Great things take time — keep building.”","“Stay curious, stay humble, stay hungry.”","“Every error is just a step closer to mastery.”","“Shine in your own syntax — no need to copy anyone’s code.”","“Even the smallest spark can light up a big idea.”","“Good things grow from patience and persistence.”","“Start where you are, use what you have, build what you dream.”","“Every sunrise brings another chance to create something new.”","“Keep learning, keep growing — progress loves persistence.”","“Your mindset is your greatest tool — code it for positivity.”","“Don’t chase perfection; chase improvement.”","“The best version of you is built one day at a time.”"]
  function handleThought(){
    let b=Math.floor(Math.random()*a.length)
    setThought(a[b])
  }
  return (
    <div className='abt-cont'>
      <div className="abt-cont-in">
        <div className="abt-sec1">
          <h2 style={{textAlign:"center"}}>✨ About Me</h2>
          <p>I’m Dhinesh C, a passionate web developer who thrives at the intersection of creativity and logic. I specialize in crafting interactive, responsive, and visually appealing user experiences that not only look great but also perform seamlessly across devices. <br />
          With a keen eye for design and a love for solving complex problems, I enjoy transforming ideas into clean, scalable, and user-friendly applications. Every project I take on is an opportunity to learn, innovate, and deliver meaningful digital experiences that make a difference. <br />
          Driven by curiosity and continuous growth, I stay updated with the latest technologies and best practices in front-end development, always aiming to bridge the gap between design and functionality. <br />
          Outside of coding, I enjoy exploring creative design trends, improving workflow efficiencies, and experimenting with new ways to make the web more intuitive and enjoyable for users.</p>
          <h4>“I don’t just build websites; I build experiences that users love and remember.”</h4>
        </div>
        <div className="abt-sec2">         
          <div className="form" >
            <h3 style={{textAlign:"center",textDecoration:"underline",textShadow:"3px 3px 2px black"}}>Reach Me</h3>
            <form style={{margin:"2rem"}}>
              <input 
                type="text" 
                placeholder='Name'
                required
                style={{borderRadius:"10px", margin:"5px", width:"30vw",border:"none",outline:"none",padding:"3px"}}
              />
              <br />
              <input 
                type="email"
                placeholder='Email'
                required 
                style={{borderRadius:"10px", margin:"5px", width:"30vw",border:"none",outline:"none",padding:"3px"}}
              />
              <br />
              <input 
                type="tel"
                required
                placeholder='Phone'
                style={{borderRadius:"10px", margin:"5px", width:"30vw",border:"none",outline:"none",padding:"3px"}} 
              />
              <br />
              <textarea name="message" id="message" placeholder='Your Message' style={{borderRadius:"10px", margin:"5px", width:"30vw",border:"none",outline:"none",padding:"3px"}}></textarea>
              <br />
              <button style={{borderRadius:"10px", margin:"5px", width:"20vw",border:"none",outline:"none",padding:"3px", boxShadow:"5px 5px 2px black"}}>Connect</button>
            </form>
            <h3 style={{textAlign:"center",textDecoration:"underline",textShadow:"3px 3px 2px black"}}>Social</h3>
            <div className="social-icon">
              <FaInstagramSquare />
              <FaFacebook />
              <FaGithubSquare />
              <FaLinkedin/>
            </div>
            <div className="contact" style={{margin:"2rem"}}>
              <h3 style={{textAlign:"center",textDecoration:"underline",textShadow:"3px 3px 2px black"}}>Contact</h3>
              <h4><MdAttachEmail /> : imdhinesh.tech@gmail.com</h4>
              <h4><FaPhoneAlt /> : +91 9500446447</h4>
            </div>
            <div className="tht" style={{margin:"2rem"}}>
              <button onClick={handleThought} style={{borderRadius:"10px", margin:"5px", width:"20vw",border:"none",outline:"none",padding:"3px", boxShadow:"5px 5px 2px black"}}>Today’s Spark</button>
              <div className='tht-gen'>
                {thought}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default About