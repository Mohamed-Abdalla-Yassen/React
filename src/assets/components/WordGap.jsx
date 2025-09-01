import React from "react";

const WordGap = (props) => {
    
  const word = props.word.map((val,index) => {
    const style = val.state2 ? "white" : "transparent";
    return <div key={index} 
    style={{color:style}}
   className="gap">{val.char}</div>});




  return <div className="WordGap">{word}</div>;
};

export default WordGap;
