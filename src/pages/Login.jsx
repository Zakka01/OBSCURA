import { useRef, useState } from "react";
import { useNavigate } from "react-router";
import LoginImage from "@/assets/LoginImage.jpg"
import HomeIcon from "@/assets/homeicon.svg"
import Reveal from "@/components/Reveal";

const PASSWORD_RULES = [
    { id: "length", label: "At least 8 characters", test: (pw) => pw.length >= 8 },
    { id: "upper", label: "At least One uppercase letter", test: (pw) => /[A-Z]/.test(pw) },
    { id: "lower", label: "At least One lowercase letter", test: (pw) => /[a-z]/.test(pw) },
    { id: "number", label: "At least One number", test: (pw) => /\d/.test(pw) },
    { id: "special", label: "At least One special character", test: (pw) => /[^A-Za-z0-9]/.test(pw) },
];


const Login = () => {

    const navigate = useNavigate()
    const [userEmail, setUserEmail] = useState("")
    const [userPassword, setUserPassword] = useState("")
    const [message, setMessage] = useState("")

    const emailRef = useRef()
    const passwordRef = useRef()

    const setFormValues = (emailValue, passwordValue) => {
        setUserEmail(emailValue)
        setUserPassword(passwordValue)
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!userPassword){
            setMessage("")
            return
        }

        const failedTest = PASSWORD_RULES.find((rule) => !rule.test(userPassword))

        if (failedTest) {
            setMessage(`Use 8+ characters with A–Z, a–z, 0–9, and a symbol (!@#$%^&*).`) 
            return;
        }
        console.log("Submitting:", userPassword);
    }


   
    return (
        <>
         <section className="min-h-screen w-full flex flex-col-reverse md:flex-row bg-(--bg) overflow-hidden">
                <div className="w-full flex-1 md:flex-none md:w-[55%] overflow-hidden rounded-lg flex flex-col items-center justify-center gap-10 py-12 md:py-10">
                    <div className="flex flex-col items-center gap-5">
                        <Reveal as="h1" delay={0.1} duration={1.2} className="text-neutral-900 font-helvetica text-4xl sm:text-5xl font-bold tracking-tighter">
                            Welcome Back
                        </Reveal>
                        <Reveal as="p" delay={0.2} className="text-xs tracking-tight">Don’t have an account? <span onClick={() => navigate("/Signup")} className="text-neutral-600 underline cursor-pointer">Join</span></Reveal>
                    </div> 
                    <form className="space-y-6 w-full max-w-[88%] sm:max-w-[70%]" method="POST" onSubmit={handleSubmit}>
                            <Reveal variant="fade" delay={0.3} className="">
                                <label
                                    htmlFor="email"
                                    className=" text-slate-900 font-medium text-[13px] tracking-tight inline-block"
                                    >
                                    Email Address
                                </label>
                                <input
                                    ref={emailRef}
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="john@gmail.com"
                                    required
                                    className="px-4 h-9 text-[13px] text-slate-900 rounded-none w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-orange-600 duration-300"
                                />
                            </Reveal>

                            <Reveal variant="fade" delay={0.38}>
                                <label
                                    htmlFor="password"
                                    className=" text-slate-900 font-medium text-[13px] tracking-tight inline-block"
                                    >
                                    Password
                                </label>
                                <input
                                    ref={passwordRef}
                                    type="password"
                                    id="password"
                                    name="password"
                                    placeholder="••••••••"
                                    minLength="8"
                                    required
                                    className="px-4 h-9 text-[13px] text-slate-900 rounded-none w-full outline-1 -outline-offset-1 outline-slate-300 focus:outline-orange-600 duration-300"
                                />
                                {message && (<small className="text-[12px] text-red-700 tracking-tight">{message}</small>)}

                            </Reveal>

                            <Reveal variant="fade" delay={0.46} className="flex items-start flex-wrap gap-2">
                                <label className="flex items-center group has-[input:checked]:text-slate-100 ml-1">
                                <input
                                    id="remember"
                                    name="remember"
                                    type="checkbox"
                                    // required
                                    className="sr-only"
                                />
                                {/* Custom box */}
                                <span
                                    className="flex h-4 w-4 shrink-0 items-center justify-center outline-1 outline-slate-300 dark:outline-neutral-900
                                                group-has-[input:checked]:bg-neutral-900
                                                group-has-[input:checked]:outline-nebg-neutral-900
                                                group-focus-within:outline-2
                                                group-focus-within:outline-nebg-neutral-900"
                                    aria-hidden="true"
                                >
                                    {/* Checkmark */}
                                    <svg
                                    className="size-3 text-white opacity-0 group-has-[input:checked]:opacity-100"
                                    viewBox="0 0 12 10"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    >
                                    <path d="M1 5l3 3 7-7" />
                                    </svg>
                                </span>

                                <span className="ml-2 text-[14px] text-neutral-900 tracking-tight">
                                    Remember me
                                </span>
                                </label>

                                <a
                                    href="#"
                                    className="ml-auto text-[14px] tracking-tight font-medium text-neutral-800 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-netext-neutral-800 rounded"
                                    >
                                    Forgot password?
                                </a>
                            </Reveal>

                            <Reveal as="button" variant="fade" delay={0.54}
                                onClick={() => setFormValues(emailRef.current?.value, passwordRef.current?.value)}
                                type="submit"
                                className="h-10 w-full font-mono cursor-pointer bg-neutral-900 text-sm mt-5 font-bold tracking-wider text-white transition hover:bg-neutral-800"
                            >
                                SIGN IN
                            </Reveal>

                    </form>
                </div>

                <Reveal variant="clip" duration={1.3} className="w-full h-[32vh] md:w-[45%] md:h-screen md:sticky md:top-0 overflow-hidden rounded-none duration-500 bg-neutral-400">
                    <button
                        onClick={() => navigate("/")}
                        className="absolute m-4 shadow-md text-sm text-white border border-neutral-50/30 rounded-xs
                                flex flex-row justify-center items-center gap-2 backdrop-blur-xs hover:backdrop-blur-none
                                duration-400 cursor-pointer px-4 py-1 bg-neutral-700/0 font-helvetica tracking-tight">

                        <img src={HomeIcon} className="h-3.5 invert" alt="" />
                        <span>Go Back</span>
                    </button>
                    <img draggable="false" src={LoginImage} className="w-full h-full object-cover" alt="" />
                </Reveal>

            </section>
        </>

)};

export default Login;
