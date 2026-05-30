
import { FaExclamationTriangle, FaFirstAid, FaHeartbeat } from "react-icons/fa";
import Card2 from "./card2"
import Navbar from "./Navbar"
import { BiPodcast } from "react-icons/bi";
import Chart from "./chart";
import Tables from "./Tables";


function Dashboard() {
    return (
        <>
        <Navbar/>
        <div className="setting-container">
            <Card2 icon={<BiPodcast style={{ fontSize: '30px', color: 'white' }} />} amount={200} paragraph={"Wild Card"}/>
            <Card2 style={{    backgroundColor: 'rgb(28, 191, 104)'}} icon={<FaFirstAid style={{ fontSize: '30px', color: 'white' }} />} amount={100} paragraph={"Healthy Card"}/>
            <Card2 style={{backgroundColor: 'rgb(255, 82, 82)'}} icon={<FaHeartbeat  style={{ fontSize: '30px', color: 'white' }} />} amount={100} paragraph={"Critical Card"}/>
            <Card2 style={{backgroundColor: 'rgb(255, 195, 78)'}} icon={<FaExclamationTriangle style={{ fontSize: '30px', color: 'white' }} />} amount={300} paragraph={"Warning Card"}/>

            <div className="graph-container">
                <div className="outer-graph">
                    <div className="graph">
                        <Chart/>
                    </div>
                    <div className="graph">
                       <Chart/>
                    </div>
                </div>
                <div className="graph-2">
                    <p>loading...</p>

                    <div className="side-container">
                        <div className="boxx">
                            <div className="health"></div>
                            <h7>Healthy Certs</h7>
                        </div>
                        <div className="number">400</div>
                    </div>
                    <div className="side-container">
                        <div className="boxx">
                            <div className="expired"></div>
                            <h7>Expired Cart</h7>
                        </div>
                        <div className="number">400</div>
                    </div>
                    <div className="side-container">
                        <div className="boxx">
                            <div className="critical"></div>
                            <h7>Critical cart</h7>
                        </div>
                        <div className="number">400</div>
                    </div>
                    <div className="side-container">
                        <div className="boxx">
                            <div className="warning"></div>
                            <h7>Warning Cart</h7>
                        </div>
                        <div className="number">400</div>
                    </div>
                </div>
            </div>
            <Tables/>
            
            
        </div>
        </>
    )
}

export default Dashboard
