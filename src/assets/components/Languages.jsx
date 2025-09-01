// ! languags component
//create array of languages

import React from "react";

const Languages = () => {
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

  // مثال
  const languages = [
    { name: "HTML", color: "#c35a26" },
    { name: "CSS", color: "#3e7de9" },
    { name: "JavaScript", color: "#eef43f" },
    { name: "React", color: "#3adbdf" },
    { name: "TypeScript", color: "#2f89b6" },
    { name: "Node.js", color: "#539035" },
    { name: "Python", color: "#f9d640" },
    { name: "Ruby", color: "#cc342d" },
    { name: "Assembly", color: "#304293" },
  ];

  const styledLanguages = languages.map((lang) => ({
    ...lang,
    textColor: getContrastColor(lang.color),
  }));

  const languagsElements = styledLanguages.map((val, index) => (
    <div key={index} className="language" style={{
        background: val.color,
        color: val.textColor
    }}>
      {val.name}
      <span className="elimanated">💀</span>
    </div>
  ));
  return (
    <>
      <div className="AllLanguages">{languagsElements}</div>
    </>
  );
};

export default Languages;
