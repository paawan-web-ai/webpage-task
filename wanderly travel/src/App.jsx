import Nav from "./components/Nav/Nav";
import Header from "./components/Header/Header";
import "./index.scss";
import React from "react";
import Travel from "./components/Travel/Travel";

const App = () => {
  return (
    <div>
      <Nav />
      <Header />
      <Travel />
    </div>
  );
};

export default App;
