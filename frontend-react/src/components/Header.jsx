import Botton from "./Botton"
import { Link } from "react-router-dom"

const Header = () => {
  return (
    <>
    
    <nav className="navbar container pt-3 pd-3 align-items-start">
        <Link  className="navbar-brand text-light" to='/'>Stock Prediction Portal</Link>
        <div>
            <Botton text="Login" class="btn-outline-info" url="/login" />
            &nbsp;
            <Botton  text="Register" class="btn-info" url="/register"/>
        </div>
    </nav>
    </>
  )
}

export default Header