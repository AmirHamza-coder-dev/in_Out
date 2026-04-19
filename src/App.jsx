import React from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./Component/Layout";
import Home from "./Pages/Home";
import CreateAccount from "./Component/CreateAccount";
import UserAdd from "./Component/UI/UserAdd";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="account" element={<CreateAccount />} />
          <Route path="user" element={<UserAdd />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
};

export default App;