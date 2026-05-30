
import loginImage from "../assets/logo.png";
import { Link } from "react-router-dom";
function Login() {
  return (
    <>
      <div class="container-login">
        <div class="inner-container "></div>
        <div class="login-page">
          <img src={loginImage} alt="login" />
          <h1>Welcome back</h1>
          <p>Enter Your Detailed Below</p>

          <input
            class="input-box "
            type="email"
            placeholder="Enter your Email"
          />
          <input
            class="input-box"
            type="password"
            placeholder="Enter your Password"
          />
          <Link to="/navbar" className="input-box btn">
            Login to your account
          </Link>
        </div>
      </div>
    </>
  );
}

export default Login;
