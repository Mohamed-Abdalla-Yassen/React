import React from "react";

const WordGap = (props) => {
    const style = props.isInWord ? "transparent" : "white"
  const word = props.word.map((val,index) => <div key={index}
   className="gap">{val}</div>);

  return <div className="WordGap">{word}</div>;
};

export default WordGap;
