import { useRef, useState, useEffect } from "react";
import MasonryGallery from "@/components/MasonryGallery";
import useFetch from "@/hooks/useFetch";
import Nav from "@/components/Nav";
import Pagination from "@/components/Pagination";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { scrollToTarget } from "@/lib/lenis"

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

    useEffect(() => {
        scrollToTarget(ContainerRef.current);
    }, [page])
    
    useEffect(() => {
        scrollToTarget(0, { immediate: true })
    }, [])

    return (
        <>
            <div ref={ContainerRef} className="px-5 sm:px-12 lg:px-30 w-full max-w-[2400px] mx-auto flex flex-col gap-10 font-mono bg-(--bg)">
                <Nav/>

                <div>
                    <div className="mb-5 flex flex-col gap-1">
                        <Reveal key={props.type} as="h1" className="text-xl text-neutral-800 uppercase font-black font-mono leading-4"> {props.type} </Reveal>
                        <Reveal key={props.type + "-sub"} as="p" delay={0.08} className="text-[12px] tracking-tight">Curated by Unsplash</Reveal>
                    </div>

                    <div className="mb-10 flex items-center flex-col w-full">
                        <MasonryGallery images={images.results || []} loading={isLoading}/>
                        <Pagination page={page} setPage={setPage}/>
                    </div>

                </div>

            </div>
            <Footer/>
        </>
    )
}


export default ImagesPage