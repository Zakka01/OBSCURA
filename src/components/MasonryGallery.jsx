import { useState, useEffect, useSyncExternalStore } from "react"
import { useNavigate, useLocation } from "react-router"
import { Skeleton } from "@/components/ui/skeleton";
import bookmark from "../assets/bookmark-svgrepo-com.svg"
import plus from "../assets/plus-sign-stroke-rounded.svg"
import Reveal from "./Reveal"
import { isRevealOpen, subscribeReveal } from "@/lib/revealGate"

const SKELETON_HEIGHTS = ["h-64", "h-96", "h-72", "h-80", "h-60", "h-96"];
const ICONS = [bookmark, plus]


const MasonryGallery = (props) => {

    const navigate = useNavigate()
    const location = useLocation()

    // Reveal every image together once they have all loaded.
    // Capped at 2.5s (counted from when the intro loader is gone) so one slow
    // image doesn't hold the rest back; late images then reveal as they load.
    const [loaded, setLoaded] = useState(() => new Set())
    const [timedOutFor, setTimedOutFor] = useState(null)
    const images = props.images ?? []
    const gateOpen = useSyncExternalStore(subscribeReveal, isRevealOpen, () => true)

    useEffect(() => {
        if (!gateOpen) return
        const timer = setTimeout(() => setTimedOutFor(props.images), 2500)
        return () => clearTimeout(timer)
    }, [props.images, gateOpen])

    const showAll = images.length > 0 &&
        (timedOutFor === props.images || images.every((image) => loaded.has(image.id)))
    const tileShown = (image) => showAll && loaded.has(image.id)

    // revealDelay only applies to the first set (intro), not to later pages/searches
    const [firstSet, setFirstSet] = useState(null)
    if (showAll && firstSet === null) setFirstSet(props.images)
    const delay = props.images === firstSet || firstSet === null ? (props.revealDelay ?? 0) : 0

    // Each tile keeps its skeleton until its own image has faded in, then the skeleton unmounts
    const [skeletonGone, setSkeletonGone] = useState(() => new Set())
    const removeSkeleton = (id) => setSkeletonGone((prev) => (prev.has(id) ? prev : new Set(prev).add(id)))

    const markLoaded = (id) => setLoaded((prev) => (prev.has(id) ? prev : new Set(prev).add(id)))

    // The gallery (skeletons included) enters after the page's header, once:
    // hidden on mount, faded in after revealDelay. Not used inside the popup.
    const [entered, setEntered] = useState(false)
    const [enterDelay] = useState(props.revealDelay ?? 0)
    useEffect(() => {
        if (!gateOpen || entered) return
        // next frame, so the hidden state is painted first and the fade runs
        const id = requestAnimationFrame(() => setEntered(true))
        return () => cancelAnimationFrame(id)
    }, [gateOpen, entered])
    const enterStyle = props.isPopupOpened ? undefined : {
        opacity: entered ? 1 : 0,
        transition: `opacity 0.6s ease ${enterDelay}s`,
    }

    return (
        <div className="w-full sm:max-h-[300rem] md:max-h-[370rem] lg:max-h-[430rem] xl:max-h-[250rem] overflow-hidden mb-20 mask-[linear-gradient(to_bottom,black_95%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_95%,transparent_100%)]">
            <div className="w-full columns-1 sm:columns-2 xl:columns-3 3xl:columns-4 gap-4" style={enterStyle}>

                {props.loading ? (
                    Array.from({ length: 21 }).map((_, index) => (
                        <div 
                            key={index}
                            className="mb-4 relative group break-inside-avoid rounded-sm cursor-pointer">
                                <Skeleton className={`${SKELETON_HEIGHTS[index % SKELETON_HEIGHTS.length]} w-full rounded-sm`} />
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
                            {/* skeleton until the image is revealed */}
                            {!props.isPopupOpened && !skeletonGone.has(image.id) && (
                                <div
                                    aria-hidden="true"
                                    className="absolute inset-0 pointer-events-none"
                                    style={{
                                        zIndex: -1, // always behind the image
                                        opacity: tileShown(image) ? 0 : 1,
                                        transition: `opacity 0.8s ease ${delay + 0.3}s`,
                                    }}
                                    onTransitionEnd={(e) => { if (e.target === e.currentTarget) removeSkeleton(image.id) }}
                                >
                                    <Skeleton className="w-full h-full" style={{ borderRadius: 0 }} />
                                </div>
                            )}
                            <Reveal
                                as="img"
                                variant="blur"
                                duration={1.4}
                                // inside the popup only the card opening animates
                                show={props.isPopupOpened ? true : tileShown(image)}
                                delay={delay}
                                onLoad={() => markLoaded(image.id)}
                                onError={() => markLoaded(image.id)}
                                // reserve the tile's height (image's own ratio) so the skeleton has a size before load
                                style={!props.isPopupOpened && image.width && image.height ? { aspectRatio: `${image.width} / ${image.height}` } : undefined}
                                src={image.urls.regular}
                                alt={image.description}
                                className="w-full rounded-none"
                            />

                            <div className="absolute rounded-none inset-0 bg-black/0 w-full h-full group-hover:bg-black/40 duration-100">
                                <div className="flex flex-row gap-2 opacity-0 group-hover:opacity-100 absolute top-2 right-2 duration-100">
                                    {ICONS.map(icon => (
                                        <div
                                            onClick={(e) => {
                                                e.stopPropagation()
                                            }} 
                                            key={icon} className="w-9 h-8 shadow-2xl bg-neutral-200/10 backdrop-blur-lg border border-neutral-200/30 hover:border-none hover:bg-neutral-900/20 duration-200 rounded-none py-1 px-2 flex justify-center items-center">
                                            <img draggable="false" className="h-4 w-5 invert" src={icon} alt="" />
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