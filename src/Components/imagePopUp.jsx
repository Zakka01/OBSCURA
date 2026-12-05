import React, { useRef, useState, useEffect } from "react";
import { useLocation, Navigate } from "react-router";
import { useNavigate, useParams } from "react-router";
import bookmark from "../assets/bookmark-svgrepo-com.svg"
import plus from "../assets/plus-sign-stroke-rounded.svg"
import useFetch from "../hooks/useFetch";
import share from "../assets/share.svg"
import locationIcon from "../assets/location.svg"
import calendar from "../assets/calendar.svg"
import camera from "../assets/camera.svg"
import badge from "../assets/badge.svg"
import MasonryGallery from "./MasonryGallery";


const PopUp = (props) => {
    
    const navigate = useNavigate()
    const location = useLocation()
    const icons = [bookmark, plus]

    if (!props.image) {
        return <Navigate to="/" replace />;
    }

    const PopupRef = useRef(null)
    const [selectedImage, setSelectedImage] = useState(props.image);
    const statics = useFetch(`https://api.unsplash.com/photos/${selectedImage.id}/statistics`)
    const suggested_images = useFetch(`https://api.unsplash.com/search/photos?query=${selectedImage.alt_description}&per_page=30`)


    const handleDownload = async () => {
        const response = await fetch(selectedImage.urls.full);
        const blob = await response.blob();

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `${selectedImage.slug}.jpg`;

        link.click();
        URL.revokeObjectURL(url);
    };

    let Details = [
        {
            id: `${selectedImage.id}-location`,
            icon: locationIcon,
            text: selectedImage.user.location
        },
        {
            id: `${selectedImage.id}-calendar`,
            icon: calendar,
            text: `Published on ${new Date(selectedImage.created_at).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric"
            })}`
        },
        {
            id: `${selectedImage.id}-camera`,
            icon: camera,
            text: `Image format ${selectedImage.height}/${selectedImage.width}`
        },
        {
            id: `${selectedImage.id}-badge`,
            icon: badge,
            text: `Free to use under the Unsplash License`

        }
    ]


    // prevent document body scroll when Popup open
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "";
        };
    }, []);

    return (
        <>
            <section className="fixed inset-0 w-full h-full flex justify-center items-center bg-black/50">
                <div 
                    onClick={() => navigate(-1)}
                    className="fixed top-5 right-5 z-50 bg-white h-8 w-8 rounded-none flex items-center justify-center cursor-pointer shadow-md border border-transparent hover:border-neutral-600 duration-200">
                    <img draggable="false" src={plus} className="rotate-45 h-6 w-6 object-contain"/>
                </div>

                <div ref={PopupRef} className="rounded-none z-100 fixed bg-neutral-100 border border-neutral-300/80 w-[85%] h-screen mt-8 pb-20 flex flex-col gap-5 overflow-auto">

                    {/* top things */}
                    <header className="relative flex flex-row justify-between w-full px-6 py-4">
                        <div className="flex flex-row justify-center items-center gap-3">
                            <img draggable="false" className="h-7 w-7 object-cover rounded-full" src={selectedImage.user.profile_image.large} alt="" />
                            <p className="text-neutral-900 tracking-tighter font-bold font-mono text-[10px] lg:text-[13px]">{selectedImage.user.name}</p>
                        </div>

                        <div className="flex flex-row justify-center gap-3">
                            {icons.map(icon => (

                                <div key={icon} className="group border rounded-none border-neutral-400 py-1 px-2 hover:border-neutral-950 duration-300 cursor-pointer flex justify-center items-center">
                                    <img draggable="false" className="h-4 opacity-40 group-hover:opacity-100 duration-300" src={icon} alt="" />
                                </div>

                            ))}
                            <button  
                                onClick={handleDownload}
                                className="bg-orange-600 font-mono px-4 py-1 text-neutral-50 cursor-pointer uppercase text-[12px] hover:bg-neutral-700 duration-300">Download</button>
                        </div>
                    </header>

                    {/* image */}
                    <div className="h-[80%] w-full relative flex justify-center items-center">
                        <img
                                draggable="false"
                                src={selectedImage.urls.regular}
                                alt={selectedImage.description}
                                className="max-w-full max-h-full object-contain rounded-none"
                        />
                    </div>

                    {/* bottom details 1*/}
                    <div className="relative flex flex-row items-center justify-between w-full px-10 py-2 font-mono">
                        <div className="flex flex-row gap-30">
                            <div>
                                <p className="text-[13px] text-neutral-500">Views</p>
                                <p className="text-[14px] text-black font-medium">{statics[0]?.views?.total.toLocaleString('en-US') ?? 0}</p>
                            </div>

                            <div>
                                <p className="text-[13px] text-neutral-500">Downloads</p>
                                <p className="text-[14px] text-black font-medium">{statics[0]?.downloads?.total.toLocaleString('en-US') ?? 0}</p>
                            </div>
                        </div>

                        <button className="font-mono h-8 px-4 py-0 text-neutral-600 border border-neutral-400 hover:border-neutral-900 cursor-pointer rounded-none uppercase text-[12px] leading-none duration-300 flex flex-row justify-center items-center gap-2"> 
                            <img draggable="false" className="h-3" src={share} alt="" />
                            <span>Share</span>
                        </button>
                    </div>

                    {/* description */}
                    <div className="relative flex flex-col w-[80%] px-10 font-mono">
                        <p className="text-[13px] tracking-tight leading-5 text-black">{selectedImage.description || selectedImage.alt_description}</p>
                    </div>

                    {/* Image data */}
                    <div className="relative flex flex-col w-full px-10 py-0 font-mono text-[12px]">
                        {Details.map(item => (
                            <div key={item.id}>

                                {item.text &&
                                    <div className="flex items-center gap-2">
                                        <img draggable="false" className="h-4 opacity-40" src={item.icon} alt="" /> 
                                        <p className="text-neutral-500">{item.text}</p>    
                                    </div>
                                }
                            </div>
                        ))}
                    </div>

                    {/* suggested Images */}
                    {suggested_images?.[0].results?.length > 0 &&
                        <div className="w-full columns-2 xl:columns-3 px-10 py-0 flex flex-col mt-12 max-h-[170rem]">
                            <h2 className="uppercase font-mono text-[17px] font-bold mb-3">Related Images</h2>
                            <MasonryGallery
                                PopupRef={PopupRef}
                                setSelectedImage={setSelectedImage}
                                isPopupOpened={true}
                                images={suggested_images?.[0]?.results ?? []}
                                loading={null} />
                        </div>
                    }
                </div>
            </section>
        </>
    )
}

export default PopUp