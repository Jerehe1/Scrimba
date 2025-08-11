import React, { useState } from "react"

export default function Main() {
const [meme, setMeme] = useState({
    topText:"One does not simply",
    bottomText:"Walk into Mordor",
    imageUrl:"http://i.imgflip.com/1bij.jpg",
    id:"0"
})

const [allMemes, setAllMemes] = useState([])

function handleChange(event){
    const {value, name} = event.currentTarget
    setMeme(prevMeme =>({ 
        ...prevMeme,
        [name]: value,
        
    }))
}

React.useEffect(()=>{
    fetch("https://api.imgflip.com/get_memes")
    .then(res=> res.json())
    .then (data =>setAllMemes(data.data.memes))
},[])


function memeGenerator(){
    const Random = Math.floor(Math.random() * allMemes.length)
    const randomMeme = allMemes[Random]

setMeme(prevMeme=> ({
    ...prevMeme,
    imageUrl:randomMeme.url
}))

}



    return (
        <main>
            <div className="form">
                <label>Top Text
                    <input
                        type="text"
                        placeholder="One does not simply"
                        name="topText"
                        onChange={handleChange}
                        value={meme.topText}
                    />
                </label>

                <label>Bottom Text
                    <input
                        type="text"
                        placeholder="Walk into Mordor"
                        name="bottomText"
                        onChange={handleChange}
                        value={meme.bottomText}
                        
                        
                    />
                </label>
                <button onClick={memeGenerator}>Get a new meme image 🖼</button>
            </div>
            <div className="meme">
                <img src={meme.imageUrl} />
                <span className="top">{meme.topText}</span>
                <span className="bottom">{meme.bottomText}</span>
            </div>
        </main>
    )}
