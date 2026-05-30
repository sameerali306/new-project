import Navbar from "./Navbar";
import profile from "../assets/user.jpg";

function Profile() {
  return (
    <>
      <Navbar />
      <div className="setting-container">
        <div className="profile-container">
          <div className="box1">
            <div className="inner-box1">
                <img src={profile} alt="" />
            </div>
            <div className="inner-box2">
              <h1>Sameer Aly</h1>
              <p>Khomer Gilgit</p>
              <hr className="hr" />
              <h3 className="para">Edit profile</h3>
            </div>
          </div>
          <div className="box2">
            <div className="inner-setting ">
              <h1>Profile</h1>
              <p>The information can be edited</p>
              <hr className="hr" />
              

              <div className="box2-inner">
                <div className="inputs">
                    <input className="input2 boz" type="text" placeholder="First Name" />
                    <input className="input2 boz" type="text" placeholder="Email" />
                    <input className="input2 boz" type="text" placeholder="Country" />
                </div>
                <div className="inputs">
                    <input className="input2" type="text" placeholder="Last Name" />
                    <input className="input2" type="text" placeholder="Phone" />
                    <input className="input2" type="text" placeholder="Select State" />
                </div>
                
              </div>
              <hr className="hr" />
              <button className="btn-save update">
            Save Detail
          </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Profile;
