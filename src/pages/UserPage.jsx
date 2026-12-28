import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import MasonryGallery from "@/components/MasonryGallery";
import bookmark from "@/assets/bookmark-svgrepo-com.svg"
import plus from "@/assets/plus-sign-stroke-rounded.svg"
import { scrollToTarget } from "@/lib/lenis"

// same header ease as ImagesPage
const HEADER_EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

const TABS = [
    {
        id: "bookmarks",
        label: "Bookmarks",
        icon: bookmark,
        empty: "No bookmarks yet. Save images with the bookmark button."
    },
    {
        id: "favorites",
        label: "Favorites",
        icon: plus,
        empty: "No favorites yet. Add images with the plus button."
    }
]


// user / bookmarks / favorites come from the router state for now:
// navigate("/User", { state: { user, bookmarks, favorites } })
// (swap for the FastAPI response once auth is wired)
const UserPage = () => {

    const navigate = useNavigate()
    const location = useLocation()

    const user = location.state?.user
    const lists = {
        bookmarks: location.state?.bookmarks ?? [],
        favorites: location.state?.favorites ?? [],
    }

    const [tab, setTab] = useState(TABS[0].id)
    const activeTab = TABS.find((item) => item.id === tab)
    const images = lists[tab]

    useEffect(() => {
        scrollToTarget(0, { immediate: true })
    }, [])

    const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(" ")
    const initials = (fullName || user?.username || user?.email || "?")
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()

    const Infos = [
        {
            id: "username",
            label: "Username",
            text: user?.username && `@${user.username}`
        },
        {
            id: "email",
            label: "Email Address",
            text: user?.email
        },
        {
            id: "bookmarks",
            label: "Bookmarks",
            text: lists.bookmarks.length.toLocaleString("en-US")
        },
        {
            id: "favorites",
            label: "Favorites",
            text: lists.favorites.length.toLocaleString("en-US")
        }
    ]

    return (
        <>
            <div className="px-5 sm:px-12 lg:px-30 w-full max-w-[2400px] mx-auto flex flex-col gap-10 font-mono bg-(--bg)">
                <Nav ease={HEADER_EASE}/>

                {!user ? (

                    // not logged in
                    <div className="min-h-[50vh] flex flex-col items-center justify-center gap-5 text-center">
                        <Reveal as="h1" ease={HEADER_EASE} duration={0.9} delay={0.05} className="text-neutral-900 font-helvetica text-4xl sm:text-5xl font-bold tracking-tighter">
                            Your Space
                        </Reveal>
                        <Reveal as="p" ease={HEADER_EASE} duration={0.9} delay={0.12} className="text-xs text-neutral-600 tracking-tight">
                            Log in to see your infos, bookmarks and favorites.
                        </Reveal>
                        <Reveal as="button" ease={HEADER_EASE} delay={0.2} bleed="0.5em"
                            onClick={() => navigate("/Login")}
                            className="bg-(--orange-primary) uppercase text-[12px] shadow-2xl px-6 py-2 cursor-pointer hover:bg-(--orange-hover) text-neutral-100 duration-200">
                                Log In
                        </Reveal>
                    </div>

                ) : (

                <div>
                    {/* profile */}
                    <div className="flex flex-col md:flex-row md:items-end gap-6 md:gap-8 mb-10">
                        <Reveal variant="clip" duration={1.1} delay={0.05} className="h-24 w-24 md:h-28 md:w-28 shrink-0 bg-neutral-900 flex items-center justify-center">
                            {user.profileImage ? (
                                <img draggable="false" src={user.profileImage} className="w-full h-full object-cover" alt="" />
                            ) : (
                                <span className="font-helvetica text-3xl font-bold tracking-tighter text-neutral-100">{initials}</span>
                            )}
                        </Reveal>

                        <div className="flex flex-col gap-2 min-w-0">
                            <Reveal as="p" ease={HEADER_EASE} duration={0.9} delay={0.1} className="text-[12px] uppercase text-neutral-500 tracking-tight">Your Space</Reveal>
                            <Reveal as="h1" ease={HEADER_EASE} duration={0.9} delay={0.15} className="text-neutral-900 font-helvetica text-4xl sm:text-5xl font-bold tracking-tighter truncate">
                                {fullName || user.username || user.email}
                            </Reveal>
                        </div>
                    </div>

                    {/* infos */}
                    <Reveal variant="fade" delay={0.25} className="grid grid-cols-2 lg:grid-cols-4 border-y border-neutral-200 mb-14">
                        {Infos.map((item) => (
                            <div key={item.id} className="py-4 pr-4 min-w-0">
                                <p className="text-[13px] text-neutral-500">{item.label}</p>
                                <p className="text-[14px] text-black font-medium truncate">{item.text || "—"}</p>
                            </div>
                        ))}
                    </Reveal>

                    {/* tabs */}
                    <Reveal variant="fade" delay={0.35} className="flex flex-row gap-2 mb-6">
                        {TABS.map((item) => {
                            const active = tab === item.id
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => setTab(item.id)}
                                    className={`group h-8 px-4 border rounded-none uppercase text-[12px] cursor-pointer duration-300 flex flex-row justify-center items-center gap-2
                                                ${active ? "border-neutral-900 text-neutral-900" : "border-neutral-400 text-neutral-500 hover:border-neutral-900"}`}
                                >
                                    <img draggable="false" className={`h-4 w-4 duration-300 ${active ? "opacity-100" : "opacity-40 group-hover:opacity-100"}`} src={item.icon} alt="" />
                                    <span>{item.label}</span>
                                    <span className={active ? "text-(--orange-primary)" : ""}>{lists[item.id].length}</span>
                                </button>
                            )
                        })}
                    </Reveal>

                    {/* images */}
                    <div className="mb-10 flex items-center flex-col w-full">
                        {images.length > 0 ? (
                            // key: fresh gallery (and reveal) per tab
                            <MasonryGallery key={tab} images={images} loading={false} revealDelay={0.45}/>
                        ) : (
                            <Reveal key={tab} variant="fade" delay={0.4} className="w-full min-h-60 border border-dashed border-neutral-300 flex flex-col items-center justify-center gap-4 text-center px-5 mb-20">
                                <img draggable="false" className="h-5 w-5 opacity-40" src={activeTab.icon} alt="" />
                                <p className="text-[12px] text-neutral-500 tracking-tight">{activeTab.empty}</p>
                                <button
                                    onClick={() => navigate("/")}
                                    className="h-8 px-4 text-neutral-600 border border-neutral-400 hover:border-neutral-900 cursor-pointer rounded-none uppercase text-[12px] duration-300">
                                    Browse Images
                                </button>
                            </Reveal>
                        )}
                    </div>
                </div>
                )}

            </div>
            <Footer/>
        </>
    )
}


export default UserPage
