import logo from '../images/globe.png'

export default function Header(){
    return(
        <header className='head-container'>
                <img className='head-img' src={logo} alt="logo" />
                <h1 className='head-txt'>My travel journal</h1>  
        </header>
    )
}