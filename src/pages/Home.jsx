import Nav from "@/components/Nav"
import Hero from "@/components/Hero"
import Footer from "@/components/Footer"

const Home = () => {

    return (
        <>
            <div className="px-5 sm:px-12 lg:px-30 w-full max-w-[2400px] mx-auto flex flex-col gap-5 bg-(--bg)">
                <Nav/>
                <Hero/>
            </div>
            <Footer/>
        </>
    )
}


export default Home