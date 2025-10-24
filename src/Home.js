import React from 'react'
import hero from './my3.jpg'
import { FaHtml5 } from "react-icons/fa";
import { SiCsswizardry } from "react-icons/si";
import { SiJavascript } from "react-icons/si";
import { FaReact } from "react-icons/fa"
import { FaBootstrap } from "react-icons/fa";
import { VscVscode } from "react-icons/vsc";
import { FaGithub } from "react-icons/fa";
import { FaGit } from "react-icons/fa";
import Footer from './Footer'
import { useNavigate } from 'react-router-dom';
const Home = () => {
  let navigate=useNavigate()
  return (
    <div className='home-cont'>
      <div className="page-1">
        <div className="pg-1-sec-1">
          <div className="pg-1-sec-1-cd">
            <div className="pg-1-sec-1-cd-1">
              <img src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/684952846b8f6befea241958_policy-Image-p-1080.png" alt="laptop" className='lap-pic'/>
            </div>
            <div className="pg-1-sec-1-cd-2">
              <h1 style={{textAlign:"center"}}>&lt; Coder &gt;</h1>
              <p style={{textAlign:"center"}}>Blending the art of coding with the science of mathematics, I solve complex challenges with logical precision, crafting digital solutions that are both smart and seamless.</p>
            </div>
          </div>
          <div className="pg-1-sec-1-ds">
            <div className="pg-1-sec-1-ds-1">
              <h1 style={{textAlign:"center"}}>Designer</h1>
              <p style={{textAlign:"center"}}>With a keen eye for aesthetics and a mind for usability, I design interfaces that tell stories, engage users, and turn concepts into seamless digital experiences.</p>
            </div>
            <div className="pg-1-sec-1-ds-2">
              <img src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/6849514333aed4e87e9c971c_Transparenty-Image.png" alt="pad" className='pad-pic'/>
            </div>
          </div>
        </div>
        <div className="pg-1-sec-2">
            <div className="pg-1-sec-2-int">
              <h4>Driven by curiosity and a passion for growth, I am an aspiring web developer committed to learning, creating, and making a positive impact through thoughtful digital experiences.</h4>
            </div>
            <hr />
            <div className="pg-1-sec-2-hero">
              <div className="pg-1-sec-2-hero-1">
                <h3>Hey I'm</h3>
                <h1>Dhinesh C</h1>
                <h2>React Front-end Developer</h2>
              </div>
              <div className="pg-1-sec-2-hero-2">
                <img src={hero} alt="pic" className='hero' />
              </div>
            </div>
        </div>
      </div>
      <div className="page-2">
        <div className="pg-2-sec-1">
          <div className="pg-2-sec-1-tls">
            <h2>Technologies</h2>
            <h3>Languages/Markup</h3>
            <div className="pg2-icon">
              <FaHtml5 style={{fontSize:"3rem"}}/>
              <SiCsswizardry style={{fontSize:"3rem"}} />
              <SiJavascript style={{fontSize:"3rem"}} />
            </div>
            <h3>Framework/Library</h3>
            <div className="pg2-icon">
              <FaReact style={{fontSize:"3rem"}} />
              <FaBootstrap style={{fontSize:"3rem"}} />
            </div>
            <h3>Tools/IDEs</h3>
            <div className="pg2-icon">
              <VscVscode style={{fontSize:"3rem"}} />
              <FaGithub style={{fontSize:"3rem"}} />
              <FaGit style={{fontSize:"3rem"}} />
            </div>
          </div>
          <div className="pg-2-sec-1-cnt">
            <h1>Have something to build ?</h1>
            <img src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/684950db634a79768f683d6c_Parent-Image.png" alt="hand" className='hand' role='button' onClick={()=>navigate('/about')}/>
          </div>
        </div>
        <div className="pg-2-sec-2">
            <h2>✨ WHAT I CAN DO</h2>
            <h3>💻 Build Interactive Experiences</h3>
            <p>I create smooth, engaging, and dynamic user interfaces that bring ideas to life and keep users connected.</p>
            <h3>🎨 Design with Purpose</h3>
            <p>I craft visually appealing layouts that balance creativity and usability, ensuring every element serves a clear purpose.</p>
            <h3>⚡ Make It Fast and Responsive</h3>
            <p>I ensure every website feels light, loads quickly, and adapts perfectly to all screen sizes and devices.</p>
            <h3>🔗 Connect the Dots</h3>
            <p>I integrate front-end logic with real-world data, turning static designs into interactive, data-driven experiences.</p>
            <h3>🧠 Solve Problems Creatively</h3>
            <p>I focus on understanding challenges deeply and delivering elegant, user-focused solutions.</p>
            <h3>🚀 Optimize for Performance</h3>
            <p>I refine every detail — from animations to loading times — to make the experience smooth, efficient, and reliable.</p>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Home