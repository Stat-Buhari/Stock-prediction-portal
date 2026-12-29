import Botton from "./Botton"

const Header = () => {
  return (
    <>
    
    <nav className="navbar container pt-3 pd-3 align-items-start">
        <a href="" className="navbar-brand text-light">Stock Prediction Portal</a>
        <div>
            <Botton text="Login" class="btn-outline-info" />
            &nbsp;
            <Botton  text="Register" class="btn-info"/>
        </div>
    </nav>
    
    </>
  )
}

export default Header