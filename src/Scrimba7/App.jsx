import React from "react"
import pads from "./pads"
import Pad from "./pad"

export default function App() {
    const [padState, setPadState] = React.useState(pads)

    function toggle(id) {
        setPadState(prevPads =>
            prevPads.map(pad =>
                pad.id === id ? { ...pad, on: !pad.on } : pad
            )
        )
    }

    const buttonElements = padState.map(pad => (
        <Pad 
            key={pad.id} 
            color={pad.color} 
            on={pad.on}
            toggle={() => toggle(pad.id)} 
            id={pad.id} 
        />
    ))

    return (
        <main>
            <div className="pad-container">
                {buttonElements}
            </div>
        </main>
    )
}