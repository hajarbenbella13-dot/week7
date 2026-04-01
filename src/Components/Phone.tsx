import React from "react";

function Phone() {

   const [brand] = React.useState("Samsung");
   const [model] = React.useState("Galaxy S20");
   const [color] = React.useState("black");
   const [year] = React.useState(2020);
   const [changeColor , setChangeColor] = React.useState(color);
   const handleChangeColor = () => {
    setChangeColor(changeColor === "black" ? "red" : "black");
   }


    return (
        <>

<div><h1>My phone is a :{brand} </h1></div>
<div><p>it is a {color} {model} form {year}</p></div>
<div><button onClick={handleChangeColor}>Change Color</button></div>
        </>

    );

}
export default Phone;