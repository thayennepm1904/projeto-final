import { BrowserRouter, Routes, Route } from "react-router-dom";

import NavBar from "./Components/NavBar/Inicio";

import Inicio from "./Components/Inicio/Inicio";
import Acoes from "./Components/AcoesDaConnect/AcoesDaConnect";


function App() {
  return (
   <BrowserRouter>
   
         <Routes>
           <Route path="/" element={<Inicio />} />
           <Route path="/acoes" element={<Acoes />} />
           <Route path="/quemSomos" element={<QuemSomos />} />
           <Route path="/perfil" element={<Perfil />} />
         </Routes>
       </BrowserRouter>
     );
   }
  

export default App
