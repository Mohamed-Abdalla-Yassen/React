import React from "react";
import wordsArray from "../../word";
import Languages from "./components/Languages";
import Keyboard from "./components/Keyboard";
import WordGap from "./components/WordGap";
import Confetti from 'react-confetti-boom';

const Main = () => {
  const [attempts, setAttempts] = React.useState(0);
  //?=========================================!
  // function to generate alphabet objects
  function generateAlphabetObjects() {
    const letters = [];

    //! lowercase a-z
    for (let i = 97; i <= 122; i++) {
      // state: none - wrong - true
      letters.push({
        id: String.fromCharCode(i),
        char: String.fromCharCode(i),
        state: "none",
      });
    }
    return letters;
  }

  const [letters, setLetters] = React.useState(generateAlphabetObjects());

  //?=========================================

  //! collect Random Word
  const [word, setWord] = React.useState(
    wordsArray[Math.floor(Math.random() * 100)].map((val) => ({
      char: val,
      state2: false,
    }))
  );
    console.log(word)

  function collectRandomWord() {
    setWord(wordsArray[Math.floor(Math.random() * 100)]);
  }
  //! check if you choose a correct letter
function check(keyID) {
  setWord(prevWord =>
    prevWord.map(letter =>
      letter.char === keyID ? { ...letter, state2: true } : letter
    )
  );

  const isCorrect = word.some(w => w.char === keyID);

  setLetters(prevLetters =>
    prevLetters.map(letter =>
      letter.char === keyID
        ? { ...letter, state: isCorrect ? "true" : "wrong" }
        : letter
    )
  );

  if (!isCorrect) {
    setAttempts(prev => prev + 1);
    setStyledLanguages(prev =>
      prev.map((lang, i) =>
        i === attempts ? { ...lang, eliminated: true } : lang
      )
    );
  }
}

const [hasWin,setHasWin] = React.useState("none") // none - win - lose
React.useEffect(() => {
  if (attempts >= 8) {
    setHasWin("lose");
  } else if (word.every(ele => ele.state2)) {
    setHasWin("win");
  }
}, [attempts, word]);


  function getContrastColor(hex) {
    // نحذف # لو موجود
    hex = hex.replace("#", "");

    // نحول hex إلى RGB
    let r = parseInt(hex.substring(0, 2), 16);
    let g = parseInt(hex.substring(2, 4), 16);
    let b = parseInt(hex.substring(4, 6), 16);

    // معادلة السطوع (relative luminance)
    let brightness = (r * 299 + g * 587 + b * 114) / 1000;

    // لو اللون فاتح → خلي الخط أسود، لو غامق → خلي الخط أبيض
    return brightness > 128 ? "#000000" : "#FFFFFF";
  }

  // ! languages
  const languages = [
    { name: "HTML", color: "#c35a26", eliminated: false },
    { name: "CSS", color: "#3e7de9", eliminated: false },
    { name: "JavaScript", color: "#eef43f", eliminated: false },
    { name: "React", color: "#3adbdf", eliminated: false },
    { name: "TypeScript", color: "#2f89b6", eliminated: false },
    { name: "Node.js", color: "#539035", eliminated: false },
    { name: "Python", color: "#f9d640", eliminated: false },
    { name: "Ruby", color: "#cc342d", eliminated: false },
    { name: "Assembly", color: "#304293", eliminated: false },
  ];

  const [styledLanguages, setStyledLanguages] = React.useState(
    languages.map((lang) => ({
      ...lang,
      textColor: getContrastColor(lang.color),
    }))
  );

  const languagsElements = styledLanguages.map((val, index) => (
    <div
      key={index}
      className="language"
      style={{
        background: val.color,
        color: val.textColor,
      }}
    >
      {val.name}
      <span
        className="eliminated"
        style={{ opacity: val.eliminated ? "1" : "0" }}
      >
        💀
      </span>
    </div>
  ));

//! setup new game 
  function setup(){
    setAttempts(0);
    setLetters(generateAlphabetObjects())
    setHasWin("none")
    setWord(
    wordsArray[Math.floor(Math.random() * 100)].map((val) => ({
      char: val,
      state2: false,
    }))
  );
  setStyledLanguages(
    languages.map((lang) => ({
      ...lang,
      textColor: getContrastColor(lang.color),
    }))
  );
  }




  return (
    <>
      <main className="container">
        {hasWin==="win" && <section className="win">You win! <br />Well done 🎉</section>}
        {hasWin==="win" && <Confetti />}
        {hasWin==="lose" && <section className="lose">Gaame over! <br />You lose! Better start learning Assembly 🙄</section>}
        <Languages languagsElements={languagsElements} />
        <WordGap word={word} />
        <Keyboard letters={letters} check={check} hasWin={hasWin} setup={setup}/>
      </main>
    </>
  );
};

export default Main;
