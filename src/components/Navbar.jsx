import Reactimg from "../assets/Group.png"

export default function Navbar(){
  return(
    <header>
    <nav className='navvy'>
      <img src={Reactimg} alt="React_img" />
      <span>ReactFacts</span>
    </nav>
    </header>
  )
}