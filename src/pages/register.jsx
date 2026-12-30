import { useState } from "react";

import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import { RegisteringUser } from "../Redux/Slices/authSlice";
import { useDispatch, useSelector } from "react-redux";



export default function Register() {


    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { loading, error } = useSelector((state) => state.USER)

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [pass1, setPass1] = useState("")
    const [pass2, setPass2] = useState("")

    const [error2, setError2] = useState("")


    async function regsiter() {
        setError2("")

        if (name.trim() === "") {
            setError2("Pls Enter Your Name")
        } else if (email.trim() === "" || !email.includes("@gmail.com")) {
            setError2("Pls Enter Valid Email")
        } else if (pass1.length < 8) {
            setError2("Password Will Be 8 Character")
        } else if (pass1 !== pass2) {
            setError2("Passwords do not match")
        } else {
            const UserData = {
                name: name,
                email: email,
                password: pass2,
                cart:[]
            };
            const res = await dispatch(RegisteringUser(UserData));
            if (RegisteringUser.fulfilled.match(res)) {
                localStorage.setItem("user", JSON.stringify(res.payload));
                navigate("/products")
            }



        }
    }

    return (
        <>
            <div className="min-h-screen bg-white flex justify-center items-center px-4 py-8">

                <div className="w-full max-w-md border border-black rounded-xl p-8">

                    <h1 className="text-3xl font-bold text-black text-center mb-8 italic">
                        Registration
                    </h1>

                    <div className="flex flex-col gap-5">

                        <input
                            className="w-full border border-black rounded-lg p-3 text-black outline-none focus:bg-gray-100"
                            type="text"
                            placeholder="Enter Your Name"
                            value={name}
                            onChange={(e) => setName(e.target.value.toUpperCase())}
                        />

                        <input
                            className="w-full border border-black rounded-lg p-3 text-black outline-none focus:bg-gray-100"
                            type="text"
                            placeholder="Enter Your Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value.toLowerCase())}
                        />

                        <input
                            className="w-full border border-black rounded-lg p-3 text-black outline-none focus:bg-gray-100"
                            type="password"
                            placeholder="Create Your Password"
                            value={pass1}
                            onChange={(e) => setPass1(e.target.value)}
                        />

                        <input
                            className="w-full border border-black rounded-lg p-3 text-black outline-none focus:bg-gray-100"
                            type="password"
                            placeholder="Confirm Your Password"
                            value={pass2}
                            onChange={(e) => setPass2(e.target.value)}
                        />

                        <button
                            onClick={regsiter}
                            disabled={loading}
                            className="w-full border border-black bg-black text-white rounded-lg p-3 font-semibold hover:bg-white hover:text-black transition duration-300 disabled:opacity-50"
                        >
                            {loading ? "Registering..." : "Register"}
                        </button>

                        <h3 className="text-red-600 text-sm text-center">
                            {error2 || error}
                        </h3>

                        <p className="text-center text-black text-sm">
                            Already Have An Account?{" "}
                            <Link
                                className="font-bold underline hover:text-gray-500"
                                to="/"
                            >
                                Login
                            </Link>
                        </p>

                    </div>
                </div>
            </div>
        </>
    )

}