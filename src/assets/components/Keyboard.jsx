import React from "react";

const Keyboard = ({ letters , check , hasWin , setup}) => {
  const lettersElements = letters.map((val) => {
    const style = val.state === "true" ? "green" : val.state === "wrong" ? "red" : "#eeb223";
    return(
    <button key={val.id} className="letter" onClick={() => check(val.char)} style={{background:style}}>
      {val.char}
    </button>
  )});
  return (
    <>
      <div className="Keyboard">{lettersElements}</div>
      {(hasWin === "win" || hasWin === "lose") && <button className="newGame" onClick={setup}>New Game</button>}
    </>
  );
};

export default Keyboard;
