import { useState } from "react"
import { Link } from "react-router-dom"


import { useNavigate } from "react-router-dom"

import { useSelector, useDispatch } from "react-redux"
import { LoginFetch } from "../Redux/Slices/authSlice"


export default function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error2, setError] = useState("")

    const navigate = useNavigate()
    const dispatch = useDispatch()

    const { user, loading, error: loginError } = useSelector((state) => state.USER)

    async function handlelogin() {

        setError("")

        if (email.trim() === "") {
            setError("Pls Enter Your Email")
        } else if (password.trim() === ("")) {
            setError("Pls Enter Your Password")
        } else {
            const LoginUserData = {
                email: email,
                password: password
            }
            const res = await dispatch(LoginFetch(LoginUserData));
            if (LoginFetch.fulfilled.match(res)) {
                localStorage.setItem("user", JSON.stringify(res.payload));
                navigate("/products")
            }

        }
    }

    return (
        <>
            <div className="min-h-screen bg-white flex justify-center items-center px-4">

                <div className="w-full max-w-md border border-black rounded-xl p-8">

                    <h1 className="text-3xl font-bold text-black text-center mb-8 italic">
                        Login
                    </h1>

                    <div className="flex flex-col gap-5">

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
                            placeholder="Enter Your Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <button
                            className="w-full border border-black bg-black text-white rounded-lg p-3 font-semibold hover:bg-white hover:text-black transition duration-300 disabled:opacity-50"
                            onClick={handlelogin}
                            disabled={loading}
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>

                        <h3 className="text-red-600 text-sm text-center">
                            {error2 || loginError}
                        </h3>

                        <p className="text-center text-black text-sm">
                            Don't have an account?{" "}
                            <Link
                                className="font-bold underline hover:text-gray-500"
                                to="/register"
                            >
                                Create Account
                            </Link>
                        </p>

                    </div>
                </div>
            </div>

        </>
    )
}