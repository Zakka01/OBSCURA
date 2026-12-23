import un from "@/assets/unsplash.png"
import Reveal from "./Reveal"


const Footer = () => {

    return (
        <>
            <div className="h-px bg-neutral-200/80 mt-10 w-full" />
           <section className="relative flex h-[calc(13rem+15vw)] lg:h-120 w-full flex-col gap-10 items-center overflow-hidden bg-(--bg) pt-20">

                <div className="flex flex-col items-center gap-3">
                    <Reveal as="img" amount={0} duration={0.8} draggable="false" src={un} className="h-7 w-7" alt="" />
                    <Reveal as="p" amount={0} duration={0.8} delay={0.05} className="text-sm font-helvetica opacity-60">Make something awesome</Reveal>
                </div>

                <Reveal
                    as="h1"
                    amount={0}
                    duration={1}
                    delay={0.1}
                    className="inset-x-0 bottom-0 select-none text-center text-[min(20rem,19.5vw)] font-benton font-black leading-none tracking-tighter whitespace-nowrap text-neutral-400 [mask-image:linear-gradient(to_bottom,black_30%,transparent_75%)]"
                >
                    OBSCURA
                </Reveal>
            </section>
        </>
    )

}

export default Footer