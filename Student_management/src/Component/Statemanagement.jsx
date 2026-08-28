import React, { useState } from "react";
import img from '../assets/react.svg'

const Statemanagement = () => {
  const [count, setCount] = useState(0);

  function handleIncrease() {
    setCount(count + 1);
  }
  function handleDecrease() {
    setCount(count - 1);
  }

  return (
    <>
      <h1>Count : {count}</h1>
      <button
        onClick={() => {
          handleIncrease();
        }}
      >
        Increase
      </button>
      <button
        onClick={() => {
          handleDecrease();
        }}
      >
        Decrease
      </button>
      <button onClick={()=>{setCount(0)}}>reset</button>
      <img src={img} alt="" />
    </>
  );
};

export default Statemanagement;
