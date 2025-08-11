import Contacts from "./Components/Contacts"


function App() {
    return (
        <div className="contacts">
            <Contacts
            img="images/mr-whiskerson.png"
            name="Mr. Whiskerson"
            phoneNum="(212) 555-1234"
            email="mr.whiskaz@catnap.meow" />
            <Contacts
             img="images/fluffykins.png"
            name="Fluffykins"
            phoneNum="(212) 555-2345"
            email="fluff@me.com<" />
            <Contacts
             img="images/felix.png"
            name="Felix"
            phoneNum="(212) 555-4567"
            email="thecat@hotmail.com" />
            <Contacts
             img="images/pumpkin.png"
            name="Pumpkin"
            phoneNum="(0800) CAT KING"
            email="pumpkin@scrimba.com" />
        </div>
    )
}

export default App