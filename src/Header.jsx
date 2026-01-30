function Header(){
    return(
        <>
        <div className="navBarContainer">
            <div className="navBar">
                    <p id="comName" className="navBarEle">Linktree</p>
                    <a href="#" id="products" className="navBarEle sp">Products</a>
                    <a href="#" id="templates" className="navBarEle sp">Templates</a>
                    <a href="#" id="marketplace" className="navBarEle sp">Marketplace</a>
                    <a href="#" id="learn" className="navBarEle sp">Learn</a>
                    <button id="logIn" className="navBarEle">Log in</button>
                    <button id="signUp" className="navBarEle">Sign up free</button>
            </div>
        </div>
        
        </>
    )
}
export default Header