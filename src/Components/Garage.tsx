import React from "react";

interface GarageProps {
  size: string;
}

function Garage({size}: GarageProps) {
  return (
    <>                  
        <p>Who lives in my {size} Garage?</p>
    </>
  );
}

export default Garage;