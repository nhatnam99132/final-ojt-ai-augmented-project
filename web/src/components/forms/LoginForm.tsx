import React, { useRef, useState, useEffect  } from "react";
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { login as loginAction } from '../../features/auth/authSlice';
import { AuthData } from "../../interfaces/AuthInterface";

// LoginForm component
const LoginForm: React.FC = () => {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const usernameRef = useRef<HTMLInputElement>(null);

  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth.auth);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const basicAuth = btoa(`${username}:${password}`);
    const credential: AuthData = {
      username,
      token: `Basic ${basicAuth}`
    }
    dispatch(loginAction(credential));
    console.log('Login');
  };


  useEffect(() => {
    if (usernameRef.current) {
      usernameRef.current.focus(); // Focus the username input
    }
  }, []);


  return (
    <div className="container mt-5">
      {auth === null && (
        <form onSubmit={handleSubmit} className="card p-4">
          <h2 className="mb-4">Login</h2>
          <div className="form-group">
            <label htmlFor="username">Username:</label>
            <input
              id="username"
              type="text"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              ref={usernameRef}
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              id="password"
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)} // Update password state
            />
          </div>
          <button type="submit" className="btn btn-primary mt-3">Login</button>
        </form>
      )}
    </div>
  );
};

export default LoginForm;