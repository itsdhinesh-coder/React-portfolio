import './App.css';
import Nav from './Nav'
import { Route, Routes } from 'react-router-dom';
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import Home from './Home'
import Project from './Project'
import Timeline from './Timeline'
import About from './About'
import Error from './Error'
import Source from './source';

function App() {
  return (
    <div className="App">
      <Nav/>   
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/project' element={<Project />} />
        <Route path='/timeline' element={<Timeline />} />
        <Route path='/about' element={<About />} />
        <Route path='*' element={<Error />} />
      </Routes>
      {/* <Source /> */}
    </div>
  );
}

export default App;
