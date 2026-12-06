import React from "react";
import un from "../assets/unsplash.png"
import upload from "@/assets/upload.svg"
import { useLocation, useNavigate } from "react-router";



const Nav = () => {

    const navigate = useNavigate()
    const location = useLocation()

    let Menu = [
        {
            id: 1,
            where: "Home",
            link: '/'
        },
        {
            id: 2,
            where: "Wallpapers",
            link: '/Images/Wallpapers'
        },
        {
            id: 3,
            where: "Street Photography",
            link: '/Images/street-photography'
        },
        {
            id: 4,
            where: "textures",
            link: '/Images/textures'
        }
    ]


    const handleSbmitImage = () => {
        // XXXXXXXXXXX
    }

    return (
        <>
            <header className="relative top-0 h-20 w-full flex items-center font-mono text-sm font-medium uppercase whitespace-nowrap">
                    {/* Desktop Navbar */}
                    <div className="hidden lg:flex w-full justify-between items-center">

                        <div className="flex flex-row gap-5 items-center"> 

                            {/* logo */}
                            <img onClick={() => navigate("/")} className="h-6 w-6 cursor-pointer" src={un} alt="" />

                            <h3>/</h3>
                            <ul className="flex text-neutral-800 flex-row items-center justify-center gap-5 text-[12px] lg:text-[10px] xl:text-[11px]">
                                {Menu.map((item) => (
                                    <li key={item.id} onClick={() => navigate(item.link)} className="cursor-pointer text-neutral-900 hover:text-(--orange-primary) divide-neutral-300" >{item.where}</li>
                                ))}
                            </ul>
                        </div>

                                
                        <div className="flex flex-row justify-end gap-3 items-center text-[12px]">
                            <button 
                                onClick={() => {navigate("/Login")}}
                                className="bg-(--orange-primary) uppercase shadow-2xl px-6 py-2 cursor-pointer hover:bg-(--orange-hover) text-neutral-100 duration-200">
                                    Log In
                            </button>
                            
                            <button
                             onClick={handleSbmitImage}
                             className="px-4 py-2 text-neutral-900 font-medium cursor-pointer border border-neutral-900 flex flex-row
                                        justify-center items-center gap-2 hover:opacity-60 duration-200 uppercase">
                                        <img className="h-4 opacity-80" src={upload} alt="" />
                                        <p>
                                            Upload Image
                                        </p>
                            </button>
                        </div>

                    </div>




                    {/* Mobile Navbar */}
                    <div className="w-full lg:hidden flex flex-row justify-between items-center">

                        <div className="flex justify-start"> 
                            {/* logo */}
                            <img className="h-6 w-6" src={un} alt="" />

                        </div>

                                
                        <div className="flex justify-end text-[10px]">
                             <button className="bg-(--orange-primary) px-5 py-2 text-(--text) cursor-pointer hover:text-neutral-100 duration-700">Log In</button>
                        </div>
                    </div>

            </header>
        </>
    )
}

export default Nav