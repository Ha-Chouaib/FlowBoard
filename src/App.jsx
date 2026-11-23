import './App.css';
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Board from './Pages/Board';
import SideBar from './Components/HomePage/SideBar';
import CardsListProvider from './Contexts/CardsContext';
import {MembersContextProvider} from './Contexts/MembersContext'

function App() {
  return (
    <div className="
    bg-[#080F1E] min-h-screen grid grid-cols-1 grid-rows-[40px_1fr] [grid-template-areas:'sidebar_sidebar''main_main'] 
    md:grid-cols-[auto_1fr_1fr] md:grid-rows-[1fr_1fr_50px] 
    md:[grid-template-areas:'sidebar_main_main''sidebar_main_main''sidebar_main_main'] text-[white]
    gap-1">
      <BrowserRouter>
      <MembersContextProvider>
          <SideBar/>
        <CardsListProvider>
          <Routes>
            <Route path='/' element={<Board/>} />
          </Routes>
        
        </CardsListProvider>
      </MembersContextProvider>
      </BrowserRouter>
     
    </div>
  );
}

export default App;
