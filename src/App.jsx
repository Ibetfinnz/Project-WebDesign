import { Routes, Route } from 'react-router-dom';
import Home from './page/Home';
import All_Anime from './page/All_Anime';
import On_Air_Anime from './page/On-Air-Anime';
import Anime_Detail from './page/Anime_Detail.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Anime" element={<All_Anime />} />
      <Route path='/Anime/:id' element={<Anime_Detail />}/>
      <Route path="/On_Air_Anime" element={<On_Air_Anime />} />
    </Routes>
  );
}

export default App;