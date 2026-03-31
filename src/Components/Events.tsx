import React from "react";
function Events() {
    const clickMe = () => {
        alert("Button Clicked!");
    }
    return (
        <div>
            <button onClick={clickMe}>Click Me</button>
        </div>
    );
}
export default Events;