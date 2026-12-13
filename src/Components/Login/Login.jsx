import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth, googleProvider } from "../../Services/firebaseAuth"; // ◄ Added googleProvider import
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth'; // ◄ Added signInWithPopup
import "./Login.scss";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const accessToken = userCredential.user.accessToken;
            localStorage.setItem('accessToken', accessToken);

            alert("Successfully Logged in");
            navigate('/home');
        }
        catch (error) {
            console.error(error);
            alert("You have entered wrong credentials");
        }
    }

    // ◄ New Google Login Function Added
    async function handleGoogleSignIn() {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            const accessToken = result.user.accessToken;
            localStorage.setItem('accessToken', accessToken);

            alert("Successfully Logged in with Google");
            navigate('/home');
        } catch (error) {
            console.error(error);
            alert("Google Sign-In failed. Please try again.");
        }
    }

    return (
        <div className="login-page-container">
            <div className="login-card">
                <form onSubmit={handleSubmit} className="login-form">
                    <h1>Login HERE</h1>
                    <input
                        type="email"
                        value={email}
                        name='email'
                        className="login-input"
                        placeholder='Enter Your Email Id'
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        value={password}
                        name='password'
                        className="login-input"
                        placeholder='Enter Your Password'
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit" className="login-submit-btn">Login</button>

                    {/* ◄ New Google Button Added */}
                    <button type="button" className="google-signin-btn" onClick={handleGoogleSignIn}>
                        Continue with Google
                    </button>

                    <p className="login-footer-text">
                        Don't have an account? <Link to='/signup' className="login-redirect-link">Signup</Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Login;