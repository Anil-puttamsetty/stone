import { useState } from "react";

export default function LoginComponent(props) {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    function Login() {

        if (username === "anil" && password === "anil123") {
            props.setIsLoggedIn(true);
        } else {
            setError("Invalid Username or Password");
        }
    }

    return (
        <div className="bg-light vh-100 d-flex flex-column justify-content-center align-items-center">

            <h1 className="fw-bold mb-2" style={{color:"#1aa39a", fontSize:"60px"}}>
                SA+
            </h1>

            <div
                className="card shadow border-0 p-3"
                style={{width:"400px"}}
            >
                <h2 className="text-center fw-bold">StoneApp</h2>

                <p className="text-center text-muted">
                    Sign in to your account
                </p>

                <div className="mb-3">
                    <label className="fw-bold">Username</label>
                    <input
                        type="text"
                        className="form-control mt-2"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <label className="fw-bold">Password</label>
                    <input
                        type="password"
                        className="form-control mt-2"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                {error && (
                    <div className="alert alert-danger py-2">
                        {error}
                    </div>
                )}

                <button
                    className="btn btn-sm text-white fw-bold"
                    style={{backgroundColor:"#1aa39a"}}
                    onClick={Login}
                >
                    Sign In
                </button>

                <div className="text-end mt-3">
                    <a
                        href="/"
                        className="text-decoration-none"
                        style={{color:"#1aa39a"}}
                    >
                        Forgot Password?
                    </a>
                </div>

                <div className="d-flex align-items-center my-4">
                    <hr className="flex-grow-1" />
                    <span className="mx-3 text-muted">OR</span>
                    <hr className="flex-grow-1" />
                </div>

                <button className="btn btn-outline-secondary mb-2">
                    Sign in with Google
                </button>

                <button className="btn btn-outline-secondary">
                    Sign in with Microsoft
                </button>

                <p className="text-center text-muted mt-4 small">
                    By continuing you agree to our License Agreement
                </p>
            </div>
        </div>
    );
}