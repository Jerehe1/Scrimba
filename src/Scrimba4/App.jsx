
import Jokes from "./Components/Jokes"
import jokesData from "./jokesData"

export default function App() {
    const jokeElements = jokesData.map((joke, index) => {
        return <Jokes
        key={index} //
         setup={joke.setup}
        punchline={joke.punchline} />

    })
    return (
      <main>
        {jokeElements}
      </main>
    )
}
