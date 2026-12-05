import Nav from "../Components/nav"
import Hero from "../Components/hero"
import Footer from "../Components/footer"

const Home = () => {

    return (
        <>
            <div className="px-12 lg:px-30 w-full flex flex-col gap-5 bg-(--bg)">
                <Nav/>
                <Hero/>
            </div>
            <Footer/>
        </>
    )
}


export default Home