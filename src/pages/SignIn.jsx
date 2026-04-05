import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { userAuth } from "../auth/AuthContext";

const SignIn = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [errorCode, setErrorCode] = useState("");
    const [loading, setLoading] = useState(false);

    const {session, signInUser, signUpNewUser, checkEmailVerification} = userAuth();
    const navigate =  useNavigate();
    console.log(session);
    console.log(email, password);

    const handleSignIn = async (e) => {
        e.preventDefault();
        setError("");
        setSuccessMessage("");
        setErrorCode("");
        setLoading(true);
        try {
            const result =  await signInUser(email, password);
            if (result.success) {
                console.log("User signed in successfully:", result.data);
                navigate("/");
                return;
            }
            setError(result.error || "Unable to sign in. Please try again.");
            setErrorCode(result.code || "");
        } catch (error) {
            setError(error.message);
            setErrorCode("");
        } finally {
            setLoading(false);
        }
    };

    const handleCreateAccount = async () => {
        setError("");
        setSuccessMessage("");
        setErrorCode("");
        setLoading(true);
        try {
            const result = await signUpNewUser(email, password);
            if (result.success) {
                setSuccessMessage(result.message || "Account created. Verify your email before signing in.");
                return;
            }
            setError(result.error || "Unable to create account. Please try again.");
            setErrorCode(result.code || "");
        } catch (error) {
            setError(error.message || "Unable to create account.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (session) {
            navigate("/");
        }
    }, [session, navigate]);

    useEffect(() => {
        if (errorCode !== "auth/email-not-verified") {
            return undefined;
        }

        const intervalId = setInterval(async () => {
            const result = await checkEmailVerification();
            if (result.success && result.verified) {
                navigate("/");
            }
        }, 3000);

        return () => clearInterval(intervalId);
    }, [errorCode, checkEmailVerification, navigate]);


    return (
    <div className="relative min-h-screen overflow-hidden bg-zinc-950 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(16,185,129,0.18),_transparent_40%),radial-gradient(circle_at_bottom_left,_rgba(6,182,212,0.18),_transparent_35%)]" />
        <div className="relative flex min-h-screen items-center justify-center px-6 py-12 lg:px-8">
            <div className="w-full max-w-md rounded-[2rem] border border-emerald-500/10 bg-zinc-950/80 p-10 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
                <div className="text-center">
                    <img src="/public/images/logo.png" alt="ORIGINALS Printing Co." className="mx-auto h-20 w-20 rounded-full border border-emerald-500/20 bg-zinc-900 p-2" />
                    <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-zinc-50">Welcome back</h2>
                    <p className="mt-3 text-sm text-zinc-400">Sign in to continue to Originals Printing Co.</p>
                </div>

                <form onSubmit={handleSignIn} className="mt-10 space-y-6">
                    <button type="button" className="absolute top-6 right-6 text-zinc-400 hover:text-zinc-100 text-lg" onClick={() => navigate("/")}>
                    &times; 
                </button>

                {/* inputs */}
                <div className="flex flex-col py-4">
                    
                    {/* email */}
                    <div>
                        <label htmlFor="email" className="block text-sm/6 font-medium text-gray-100">Email address</label>
                        <div className="mt-2">
                            <input onChange={(e) => setEmail(e.target.value)} className="block w-full rounded-3xl border border-zinc-800 bg-zinc-900/80 px-3 py-3 text-base text-white shadow-sm shadow-black/20 placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 sm:text-sm" type="email" required autoComplete="email" placeholder="sample@gmail.com" />
                        </div>
                    </div>

                    {/* password */}
                    <div>
                        <div className="flex items-center justify-between">
                            <label htmlFor="password" className="block text-sm/6 font-medium text-gray-100">Password</label>
                            <div className="text-sm">
                                <a href="#" className="font-semibold text-emerald-400 hover:text-emerald-300">Forgot password?</a>
                            </div>

                        </div>
                        <div className="mt-2 relative">
                            <input onChange={(e) => setPassword(e.target.value)} className="block w-full rounded-3xl border border-zinc-800 bg-zinc-900/80 px-3 py-3 pr-10 text-base text-white shadow-sm shadow-black/20 placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 sm:text-sm" type={showPassword ? "text" : "password"} required autoComplete="current-password" 
                            placeholder="Sample@123" />
                            <button
                                type="button"
                                onClick={() => setShowPassword((prev) => !prev)}
                                className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-300 hover:text-white"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.5a10.523 10.523 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 1-4.243-4.243m4.242 4.242L9.88 9.88" />
                                    </svg>
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.964-7.178Z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>

                    
                    <div className="mt-6">
                        <button className="flex w-full justify-center rounded-3xl bg-emerald-500 px-3 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60" type="submit" disabled={loading} >
                            {loading ? "Please wait..." : "Sign in"}
                        </button>
                    </div>
                    {errorCode === "auth/invalid-credential" && email && password && (
                        <div className="mt-2">
                            <button
                                type="button"
                                onClick={handleCreateAccount}
                                disabled={loading}
                                className="flex w-full justify-center rounded-md border border-amber-500 px-3 py-1.5 text-sm/6 font-semibold text-amber-400 hover:bg-amber-500/10 disabled:opacity-60"
                            >
                                Create account with this email
                            </button>
                        </div>
                    )}
                    {successMessage && <p className="text-green-400 text-center mt-4">{successMessage}</p>}
                    {error && <p className="text-red-600 text-center mt-4">{error}</p>}
                </div>
                <p className="mt-6 text-center text-sm text-zinc-400">
                    Don't have an account?{' '}
                    <Link to="/signup" className="font-semibold text-emerald-400 hover:text-emerald-300">
                        Sign up here!
                    </Link>
                </p>
            </form>
            </div>
        </div>
    </div>
    );
};

export default SignIn;