

import { FaCheckCircle } from "react-icons/fa";

function Card({
  heading,
  para,
  price,
  duration,
  para2,
  
}) {
  return (
    <div className="card">

      <h1>{heading}</h1>

      <p>{para}</p>

      <h2>
        ${price} <span>/{duration}</span>
      </h2>

      <p>{para2}</p>
       <div className="outer outer1">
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

      <button>Clicked me</button>

    </div>
  );
}

export default Card;
