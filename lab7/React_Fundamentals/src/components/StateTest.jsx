import { useState } from "react";

const StateTest = () => {
const [counter, setCounter] = useState(0);

const Increment = () => {
setCounter(counter + 1);
};

const Decrement = () => {
  if(count==0)return;
setCounter(counter - 1);
};


  return (
    <div>
      <h2>Counter: {counter}</h2>
   
      <button style ={{height:"50px", width:"150px",fontsize:"1.5rem",fontWight:"bold"}}onClick={handleClick}>+ {counter}</button>
      <button style ={{height:"50px", width:"150px",fontsize:"1.5rem",fontWight:"bold"}}onClick={handleClick}>- {counter}</button>
       </div>

  );
};

export default MyButton;
