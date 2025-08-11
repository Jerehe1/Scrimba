
import Header from "./components/Header"
import Entry from "./components/Entry"
import data from "./data"

export default function App(){
    const dataElement = data.map((info) =>{
        return(
        <Entry
        key = {info.id} 
        {...info}
        />
        )
    })
    
    return(
        <>
        <Header />
        <main className="container">
        {dataElement}
        </main>
        </>
    )
}