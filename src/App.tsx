import React from "react";
import Exercise01 from "./component/Exercise01";
import Exercise02 from "./component/Exercise02";
import Exercise03 from "./component/Exercise03";  
import Parent_Comp from "./component/Parent_Comp";
import Bai05Cha from "./component/Bai05(cha)";
import ListPost from "./component/ListPost";  
import App from "./component/App";


function App() {
  return (
    <div>
      <Exercise01 />
      <hr style={{ margin: '40px 0' }} />
      <Exercise02 />
      <hr style={{ margin: '40px 0' }} />
      <Exercise03 />
      <hr style={{ margin: '40px 0' }} />
      <Parent_Comp />
      <hr style={{ margin: '40px 0' }} />
      <Bai05Cha />
      <hr style={{ margin: '40px 0' }} />
      <ListPost />
      <hr style={{ margin: '40px 0' }} />
      <App />
    </div>
  );
}

export default App;