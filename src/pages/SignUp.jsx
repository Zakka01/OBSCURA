import image from "@/assets/sign.jpg"
import { useNavigate } from "react-router"
import { useState } from "react";
import HomeIcon from "@/assets/homeicon.svg"
import Reveal from "@/components/Reveal";


const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PASSWORD_RULES = [
    { id: "length", label: "At least 8 characters", test: (pw) => pw.length >= 8 },
    { id: "upper", label: "At least One uppercase letter", test: (pw) => /[A-Z]/.test(pw) },
    { id: "lower", label: "At least One lowercase letter", test: (pw) => /[a-z]/.test(pw) },
    { id: "number", label: "At least One number", test: (pw) => /\d/.test(pw) },
    { id: "special", label: "At least One special character", test: (pw) => /[^A-Za-z0-9]/.test(pw) },
];



function Field({ label, name, type = "text", placeholder, value, onChange, delay = 0 }) {
    return (
        <Reveal variant="fade" delay={delay} className="flex flex-col gap-2">
            <label htmlFor={name} className="text-sm font-helvetica tracking-tight text-slate-900">
                {label}
            </label>
            <input
                id={name}
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required
                className="h-9 w-full border font-helvetica border-slate-300 px-4 tracking-tight text-xs placeholder:text-neutral-400 focus:border-[#e25706] focus:outline-none"
            />
        </Reveal>
    );
}



function Form() {

    const [emailMessage, setEmailMessage] = useState("")
    const [passwordMessage, setPasswordMessage] = useState("")

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        username: "",
        password: "",
    });


    async function createSignReq() {
        const response = await fetch("http://127.0.0.1:8000/auth/register", {
            method: "POST",
            headers:{
                "Content-Type": "application/json"
            },
            body: JSON.stringify(form)
        })
        
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`)
        }

        return await response.json()
    }


    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };


    const cleanForm = {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        username: form.username.trim(),
        password: form.password.trim(),
    }


    const handleSubmit = async (e) => {
        e.preventDefault();

        setEmailMessage("");
        setPasswordMessage("");

        if (!EMAIL_REGEX.test(cleanForm.email)) {
            setEmailMessage("Enter a valid email, like name@gmail.com.");
            return;
        }

        if (!PASSWORD_RULES.every((rule) => rule.test(cleanForm.password))){
            setPasswordMessage("Use 8+ characters with A–Z, a–z, 0–9, and a symbol (!@#$%^&*).")
            return
        }

        try {
            await createSignReq();
        } catch (err) {
            console.error(err);
        }
    };
    



    return (
        <form
            onSubmit={handleSubmit}
            className="mx-auto flex w-full sm:max-w-[80%] flex-col gap-6 px-6 py-8 sm:p-8 font-mono"
        >

            <Field label="Email Address" name="email" type="email" placeholder="john@gmail.com" delay={0.3} value={form.email} onChange={handleChange} />
            <div className="grid grid-cols-2 gap-4">
                <Field label="First Name" name="firstName" placeholder="John" delay={0.38} value={form.firstName} onChange={handleChange} />
                <Field label="Last Name" name="lastName" placeholder="Doe" delay={0.42} value={form.lastName} onChange={handleChange} />
            </div>
            <Field label="Username" name="username" placeholder="johndoe" delay={0.46} value={form.username} onChange={handleChange} />
            <Field label="Password" name="password" type="password" placeholder="••••••••" delay={0.54} value={form.password} onChange={handleChange} />

            <Reveal variant="fade" delay={0.62} className="flex flex-col gap-4 items-center">
                <button
                    type="submit"
                    className="h-10 w-full cursor-pointer bg-neutral-900 text-sm mt-5 font-bold tracking-wider text-white transition hover:bg-neutral-800"
                    >
                    SIGN UP
                </button>
                <p className="text-[14px] font-helvetica text-neutral-700 tracking-tight">By joining, you agree to the <span className="underline text-neutral-600">Terms</span> and <span className="underline text-neutral-600">Privacy Policy</span></p>
            </Reveal>
        </form>
    );
}


const SignUp = () => {

    const navigate = useNavigate()

    return (
        <>
            <section className="min-h-screen w-full flex flex-col md:flex-row bg-(--bg) overflow-hidden">

                <Reveal variant="clip" duration={1.3} className="relative w-full h-[28vh] md:w-[45%] md:h-screen md:sticky md:top-0 overflow-hidden rounded-none duration-500 bg-neutral-400">
                    <img draggable="false" src={image} className="w-full h-full object-cover" alt="" />
                     <button
                        onClick={() => navigate("/")}
                        className="absolute top-0 right-0 shadow-md m-4 text-sm text-white border border-neutral-50/30 rounded-xs
                                flex flex-row justify-center items-center gap-2 backdrop-blur-sm hover:backdrop-blur-none
                                duration-400 cursor-pointer px-4 py-1 bg-neutral-700/0 font-helvetica tracking-tight">

                        <img src={HomeIcon} className="h-3.5 mb-0.5 invert" alt="" />
                        <span>Go Back</span>
                    </button>
                </Reveal>

                <div className="w-full flex-1 md:flex-none md:w-[55%] overflow-hidden rounded-lg flex flex-col items-center py-12 md:py-20">
                    <div className="flex flex-col items-center gap-5">
                        <Reveal as="h1" delay={0.1} duration={1.2} className="text-neutral-900 font-helvetica text-4xl sm:text-5xl font-bold tracking-tighter">
                            Join Obscura
                        </Reveal>
                        <Reveal as="p" delay={0.2} className="text-xs tracking-tight">Already have an account? <span onClick={() => navigate("/Login")} className="text-neutral-600 underline cursor-pointer">Login</span></Reveal>
                    </div> 
                    <Form/>
                </div>
            </section>
        </>
    )
}

export default SignUp