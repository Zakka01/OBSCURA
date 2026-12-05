import React, { use, useRef, useState, useEffect, useEffectEvent} from "react";
import MasonryGallery from "../Components/MasonryGallery";
import useFetch from "../hooks/useFetch";
import Nav from "../Components/nav";
import Pagination from "@/Components/loading-ui/pagination";
import Footer from "@/Components/footer";

const ImagesPage = (props) => {

    const [page, setPage] = useState(1)
    const ContainerRef = useRef(null)
    const url = `https://api.unsplash.com/search/photos?query=${props.type}&page=${page}&per_page=30`
    const [images, isLoading] = useFetch(url)

    useEffect(() => {
        setPage(1)
    }, [props.type])

    useEffect(() => {
        ContainerRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [page])
    
    useEffect(() => {
        window.scroll(0, 0)
    }, [])

    return (
        <>
            <div ref={ContainerRef} className="px-12 lg:px-30 w-full flex flex-col gap-10 font-mono bg-(--bg)">
                <Nav/>

                <div>
                    <div className="mb-5 flex flex-col gap-1">
                        <h1 className="text-xl text-neutral-800 uppercase font-black font-mono leading-4"> {props.type} </h1>
                        <p className="text-[12px] tracking-tight">Curated by Unsplash</p>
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