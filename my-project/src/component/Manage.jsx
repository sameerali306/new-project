import Navbar from "./Navbar";
import Icon from "../assets/icon.png";
import { FaCheckCircle } from "react-icons/fa";

function Manage() {
  return (
    <>
      <Navbar />
      <div className="setting-container">
        <div className="manage-container">
          <h1>Current Subscription</h1>

          <div>
            <div className="icon-heading">
              <div className="inner-icon">
                <img src={Icon} alt="" />
                <h1>Pro</h1>
              </div>
              <div>
                <button className="input-box">POPULAR</button>
              </div>
            </div>
            <p className="para2 ">Perfect plan for professionals!</p>
            <div className="card card2">
              <h2>
                $12/ <span>months</span>
              </h2>
            </div>
            <p className="para2 para3">
              For professional only! Start arranging your <br /> expenses with
              our best templates.
            </p>

            <div className="outer">
                <p>
                <FaCheckCircle /> <span>30+ Domains</span>
              </p>
              
              <p>
                <FaCheckCircle /> <span>Unlimited workspace</span>
              </p>
              <p>
                <FaCheckCircle /> <span>Collaborative workspace</span>
              </p>
              <p>
                <FaCheckCircle /> <span>Sharing permission</span>
              </p>
              <p>
                <FaCheckCircle /> <span>Admin tools</span>
              </p>
              <p>
                <FaCheckCircle /> <span>100+ integrations</span>
              </p>
            </div>

            <button className="btn button">Change Plan</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Manage;
