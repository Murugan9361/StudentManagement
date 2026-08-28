import React, { useState } from "react";

const Functionality = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");
  const [col, setCol] = useState({});
  const [iseven, setIsEven] = useState(false);

  function handleIncrease() {
    setCount(count + 1);
    if (iseven) {
      setCol({
        color: "red",
      });
     setIsEven(false)
    } else {
      setCol({
        color: "blue",
      });
      setIsEven(true)
  
    }
  }

  return (
    <>
      <h1 style={col}>Count : {count}</h1>
      <button
        onClick={() => {
          handleIncrease();
        }}
      >
        Increase
      </button>

      <h1>Welcome {name || "guest"}</h1>

      <h1>{count == 10 && <h1>You are a special customer of us</h1>}</h1>
    </>
  );
};

export default Functionality;
