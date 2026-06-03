import { useState } from "react";

function Todo() {
  const [show, setShow] = useState(true);

  const handledelete = () => {
    setShow(false);
  };

  return (
    <div className="container">
      <div className="main-container">
        <div className="content">
          <h1>Todo list</h1>
          <i className="fa-solid fa-plus add"></i>
        </div>

        {show && (
          <div className="item-content">
            <p>hi i am sameer ali</p>
            <div className="icons">
              <i className="fa-solid fa-trash-can" onClick={handledelete}></i>
              <i className="fa-solid fa-pen"></i>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Todo;