import React, { useState } from "react"
import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from "react-router"
import PopUp from "./imagePopUp"
import { Skeleton } from "@/Components/loading-ui/skeleton";
import bookmark from "../assets/bookmark-svgrepo-com.svg"
import plus from "../assets/plus-sign-stroke-rounded.svg"


const MasonryGallery = (props) => {

    const navigate = useNavigate()
    const location = useLocation()
    const skeletonHeights = ["h-64", "h-96", "h-72", "h-80", "h-60", "h-96"];

    const icons = [bookmark, plus]

    return (
        <div className="w-full sm:max-h-[300rem] md:max-h-[370rem] lg:max-h-[430rem] xl:max-h-[250rem] overflow-hidden mb-20 mask-[linear-gradient(to_bottom,black_95%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_95%,transparent_100%)]">
            <div className="w-full columns-1 sm:columns-2 xl:columns-3 gap-4">

                {props.loading ? (
                    Array.from({ length: 21 }).map((_, index) => (
                        <div 
                            key={index}
                            className="mb-4 relative group break-inside-avoid rounded-sm cursor-pointer">
                                <Skeleton className={`${skeletonHeights[index % skeletonHeights.length]} w-full rounded-sm`} />
                        </div>
                    ))
                ) : (

                <>
                    {props.images.map((image) => (
                        <div 
                            key={image.id}
                            className="mb-4 relative group rounded-none cursor-pointer duration-500"
                            onClick={() => {
                                if (props.isPopupOpened) {
                                    props.setSelectedImage(image);
                                    navigate(`/Images/${image.slug}`, {
                                        replace: true,
                                        state: {
                                            backgroundLocation: location.state?.backgroundLocation,
                                            image,
                                        },
                                    });
                                    props.PopupRef.current?.scrollTo({top: 0, behavior: "smooth",});

                                } else {
                                    navigate(`/Images/${image.slug}`, {
                                        state: {
                                            backgroundLocation: location,
                                            image,
                                    },
                                })}}}>
                            <img
                                src={image.urls.regular}
                                alt={image.description}
                                className="w-full rounded-none"
                            />

                            <div className="absolute rounded-none inset-0 bg-black/0 w-full h-full group-hover:bg-black/40 duration-100">
                                <div className="flex flex-row gap-2 opacity-0 group-hover:opacity-100 absolute top-2 right-2 duration-100">
                                    {icons.map(icon => (
                                        <div
                                            onClick={(e) => {
                                                e.stopPropagation()
                                            }} 
                                            key={icon} className="w-8 h-7 bg-neutral-200 hover:bg-neutral-50 rounded-none py-1 px-2 flex justify-center items-center duration-100">
                                            <img draggable="false" className="h-3 w-4" src={icon} alt="" />
                                        </div>
                                    ))}
                                </div>
                                <div className="opacity-0 group-hover:opacity-100 flex absolute bottom-0 left-0 m-4 flex-row justify-center items-center gap-2 duration-100">
                                    <img className="h-7 w-7 object-cover rounded-full" src={image.user.profile_image.large} alt="" />
                                    <p className="text-neutral-100 tracking-tighter font-bold font-mono text-[10px] lg:text-[15px]">{image.user.name}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </>
                )}
            </div>
        </div>

    )
}

export default MasonryGallery