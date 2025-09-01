import React from "react";

const Keyboard = ({check}) => {
  // function to generate alphabet objects
  function generateAlphabetObjects() {
    const letters = [];

    //! lowercase a-z
    for (let i = 97; i <= 122; i++) {            // state: none - wrong - true
      letters.push({ id: String.fromCharCode(i), char: String.fromCharCode(i) , state:"none"});
    }

    //! uppercase A-Z
    // for (let i = 65; i <= 90; i++) {
    //   letters.push({ id: i, char: String.fromCharCode(i) });
    // }

    return letters;
  }

  const [letters,setLetters] = React.useState(generateAlphabetObjects());
  const lettersElements = letters.map((val) => (
    <button key={val.id} className="letter" onClick={() => check(val.char)}>
      {val.char}
    </button>
  ));
  return (
    <>
      <div className="Keyboard">{lettersElements}</div>
    </>
  );
};

export default Keyboard;
