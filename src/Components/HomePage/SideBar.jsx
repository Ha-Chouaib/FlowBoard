import { Link } from "react-router-dom"
import canbanLogo from '../../Assets/canbanLogo.png';
import { useRef } from "react";

export default function SideBar() {
  const menuRef = useRef(null);
  return (
    <div className="bg-[#0B1426] 
        overflow-hidden h-20 flex flex-row justify-between  md:flex-col md:justify-start
        md:h-[100vh] md:w-[300px] md:rounded-r-lg [grid-area:sidebar]">
        <figure className="flex flex-col items-center justify-center   md:gap-2 border-b-2 border-blue-500
         py-5 rounded-lg">
            <img src={canbanLogo} className="w-12 h-13 md:w-[150px] md:h-[100px]" alt="Logo" />
            <h1 className="font-black md:text-[2rem]">Kanban<span className="text-blue-600 ">Pro</span></h1>
        </figure>
        <ul ref={menuRef} className="fixed hidden  bg-black  border-b-white/50 border-b-2 rounded-lg py-5 w-full top-20 z-40 
                                    md:bg-transparent md:flex flex-col justify-center gap-3 md:h-[40vh] px-5 md:relative md:top-0">
            <li className="w-[100%]"><Link className="bg-[#0866F5] rounded-lg inline-block px-3 py-4 w-[100%]" to={"/"}>Board</Link></li>
            <li className="w-[100%]"><Link className="opacity-50 inline-block px-3 py-4 w-[100%]" to={"/"}>My Tasks</Link></li>
            <li className="w-[100%]"><Link className="opacity-50 inline-block px-3 py-4 w-[100%]" to={"/"}>Parameters</Link></li>
        </ul>
        <button className="md:hidden" onClick={()=>{menuRef.current.classList.toggle("hidden")}}>☰</button>
    </div>
  )
}
