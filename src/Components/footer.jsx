import un from "@/assets/unsplash.png"


const Footer = () => {

    return (
        <>
            <div className="h-px bg-neutral-200/80 mt-10 w-full" />
           <section className="relative flex h-120 w-full flex-col gap-10 items-center overflow-hidden bg-(--bg) pt-20">

                <div className="flex flex-col items-center gap-3">
                    <img draggable="false" src={un} className="h-7 w-7" alt="" />
                    <p className="text-sm font-helvetica opacity-60">Make something awesome</p>
                </div>

                <h1
                    className="inset-x-0 bottom-0 select-none text-center text-[20rem] font-benton font-black leading-none tracking-tighter whitespace-nowrap text-neutral-400 [mask-image:linear-gradient(to_bottom,black_30%,transparent_75%)]"
                >
                    OBSCURA
                </h1>
            </section>
        </>
    )

}

export default Footer