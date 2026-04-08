import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [otp, setOtp] = useState('');
    const [showOTP, setShowOTP] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login, verifyOTP } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {

        e.preventDefault();
        setLoading(true);
        setError('');

        try {

            if (!showOTP) {

                const data = await login(email, password);

                if (data.role === 'admin') navigate('/admin');
                else navigate('/dashboard');

            } else {

                const data = await verifyOTP(email, otp);

                if (data.role === 'admin') navigate('/admin');
                else navigate('/dashboard');

            }

        } catch (err) {

            if (err.needsVerification) {

                setShowOTP(true);
                setError('Account not verified. A new OTP has been sent to your email.');

            } else {

                setError(err.message || err);

            }

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 px-4">

            <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-2xl border border-gray-100">

                {/* HEADER */}

                <div className="text-center mb-8">

                    <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
                        Welcome Back
                    </h2>

                    <p className="text-gray-500">
                        Sign in to your Eventora account
                    </p>

                </div>

                {/* ERROR MESSAGE */}

                {error && (

                    <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-center border border-red-200">
                        {error}
                    </div>

                )}

                {/* FORM */}

                <form onSubmit={handleSubmit} className="space-y-5">

                    {!showOTP ? (

                        <>

                            <div>

                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-black focus:border-black outline-none transition"
                                />

                            </div>

                            <div>

                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    Password
                                </label>

                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-black focus:border-black outline-none transition"
                                />

                            </div>

                        </>

                    ) : (

                        <div>

                            <p className="text-sm text-yellow-700 bg-yellow-50 p-3 mb-4 rounded-lg border border-yellow-200">
                                Your account is not verified. Enter OTP sent to your email.
                            </p>

                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Enter OTP
                            </label>

                            <input
                                type="text"
                                required
                                maxLength="6"
                                placeholder="6-digit code"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-black text-center font-bold tracking-widest text-lg"
                            />

                        </div>

                    )}

                    {/* BUTTON */}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-black text-white font-bold py-3 rounded-xl hover:bg-gray-900 transition shadow-md"
                    >

                        {loading
                            ? 'Processing...'
                            : showOTP
                            ? 'Verify OTP & Log In'
                            : 'Sign In'}

                    </button>

                </form>

                {/* REGISTER LINK */}

                <p className="text-center mt-6 text-gray-600">

                    Don't have an account?{' '}

                    <Link
                        to="/register"
                        className="text-black font-bold hover:underline"
                    >
                        Sign Up
                    </Link>

                </p>

            </div>

        </div>

    );

};

export default Login;