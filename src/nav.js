
function Header(){
    return(
     <header>
    <>
     <div className="logo">
    <img src="https://images.indianexpress.com/2021/01/myntra.png" alt="sorry"/>
     </div>
    <nav>
        <div id="navbar">
        <button>Home</button>
        <button>About</button>
        <button>Contact</button>
        <button>Services</button>
        </div>
    </nav>
    <div className="right"> 
       <input type="search" placeholder="Search Here"></input>
    </div>
    </>
    </header>
)
}

export default Header;