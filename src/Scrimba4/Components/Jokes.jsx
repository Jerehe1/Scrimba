import React from "react";
export default function Jokes(props) {

const [isShow, setIsShown]= React.useState(false)

function toggleclick(){
    setIsShown(prev => !prev)
}

    return (
        <div className="joke-main">
            <h1 className="setup">{props.setup}</h1>
            <button onClick={toggleclick}>{isShow ? "Hide Punchline" : "Reveal Punchline"} </button>
            {isShow && <h1 className="punchline">{props.punchline}</h1>}
            <hr />
        </div>
    )
}

