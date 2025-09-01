import React from "react";
import wordsArray from "../../word";
import Languages from "./components/Languages";
import Keyboard from "./components/Keyboard";
import WordGap from "./components/WordGap";

const Main = () => {
  //! collect Random Word
  const [word, setWord] = React.useState(
    wordsArray[Math.floor(Math.random() * 100)]
  );
  function collectRandomWord() {
    setWord(wordsArray[Math.floor(Math.random() * 100)]);
  }
  //! check if you choose a correct letter
  function check(keyID) {
    console.log(keyID);
    word.map((val) => {if(keyID === val)console.log("true")})
  }

  return (
    <>
      <main className="container">
        <Languages />
        <WordGap word={word} />
        <Keyboard check={check}/>
      </main>
    </>
  );
};

export default Main;
