import React from "react";
import { useState } from "react"
import Garage from "./Garage";
interface CarProps {
  model: string;
}

function Car({ model }: CarProps) {
  const [color, selectColor] = useState("red");
  return (
    <div>
      <h1>My car is   {color} {model}</h1>
      <Garage size="small" />
    </div>
  );
}

export default Car;