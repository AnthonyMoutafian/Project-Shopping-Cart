import React, { useState } from "react";
import {BrowserRouter} from "react-router-dom";
import Routers from "./Router/Routers";
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

export default function App() {
  
  return (
    <BrowserRouter>  
      <Routers />  
    </BrowserRouter>
  );
};
