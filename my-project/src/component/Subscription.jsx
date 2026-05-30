import Card from "./Card";
import Navbar from "./Navbar";
import { useState } from "react";

function Subscription() {
  const [active, setActive] = useState(false);
  return (
    <>
      <Navbar />
      <div className="setting-container">
        <div className="sunscription-container">
          <h1>Ready to Get Started?</h1>
          <p>Choose a plan that suits your business needs</p>
          <div className="toggle-container">
            <h1>Monthly</h1>

            <div
              className={`toggle-switch ${active ? "active" : ""}`}
              onClick={() => setActive(!active)}
            >
              <div className="toggle-circle"></div>
            </div>

            <h1>Yearly</h1>
          </div>
        </div>

        <div className="imported-cards">
          <Card
            heading={"Free"}
            para={"Perfect plan to get started"}
            price={"0"}
            duration={"month"}
            para2={"A free plan grants you access to some cool features."}
            features={[
              { text: "10+ Domains", active: true },
              { text: "5 Workspace", active: true },
              { text: "Admin tools", active: false },
            ]}
          />

          <Card
            heading={"Pro"}
            para={"Perfect plan for professionals!"}
            price={"12"}
            duration={"month"}
            para2={" Start arranging your expenses with cool features of Spend.In."}
            features={[
              { text: "50+ Domains", active: true },
              { text: "20 Workspace", active: true },
              { text: "Admin tools", active: true },
            ]}
          />

          <Card
            heading={"Ultimate"}
            para={"Best suits for great company!"}
            price={"33"}
            duration={"month"}
            para2={"If you a finance manager at big company, this plan is a cool features of Spend.In."}
            features={[
              { text: "Unlimited Domains", active: true },
              { text: "Unlimited Workspace", active: true },
              { text: "100+ Integrations", active: true },
            ]}
          />
        </div>
      </div>
    </>
  );
}

export default Subscription;
