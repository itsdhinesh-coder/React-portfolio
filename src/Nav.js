import Nav from 'react-bootstrap/Nav';
import { RiToggleFill } from "react-icons/ri";


function FillExample() {
  return (
    <div className="nav-cont">
        <Nav fill variant="tabs" defaultActiveKey="/home">
            <Nav.Item>
                <Nav.Link href="/"><h4 style={{color:"aliceblue", padding:"5px"}}>Hello World!</h4></Nav.Link>
            </Nav.Item>
            <Nav.Item>
                <Nav.Link href="/project" ><h5 style={{color:"aliceblue", padding:"5px"}}>Crafts</h5></Nav.Link>
            </Nav.Item>
            <Nav.Item>
                <Nav.Link href="/timeline"><h5 style={{color:"aliceblue", padding:"5px"}}>Evolution</h5></Nav.Link>
            </Nav.Item>
            <Nav.Item>
                <Nav.Link href="/about"><h5 style={{color:"aliceblue", padding:"5px"}}>Connect</h5></Nav.Link>
            </Nav.Item>
            <Nav.Item>
                <Nav.Link><RiToggleFill role='button' className='toggle-btn' style={{fontSize:"3rem",color:"black"}}/></Nav.Link>
            </Nav.Item>
        </Nav>
    </div>
  );
}

export default FillExample;