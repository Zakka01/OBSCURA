import React, { useState, useRef, useEffect } from "react"
import useFetch from "../hooks/useFetch"
import MasonryGallery from "./MasonryGallery"
import Pagination  from "@/Components/loading-ui/pagination"


const Hero = () => {

    const ContainerRef = useRef(null)

    const [searchValue, setSearchValue] = useState('')
    const [debouncedSearch, setDebouncedSearch] = useState('')

    const [page, setPage] = useState(1)

    const searchUrl = debouncedSearch ? `https://api.unsplash.com/search/photos?query=${encodeURIComponent(debouncedSearch)}&page=${page}&per_page=30` : '';
    const popularUrl = `https://api.unsplash.com/photos?page=${page}&per_page=30`
    
    const [popularImages, popularLoading] = useFetch(popularUrl);
    const [searchedImages, searchLoading] = useFetch(searchUrl);

    const isTyping = searchValue !== debouncedSearch;
    const isLoading = debouncedSearch ? (searchLoading || isTyping) : popularLoading;

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchValue);
        }, 800);

        return () => clearTimeout(timer);
    }, [searchValue]);

    useEffect(() => {
        setPage(1);
    }, [debouncedSearch]);

    useEffect(() => {
        ContainerRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [page])

    useEffect(() => {
        window.scroll(0, 0)
    }, [])


    return (
        <>
            <section className="relative w-full h-full lg:top-10 xl:top-5">
                <div className="flex flex-col gap-7 items-center">
                    
                    {/* Headlines */}
                    <div className="flex flex-col items-center gap-3 md:gap-5 text-center">
                        <h1 className="text-neutral-400 text-[clamp(2rem,11vw,13rem)] xl:text-[clamp(2rem,10vw,13rem)] font-helvetica leading-8 sm:leading-13 md:leading-16 lg:leading-23 xl:leading-25 tracking-tighter">
                            <span className="mask-[linear-gradient(to_bottom,black_40%,transparent_100%)] tracking-[-0.06em]">Find Your Next</span>
                            <br />
                            <span className="mask-[linear-gradient(to_bottom,black_50%,transparent_100%)] font-benton text-[clamp(2rem,15vw,16rem)] lg:text-[clamp(2rem,16vw,16rem)] xl:text-[clamp(2rem,14vw,16rem)] italic text-(--orange-primary)">Obsession</span>
                        </h1>
                        <p className="relative text-neutral-500 font-helvetica leading-2 sm:leading-10 text-[9px] sm:text-[11px] md:text-[14px] lg:text-[15px] tracking-tight">The internet’s source for visuals. <span className="underline ">Powered by creators</span> everywhere.</p>
                    </div>

                    <div className="h-0" ref={ContainerRef} ></div>

                    {/* Search */}
                    <div className="w-full flex justify-center items-center -mt-4">
                        <div className="flex items-center border pl-3 gap-2 bg-transparent border-gray-500/30 focus-within:border-neutral-700 duration-300 h-10 rounded-sm overflow-hidden max-w-2xl w-full tracking-tighter">
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 30 30" fill="#6B7280">
                                <path d="M13 3C7.489 3 3 7.489 3 13s4.489 10 10 10a9.95 9.95 0 0 0 6.322-2.264l5.971 5.971a1 1 0 1 0 1.414-1.414l-5.97-5.97A9.95 9.95 0 0 0 23 13c0-5.511-4.489-10-10-10m0 2c4.43 0 8 3.57 8 8s-3.57 8-8 8-8-3.57-8-8 3.57-8 8-8"/>
                            </svg>
                            <input  value={searchValue} onChange={(e) => setSearchValue(e.target.value)} type="text" placeholder="Search photos and illustrations" className="w-full h-full font-mono outline-none text-gray-800 placeholder-gray-400 text-[10px] sm:text-[12px] lg:text-[13px]" />
                        </div>
                    </div>

                    {/* images */}
                    <div className="mb-10 flex items-center flex-col w-full">
                        <MasonryGallery
                            isPopupOpened={false}
                            images={debouncedSearch ? (searchedImages.results || []) : popularImages}
                            loading={isLoading} />

                        <Pagination page={page} setPage={setPage} />
                    </div>

                </div>
            </section>

        </>
    )
}

export default Hero