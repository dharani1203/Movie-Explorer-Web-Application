import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth, googleProvider } from "../../Services/firebaseAuth"; // ◄ Added googleProvider import
import { createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import "./Signup.scss";

const Signup = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const accessToken = userCredential.user.accessToken;
            localStorage.setItem('accessToken', accessToken);

            alert("Signup Successful! Please Login.");
            navigate('/login');
        }
        catch (error) {
            console.error(error);
            alert(error.message);
        }
    }


    async function handleGoogleSignUp() {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            const accessToken = result.user.accessToken;
            localStorage.setItem('accessToken', accessToken);

            alert("Signup Successful with Google!");
            navigate('/home');
        } catch (error) {
            console.error(error);
            alert(error.message);
        }
    }

    return (
        <div className="signup-page-container">
            <div className="signup-card">
                <form onSubmit={handleSubmit} className="signup-form">
                    <h1>SIGNUP HERE</h1>
                    <input
                        type="email"
                        value={email}
                        name='email'
                        className="signup-input"
                        placeholder='Enter Your Email Id'
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        value={password}
                        name='password'
                        className="signup-input"
                        placeholder='Enter Your Password'
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit" className="signup-submit-btn">Signup</button>
                    <button type="button" className="google-signup-btn" onClick={handleGoogleSignUp}>
                        Sign up with Google
                    </button>

                    <p className="signup-footer-text">
                        Already have an account? <Link to='/' className="signup-redirect-link">Login</Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Signup;