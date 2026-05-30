import loginImage from "../assets/logo.png";
import Sidebar from "./sidebar";

function Navbar() {
    return (
        <>
        <div className="navbar-container">
            <div className="navbar-outer">
                <img src={loginImage} alt="" />
            <h1>Certificate Tracker</h1>
            </div>

            <div className="input">
                <input type="text" placeholder="Search Certificate"/>
                <i class="fa-solid fa-search"></i>
            </div>
        </div>
        <Sidebar/>
        </>
    )
}

export default Navbar
