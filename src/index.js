//import React from "react";

import ReactDOM from "react-dom/client";

//import style.css
import "./style.css";

import Navbar from "./component/Navbar";
import Categories from "./component/Categories";
import Saleimg from "./component/Saleimg";
import Recommended from "./component/Recommended";
import Topic from "./component/Topic";
import Popular from "./component/Popular";
import Footer from "./component/Footer";

// import index.html
const root =ReactDOM.createRoot(document.getElementById("root"));


root.render(
  <div>
    <Navbar></Navbar>
    <Categories></Categories>
    <Saleimg></Saleimg>
    <Recommended></Recommended>
    <Topic></Topic>
    <Popular></Popular>
    <Footer></Footer>
  </div>
);
