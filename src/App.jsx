import { Header } from "./components/Header/Header";
import { Main } from "./components/Main/Main";
import { Footer } from "./components/Footer/Footer";
import { Top } from "./components/Top/Top";
import { Theme } from "./components/Theme/Theme";

//* css
import "./assets/global/global.css";
import { Reklam } from "./components/Reklam/Reklam";

export const App = () => {
  return (
    <>
      <Header />
      <Main />
      <Footer />
      <Top />
      <Theme />
      <Reklam />
    </>
  );
};
