import React from "react";
function Events() {
    const clickMe = () => {
        alert("Button Clicked!");
    }
    const [text, setText] = React.useState("");
    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") {
            alert(`the enter key was pressed, your input is: ${text}`);
        }
    }
    const [isToggleOn , setIsToggleOn]= React.useState(true);
    const handleToggle = () => {
        setIsToggleOn(!isToggleOn);
    }   
    return (
        <div>
            <div> <button onClick={clickMe}>Click Me</button></div>

            <div><label>Press the enter key:</label>
                <input type="text" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={handleKeyDown} />
            </div>
            <div>
                <label>Toggle Button:</label>
                <button onClick={handleToggle}>{isToggleOn ? "ON" : "OFF"}
                </button>
            </div>
        </div>
    );
}

export default Events;