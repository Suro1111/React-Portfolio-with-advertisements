import { useEffect, useState } from "react";

//* css
import style from "./Reklam.module.css";

export const Reklam = () => {
  let [bool, setBool] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setBool(true);
    }, 5e2);
  }, []);
  const closeReklam = () => {
    setBool(false);
    setTimeout(() => {
      open(
        "https://totogaming.am/",
        "_blank",
        "top=400, left=100, width=300, height=400"
      );
    }, 1e3);
  };
  return (
    <div className={bool ? style.reklam : `${style.reklam} ${style.open}`}>
      <img
        src="https://cdn-pl.totogaming.am/plat/prd/CMS/2/Web_Content/Banners/thumbnail%20ARM_20250526035500528.webp"
        alt="img"
      />
      <button onClick={closeReklam}>x</button>
    </div>
  );
};
