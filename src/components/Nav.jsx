import { useEffect, useState } from "react";
import un from "../assets/unsplash.png"
import upload from "@/assets/upload.svg"
import { useLocation, useNavigate } from "react-router";
import Reveal from "./Reveal";

const NAV_LINKS = [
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



const Nav = ({ ease }) => {

    const navigate = useNavigate()
    const location = useLocation()

    // Mobile menu (below lg)
    const [menuOpen, setMenuOpen] = useState(false)
    useEffect(() => {
        if (!menuOpen) return
        const onKey = (e) => e.key === "Escape" && setMenuOpen(false)
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [menuOpen])
    const go = (link) => { setMenuOpen(false); navigate(link) }




    const handleSubmitImage = () => {
        // XXXXXXXXXXX
    }

    return (
        <>
            <header className="relative top-0 h-20 w-full flex items-center font-mono text-sm font-medium uppercase whitespace-nowrap">
                    {/* Desktop Navbar */}
                    <div className="hidden lg:flex w-full justify-between items-center">

                        <div className="flex flex-row gap-5 items-center"> 

                            {/* logo */}
                            <Reveal ease={ease} as="img" onClick={() => navigate("/")} className="h-6 w-6 cursor-pointer" src={un} alt="" />

                            <Reveal ease={ease} as="h3" delay={0.05}>/</Reveal>
                            <ul className="flex text-neutral-800 flex-row items-center justify-center gap-5 text-[12px] lg:text-[10px] xl:text-[11px]">
                                {NAV_LINKS.map((item, i) => (
                                    <Reveal ease={ease} as="li" delay={0.1 + i * 0.05} key={item.id} onClick={() => navigate(item.link)} className="cursor-pointer text-neutral-900 hover:text-(--orange-primary) divide-neutral-300" >{item.where}</Reveal>
                                ))}
                            </ul>
                        </div>

                                
                        <div className="flex flex-row justify-end gap-3 items-center text-[12px]">
                            <Reveal ease={ease} as="button" delay={0.3} bleed="0.5em"
                                onClick={() => {navigate("/Login")}}
                                className="bg-(--orange-primary) uppercase shadow-2xl px-6 py-2 cursor-pointer hover:bg-(--orange-hover) text-neutral-100 duration-200">
                                    Log In
                            </Reveal>
                            
                            <Reveal ease={ease} as="button" delay={0.35} bleed="0.5em"
                             onClick={handleSubmitImage}
                             className="px-4 py-2 text-neutral-900 font-medium cursor-pointer border border-neutral-900 flex flex-row
                                        justify-center items-center gap-2 hover:opacity-60 duration-200 uppercase">
                                        <img className="h-4 opacity-80" src={upload} alt="" />
                                        <p>
                                            Upload Image
                                        </p>
                            </Reveal>
                        </div>

                    </div>




                    {/* Mobile Navbar */}
                    <div className="w-full lg:hidden flex flex-row justify-between items-center">

                        <div className="flex justify-start"> 
                            {/* logo */}
                            <Reveal ease={ease} as="img" onClick={() => go("/")} className="h-6 w-6 cursor-pointer" src={un} alt="" />

                        </div>

                                
                        <div className="flex justify-end items-center gap-2 text-[10px]">
                             <Reveal ease={ease} as="button" delay={0.1} bleed="0.5em" onClick={() => go("/Login")} className="bg-(--orange-primary) px-5 py-2 text-(--text) cursor-pointer hover:text-neutral-100 duration-700">Log In</Reveal>
                             <Reveal
                                ease={ease}
                                as="button"
                                delay={0.15}
                                bleed="0.5em"
                                aria-expanded={menuOpen}
                                aria-controls="mobile-menu"
                                onClick={() => setMenuOpen((open) => !open)}
                                className="w-16 px-3 py-2 border border-neutral-900 text-neutral-900 cursor-pointer uppercase"
                             >
                                {menuOpen ? "Close" : "Menu"}
                             </Reveal>
                        </div>
                    </div>

                    {/* Mobile menu panel: wipes down from under the bar */}
                    <div
                        id="mobile-menu"
                        aria-hidden={!menuOpen}
                        inert={!menuOpen}
                        className="lg:hidden absolute left-0 right-0 top-full z-50"
                        style={{
                            clipPath: menuOpen ? "inset(0 0 0 0)" : "inset(0 0 100% 0)",
                            transition: "clip-path 600ms cubic-bezier(0.86, 0, 0.07, 1)",
                            pointerEvents: menuOpen ? "auto" : "none",
                        }}
                    >
                        <ul className="flex flex-col bg-(--bg) border border-neutral-200 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.25)]">
                            {NAV_LINKS.map((item) => {
                                const active = location.pathname === item.link
                                return (
                                    <li key={item.id}>
                                        <button
                                            onClick={() => go(item.link)}
                                            className={`w-full flex justify-between items-center px-5 py-4 border-b border-neutral-200 text-[12px] uppercase cursor-pointer hover:text-(--orange-primary) duration-200 ${active ? "text-(--orange-primary)" : "text-neutral-900"}`}
                                        >
                                            <span>{item.where}</span>
                                            <span aria-hidden="true">→</span>
                                        </button>
                                    </li>
                                )
                            })}
                            <li className="p-4">
                                <button
                                    onClick={() => { setMenuOpen(false); handleSubmitImage() }}
                                    className="w-full px-4 py-3 text-neutral-900 font-medium cursor-pointer border border-neutral-900 flex flex-row justify-center items-center gap-2 hover:opacity-60 duration-200 uppercase text-[12px]"
                                >
                                    <img className="h-4 opacity-80" src={upload} alt="" />
                                    <span>Upload Image</span>
                                </button>
                            </li>
                        </ul>
                    </div>

            </header>
        </>
    )
}

export default Nav