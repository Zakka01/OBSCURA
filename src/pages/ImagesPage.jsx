import { useRef, useState, useEffect } from "react";
import MasonryGallery from "@/components/MasonryGallery";
import useFetch from "@/hooks/useFetch";
import Nav from "@/components/Nav";
import Pagination from "@/components/Pagination";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { scrollToTarget } from "@/lib/lenis"

// fast start, soft landing: the header is moving from the first frame
// (the site ease barely moves for the first ~30% of its duration)
const HEADER_EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

const ImagesPage = (props) => {

    const [page, setPage] = useState(1)
    const ContainerRef = useRef(null)

    // new category -> back to page 1 (adjusted during render, no extra fetch of the old page)
    const [pageType, setPageType] = useState(props.type)
    if (pageType !== props.type) {
        setPageType(props.type)
        setPage(1)
    }

    const url = `https://api.unsplash.com/search/photos?query=${props.type}&page=${page}&per_page=30`
    const [images, isLoading] = useFetch(url)

    // only when the page actually changes, not on mount (see Hero)
    const prevPage = useRef(page)
    useEffect(() => {
        if (prevPage.current === page) return
        prevPage.current = page
        scrollToTarget(ContainerRef.current);
    }, [page])
    
    useEffect(() => {
        scrollToTarget(0, { immediate: true })
    }, [])

    return (
        <>
            <div ref={ContainerRef} className="px-5 sm:px-12 lg:px-30 w-full max-w-[2400px] mx-auto flex flex-col gap-10 font-mono bg-(--bg)">
                <Nav ease={HEADER_EASE}/>

                <div>
                    <div className="mb-5 flex flex-col gap-1">
                        <Reveal key={props.type} as="h1" ease={HEADER_EASE} duration={0.9} delay={0.05} className="text-xl text-neutral-800 uppercase font-black font-mono leading-4"> {props.type} </Reveal>
                        <Reveal key={props.type + "-sub"} as="p" ease={HEADER_EASE} duration={0.9} delay={0.12} className="text-[12px] tracking-tight">Curated by Unsplash</Reveal>
                    </div>

                    <div className="mb-10 flex items-center flex-col w-full">
                        {/* revealDelay: images wait for the nav + title to be on their way */}
                        <MasonryGallery images={images.results || []} loading={isLoading} revealDelay={0.45}/>
                        <Pagination page={page} setPage={setPage}/>
                    </div>

                </div>

            </div>
            <Footer/>
        </>
    )
}


export default ImagesPage