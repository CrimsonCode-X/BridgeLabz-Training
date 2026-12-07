import Navbar from './components/navbar.jsx'

function Navbar(){
    return(
        <>
        <div classname="nav">
            <div classname="logo">
                <h1>Shoply</h1>
            </div>

            <div classname="nav-links">
                <ul>
                    <li><a>Home</a></li>
                    <li><a>About</a></li>
                    <li><a>Contact</a></li>
                    <li><a>Services</a></li>
                </ul>
            </div>
        </div>
        </>
    )
}

export default Navbar;