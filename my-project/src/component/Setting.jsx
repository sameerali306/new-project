import { useState } from "react";
import Navbar from "./Navbar";

function Setting() {
  const [skills, setSkills] = useState([]);

  const handleChange = (e) => {
    const value = e.target.value;
    const checked = e.target.checked;

    if (checked) {
      // add item
      setSkills([...skills, value]);
    } else {
      // remove item
      setSkills(skills.filter((item) => item !== value));
    }
  };

  const handleSave = () => {
    localStorage.setItem("skills", JSON.stringify(skills));
    alert("Saved!");
  };

  return (
    <>
      <Navbar />
      <div className="setting-container">
        <h1>Account</h1>

        <div className="inner-setting">
          <h1>Notification</h1>
          <p>Manage the notifications</p>
          <hr className="hr" />

          <div className="setting-input">
            <div className="inner-input">
              <h1>Notification</h1>

              <div className="check-box">
                <input
                  type="checkbox"
                  id="Email1"
                  value="Email"
                  checked={skills.includes("Email")}
                  checked={skills}
                  onChange={handleChange}
                />
                <label htmlFor="Email1">Email</label>
              </div>

              <div className="check-box">
                <input
                  type="checkbox"
                  id="Email2"
                  value="Telegram"
                  checked={skills.includes("Telegram")}
                  checked={skills}
                  onChange={handleChange}
                />
                <label htmlFor="Email2">Telegram</label>
              </div>

              <div className="check-box">
                <input
                  type="checkbox"
                  id="Email3"
                  value="Slack"
                  checked={skills.includes("Slack")}
                  checked={skills}
                  onChange={handleChange}
                />
                <label htmlFor="Email3">Slack</label>
              </div>
            </div>
            <div className="inner-input">
              <h1>Messages</h1>

              <div className="check-box">
                <input
                  type="checkbox"
                  id="Email1"
                  value="What's app"
                  checked={skills.includes("What's app")}
                  checked={skills}
                  onChange={handleChange}
                />
                <label htmlFor="Email1">What's app</label>
              </div>

              <div className="check-box">
                <input
                  type="checkbox"
                  id="Email2"
                  value="Text Message"
                  checked={skills.includes("Text Message")}
                  checked={skills}
                  onChange={handleChange}
                />
                <label htmlFor="Email2">Text Message</label>
              </div>

              <div className="check-box">
                <input
                  type="checkbox"
                  id="Email3"
                  value="Telegram"
                  checked={skills.includes("Telegram")}
                  checked={skills}
                  onChange={handleChange}
                />
                <label htmlFor="Email3">Telegram</label>
              </div>
              <div className="check-box">
                <input
                  type="checkbox"
                  id="Email3"
                  value="Slack"
                  checked={skills.includes("Slack")}
                  checked={skills}
                  onChange={handleChange}
                />
                <label htmlFor="Email3">Slack</label>
              </div>
            </div>
          </div>
          <button className="btn-save" onClick={handleSave}>
            Save
          </button>
        </div>
        <div className="inner-setting second">
           <h1>Password</h1>
          <p>Update Password</p>
          <hr className="hr" />

          <div className="inner-input2">
            <input className="input2" type="text" placeholder="Password" />
            <input className="input2" type="text" placeholder="Confirm Password" />
          </div>
            <hr className="hr" />
            <button className="btn-save">
            Update
          </button>
        </div>
      </div>
    </>
  );
}

export default Setting;
